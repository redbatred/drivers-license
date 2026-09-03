#!/usr/bin/env python3
import json, re, unicodedata, difflib
from collections import defaultdict, Counter

official = json.load(open('official_parsed.json'))
ours_doc = json.load(open('src/data/questions.json'))
ours = ours_doc['questions'] if isinstance(ours_doc, dict) else ours_doc

def strip_diacritics(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s)
                   if unicodedata.category(c) != 'Mn')

def normalize(s):
    if s is None:
        return ''
    s = str(s)
    # strip leading number groups: "1 28 Sinjali..." -> "Sinjali..."
    s = re.sub(r'^\s*\d+(\s+\d+)*\s+', '', s)
    s = strip_diacritics(s)
    s = s.lower()
    s = re.sub(r'[^a-z0-9]+', ' ', s)   # drop punctuation, collapse to spaces
    s = re.sub(r'\s+', ' ', s).strip()
    return s

# --- Cross-validation: figure/answer agreement by nr (where our nr is valid) ---
ours_by_nr = {}
for q in ours:
    if isinstance(q.get('nr'), int):
        ours_by_nr.setdefault(q['nr'], q)
fig_ok = fig_bad = ans_ok = ans_bad = 0
for o in official:
    m = ours_by_nr.get(o['nr'])
    if not m:
        continue
    if normalize(o['text']) == normalize(m.get('text')):
        if o['figure'] == m.get('figure'):
            fig_ok += 1
        else:
            fig_bad += 1
        if bool(o['answer']) == bool(m.get('answer')):
            ans_ok += 1
        else:
            ans_bad += 1
print('CROSS-CHECK on nr-aligned rows with same text: figure ok=%d bad=%d | answer ok=%d bad=%d'
      % (fig_ok, fig_bad, ans_ok, ans_bad))

# --- Build normalized index of OUR bank ---
ours_norm = defaultdict(list)
for idx, q in enumerate(ours):
    ours_norm[normalize(q.get('text'))].append(idx)
ours_norm_set = set(k for k in ours_norm if k)

# --- Match official -> ours ---
matched = []
missing = []
for o in official:
    n = normalize(o['text'])
    if n in ours_norm_set:
        matched.append(o)
    else:
        missing.append(o)

# Fuzzy second pass on the "missing" to avoid false negatives (minor typos).
ours_keys = list(ours_norm_set)
fuzzy_recovered = []
truly_missing = []
for o in missing:
    n = normalize(o['text'])
    best = difflib.get_close_matches(n, ours_keys, n=1, cutoff=0.93)
    if best:
        fuzzy_recovered.append((o, best[0]))
    else:
        truly_missing.append(o)

# --- Our-side extras & duplicates ---
official_norm_set = set(normalize(o['text']) for o in official)
ours_norm_counts = Counter(normalize(q.get('text')) for q in ours)
extras = [q for q in ours if normalize(q.get('text')) and normalize(q.get('text')) not in official_norm_set]
dup_norm = {k: c for k, c in ours_norm_counts.items() if k and c > 1}
official_norm_counts = Counter(normalize(o['text']) for o in official)
official_dups = {k: c for k, c in official_norm_counts.items() if k and c > 1}

print('official total:', len(official))
print('our total:', len(ours))
print('official unique normalized texts:', len(official_norm_set))
print('our unique normalized texts:', len([k for k in ours_norm_counts if k]))
print('matched (exact-normalized):', len(matched))
print('fuzzy-recovered (>=0.93):', len(fuzzy_recovered))
print('TRULY MISSING:', len(truly_missing))
print('our-side extras (normalized text not in official):', len(extras))
print('our-side duplicate normalized texts:', len(dup_norm), 'covering', sum(dup_norm.values()), 'rows')
print('official duplicate normalized texts (same statement repeats):', len(official_dups))

# Save missing set ready to merge
json.dump(
    [{'nr': o['nr'], 'text': o['text'], 'figure': o['figure'], 'answer': o['answer']} for o in truly_missing],
    open('audit-missing.json', 'w'), ensure_ascii=False, indent=2)
print('wrote audit-missing.json with', len(truly_missing), 'entries')

# stash detail for report
detail = {
    'fuzzy_recovered': [{'nr': o['nr'], 'text': o['text'], 'match': mk} for o, mk in fuzzy_recovered],
    'truly_missing': [{'nr': o['nr'], 'text': o['text'], 'figure': o['figure'], 'answer': o['answer']} for o in truly_missing],
    'extras_sample': [{'nr': q.get('nr'), 'text': q.get('text')} for q in extras[:40]],
    'extras_count': len(extras),
}
json.dump(detail, open('audit_detail.json', 'w'), ensure_ascii=False, indent=2)
