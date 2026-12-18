#!/usr/bin/env python3
import pymupdf, re, json, sys

# official.pdf is the DPSHTRR theory questionnaire; download it from DPSHTRR and place it beside this script.
d = pymupdf.open('official.pdf')
parts = []
for i in range(d.page_count):
    t = d[i].get_text()
    # drop repeating header
    t = t.replace('Nr. Pyetja\nFigura\nPërgjigja\n', '\n')
    parts.append(t)
full = '\n'.join(parts)

# Cut off the figure-legend appendix so it can't pollute parsing
cut = full.find('FIGURA TE TJERA QE BEJNE LIDHJEN GRAFIKE')
if cut != -1:
    full = full[:cut]

# Handle standalone integer lines. Two cases:
#   (a) page-number footer: a lone integer whose NEXT non-blank line also starts
#       with a digit (i.e. the next question's "Nr statement"). -> drop it.
#   (b) wrapped Nr: a question's number that got laid out on its own line, with
#       its statement on the following (non-digit) line. -> merge into that line.
lines = full.split('\n')
def is_lone_digit(s):
    return re.fullmatch(r'\s*\d+\s*', s) is not None
def next_nonblank_idx(idx):
    j = idx + 1
    while j < len(lines) and lines[j].strip() == '':
        j += 1
    return j if j < len(lines) else None

out = []
dropped_footers = 0
merged_wrapped = 0
i = 0
consumed = set()
while i < len(lines):
    if i in consumed:
        i += 1
        continue
    ln = lines[i]
    if is_lone_digit(ln):
        j = next_nonblank_idx(i)
        if j is None:
            i += 1
            continue
        nxt = lines[j].lstrip()
        if re.match(r'\d', nxt):
            # (a) page footer -> drop
            dropped_footers += 1
            i += 1
            continue
        else:
            # (b) wrapped Nr -> merge with the following statement line
            out.append(ln.strip() + ' ' + lines[j].strip())
            consumed.add(j)
            merged_wrapped += 1
            i += 1
            continue
    out.append(ln)
    i += 1
full = '\n'.join(out)
print('dropped page-number footers:', dropped_footers, '| merged wrapped-Nr lines:', merged_wrapped)

# Row = nr, statement (may wrap across lines), optional figure number, answer keyword.
# Anchor on the answer keyword; figure is the (optional) number right before it.
row_re = re.compile(
    r'(?P<nr>\d+)\s+'
    r'(?P<text>.+?)\s+'
    r'(?:(?P<figure>\d+)\s+)?'
    r'(?P<answer>Saktë|Gabim)',
    re.DOTALL)

rows = []
for m in row_re.finditer(full):
    text = re.sub(r'\s+', ' ', m.group('text')).strip()
    fig = m.group('figure')
    rows.append({
        'nr': int(m.group('nr')),
        'text': text,
        'figure': int(fig) if fig is not None else None,
        'answer': (m.group('answer') == 'Saktë'),
    })

# Integrity: nr sequence
nrs = [r['nr'] for r in rows]
maxnr = max(nrs)
expected = set(range(1, maxnr+1))
got = set(nrs)
missing_seq = sorted(expected - got)
dups = sorted([n for n in got if nrs.count(n) > 1])
out_of_order = sum(1 for a,b in zip(nrs, nrs[1:]) if b != a+1)

# rows with no figure
nofig = [r['nr'] for r in rows if r['figure'] is None]

print('parsed rows:', len(rows))
print('max nr:', maxnr)
print('missing nr in sequence:', missing_seq[:50], '...' if len(missing_seq)>50 else '')
print('count missing in seq:', len(missing_seq))
print('duplicate nrs:', dups[:50], 'count=', len(dups))
print('non-consecutive steps:', out_of_order)
print('rows with no figure:', len(nofig), nofig[:30])

json.dump(rows, open('official_parsed.json','w'), ensure_ascii=False, indent=1)
print('wrote official_parsed.json')
