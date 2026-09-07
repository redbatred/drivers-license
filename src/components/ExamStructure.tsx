const TWO_QUESTION_GROUPS = [
  'Sinjalet e rrezikut', 'Sinjalet e ndalimit', 'Sinjalet e detyrimit',
  'Sinjalet e përparësisë', 'Sinjalet horizontale dhe pengesat',
  'Semaforët dhe polici i trafikut', 'Shpejtësia dhe kalimet në nivel',
  'Distanca e sigurisë dhe kushtet e rrugës', 'Qarkullimi dhe manovrat',
  'Shembuj përparësie në kryqëzime', 'Parakalimi',
  'Autostradat, ngarkesat dhe rregulla të tjera', 'Pajisjet dhe mbrojtja e udhëtarëve',
  'Parandalimi dhe sjellja në aksidente', 'Alkooli, barnat, reagimi dhe lodhja',
]
const ONE_QUESTION_GROUPS = [
  'Përkufizimet dhe përdoruesit e rrugës', 'Sinjalet treguese',
  'Sinjalet plotësuese dhe të përkohshme', 'Panelet plotësuese',
  'Ndalimi, qëndrimi dhe nisja', 'Dritat dhe simbolet e kroskotit',
  'Lejedrejtimi, dokumentet dhe sanksionet', 'Përgjegjësia dhe sigurimet',
  'Konsumi dhe mjedisi', 'Pjesët dhe mirëmbajtja e mjetit',
]

/** Published 25-group structure, distinct from our broad learning-topic tags. */
export function ExamStructure() {
  return <details className="exam-structure">
    <summary>Si ndahen 40 pyetjet e provimit zyrtar?</summary>
    <p>15 grupe me nga 2 pyetje, pastaj 10 grupe me nga 1. Këto janë grupe provimi, jo 10 temat e gjera të mësimit në këtë faqe.</p>
    <div className="exam-structure-groups">
      {[TWO_QUESTION_GROUPS, ONE_QUESTION_GROUPS].map((groups, i) => <div key={i}>
        <h3>{i === 0 ? '2 pyetje për secilin grup' : '1 pyetje për secilin grup'}</h3>
        <ul>{groups.map(label => <li key={label}>{label}</li>)}</ul>
      </div>)}
    </div>
    <p>Burimi: tabela e strukturës në faqet 102 dhe 103 të pyetësorit DPSHTRR. Ndarja sipas këtyre 25 grupeve u konfirmua edhe në 20 simulime publike më 7 shtator 2026. <a href="https://www.dpshtrr.al/sites/default/files/downloads/dokumente/Pyete%CC%88sor%20pe%CC%88r%20kontrollin%20e%20njohurive%20teorike%20te%CC%88%20kandidate%CC%88ve%20pe%CC%88r%20lejedrejtimi%20te%CC%88%20kategorive%20A1,%20A2,%20B1,%20B.pdf#page=102" target="_blank" rel="noreferrer">Shiko tabelën zyrtare</a>.</p>
  </details>
}
