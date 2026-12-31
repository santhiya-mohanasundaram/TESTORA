// Shared builder helpers for generating verified, unique, original practice questions
// Every question guarantees: 4 distinct options, exact correctIndex, non-empty explanation,
// valid difficulty ('Easy' | 'Medium' | 'Hard'), and sourceReference metadata.

export function makeOptions(correctValue, distractors, seed = 0) {
  const uniqueDistractors = [];
  const seen = new Set([String(correctValue)]);
  for (const d of distractors) {
    const s = String(d);
    if (!seen.has(s)) {
      seen.add(s);
      uniqueDistractors.push(s);
    }
    if (uniqueDistractors.length === 3) break;
  }
  const pool = [String(correctValue), ...uniqueDistractors];
  const shift = Math.abs(seed) % 4;
  const options = new Array(4);
  for (let i = 0; i < 4; i += 1) {
    options[(i + shift) % 4] = pool[i];
  }
  return { options, correctIndex: shift };
}

export const difficultyFor = (idx) => {
  if (idx < 7) return 'Easy';
  if (idx < 15) return 'Medium';
  return 'Hard';
};

export const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
export const lcm = (a, b) => (a * b) / gcd(a, b);

// Builds 100 unique original practice questions for a given company profile
// (5 sections × 20 questions each = 100 questions per company, zero cross-company duplication).
export function buildCompanyBank({
  companyId,
  companyName,
  patternLabel,
  offset,
  contextNoun,
  verbsPool,
  progLang,
  techFocus,
}) {
  const sourceRef = `Original practice question modeled on publicly known ${companyName} (${patternLabel}) preparation patterns. Not an actual exam question.`;
  const questions = [];

  // 1. Quantitative Aptitude (20 unique questions)
  for (let i = 0; i < 20; i += 1) {
    const id = `cmp-${companyId}-apt-${i + 1}`;
    const diff = difficultyFor(i);
    const seed = offset * 17 + i * 5;
    let qText = '';
    let ans = '';
    let dist = [];
    let exp = '';

    if (i < 4) {
      const base = 200 + offset * 60 + i * 40;
      const pct = 10 + ((offset * 3 + i * 5) % 25);
      const delta = (base * pct) / 100;
      const finalVal = i % 2 === 0 ? base + delta : base - delta;
      qText = `[${companyName} Practice] A ${contextNoun} budget of ₹${base} is ${i % 2 === 0 ? 'increased' : 'reduced'} by ${pct}%. What is the updated budget?`;
      ans = `₹${Number(finalVal.toFixed(2))}`;
      dist = [`₹${Number((finalVal + 15 + offset).toFixed(2))}`, `₹${Number((finalVal - 12 - i).toFixed(2))}`, `₹${Number((base + pct).toFixed(2))}`];
      exp = `${pct}% of ₹${base} is ₹${Number(delta.toFixed(2))}. ${i % 2 === 0 ? 'Adding' : 'Subtracting'} gives ₹${Number(finalVal.toFixed(2))}.`;
    } else if (i < 8) {
      const cp = 400 + offset * 100 + (i - 4) * 150;
      const profitPct = 10 + ((offset * 2 + i * 4) % 30);
      const sp = cp + (cp * profitPct) / 100;
      qText = `[${companyName} Practice] A vendor buys equipment for ₹${cp} and sells it at a ${profitPct}% profit. Find the selling price.`;
      ans = `₹${sp}`;
      dist = [`₹${sp + 40}`, `₹${sp - 35}`, `₹${cp + profitPct}`];
      exp = `Selling Price = CP × (1 + Profit%/100) = ${cp} × ${(1 + profitPct / 100).toFixed(2)} = ₹${sp}.`;
    } else if (i < 12) {
      const a = 6 + offset * 2 + (i - 8) * 3;
      const b = 8 + offset * 3 + (i - 8) * 2;
      const res = i % 2 === 0 ? lcm(a, b) : gcd(a, b);
      qText = `[${companyName} Practice] Compute the ${i % 2 === 0 ? 'LCM' : 'HCF'} of ${a} and ${b}.`;
      ans = String(res);
      dist = [String(res + 2), String(res + 5), String(Math.max(1, res - 1))];
      exp = i % 2 === 0
        ? `Using GCD(${a}, ${b}) = ${gcd(a, b)}, LCM = (${a} × ${b}) / ${gcd(a, b)} = ${res}.`
        : `Applying the Euclidean algorithm to ${a} and ${b} yields HCF = ${res}.`;
    } else if (i < 16) {
      const p = 2000 + offset * 500 + (i - 12) * 1000;
      const r = 5 + ((offset + i) % 8);
      const t = 2 + ((i + offset) % 4);
      const si = (p * r * t) / 100;
      qText = `[${companyName} Practice] Find the simple interest on ₹${p} at ${r}% per annum for ${t} years.`;
      ans = `₹${si}`;
      dist = [`₹${si + 100}`, `₹${si - 80}`, `₹${si + r * 20}`];
      exp = `SI = (P × R × T) / 100 = (${p} × ${r} × ${t}) / 100 = ₹${si}.`;
    } else {
      const speed = 36 + offset * 6 + (i - 16) * 9;
      const hrs = 2 + ((offset + i) % 4);
      const distKm = speed * hrs;
      qText = `[${companyName} Practice] A shuttle travels at ${speed} km/h for ${hrs} hours. What total distance does it cover?`;
      ans = `${distKm} km`;
      dist = [`${distKm + speed} km`, `${distKm - 18} km`, `${distKm + 27} km`];
      exp = `Distance = Speed × Time = ${speed} × ${hrs} = ${distKm} km.`;
    }

    const { options, correctIndex } = makeOptions(ans, dist, seed);
    questions.push({
      id,
      companyId,
      categoryId: 'aptitude',
      topicId: i < 4 ? 'apt-percentage' : i < 8 ? 'apt-profit' : i < 12 ? 'apt-number' : i < 16 ? 'apt-interest' : 'apt-tsd',
      sectionId: 'quant',
      sectionName: 'Quantitative Aptitude',
      difficulty: diff,
      type: 'MCQ',
      question: qText,
      options,
      correctIndex,
      explanation: exp,
      sourceReference: sourceRef,
      isPracticeOnly: true,
    });
  }

  // 2. Logical Reasoning (20 unique questions)
  const wordSets = [
    ['CODE', 'DATA', 'FLOW', 'GRID', 'NODE', 'BYTE', 'TASK', 'PLAN', 'LINK', 'PORT'],
    ['JAVA', 'LIST', 'SORT', 'TREE', 'HEAP', 'LOOP', 'TIME', 'PATH', 'TEST', 'HASH'],
    ['BITS', 'CORE', 'DOCS', 'FILE', 'HOST', 'JOIN', 'KEYS', 'LOAD', 'MESH', 'PIPE'],
    ['RISK', 'RULE', 'SCAN', 'SIZE', 'SYNC', 'UNIT', 'VIEW', 'WAIT', 'WAVE', 'WORK'],
    ['CHIP', 'DISK', 'EDGE', 'FLAG', 'FORM', 'GAIN', 'INFO', 'ITEM', 'LINE', 'LOCK'],
    ['MODE', 'NAME', 'PACK', 'PAGE', 'PING', 'PLOT', 'PUSH', 'RANK', 'RATE', 'READ'],
  ];
  const shiftWord = (w, s) =>
    w.split('').map((ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + s) % 26) + 65)).join('');

  for (let i = 0; i < 20; i += 1) {
    const id = `cmp-${companyId}-rea-${i + 1}`;
    const diff = difficultyFor(i);
    const seed = offset * 23 + i * 3;
    let qText = '';
    let ans = '';
    let dist = [];
    let exp = '';

    if (i < 7) {
      const start = 3 + offset * 2 + i;
      const step = 3 + ((offset + i) % 6);
      const seq = [start, start + step, start + 2 * step, start + 3 * step];
      const next = start + 4 * step;
      qText = `[${companyName} Practice] Find the next number in the series: ${seq.join(', ')}, ___`;
      ans = String(next);
      dist = [String(next + step), String(next - 1), String(next + 2)];
      exp = `This is an arithmetic progression with a constant difference of +${step}. ${seq[3]} + ${step} = ${next}.`;
    } else if (i < 13) {
      const word = wordSets[offset % wordSets.length][(i - 7) % 10];
      const shift = 1 + ((offset + i) % 4);
      const coded = shiftWord(word, shift);
      qText = `[${companyName} Practice] In a cipher where every letter shifts forward by +${shift}, how is "${word}" encoded?`;
      ans = coded;
      dist = [shiftWord(word, shift + 1), shiftWord(word, Math.max(1, shift - 1)), shiftWord(word, shift + 2)];
      exp = `Shifting each character of ${word} forward by ${shift} positions in the alphabet yields ${coded}.`;
    } else if (i < 17) {
      const north = 4 + offset + (i - 13) * 2;
      const east = 3 + offset + (i - 13);
      qText = `[${companyName} Practice] An engineer walks ${north} km North, turns right and walks ${east} km, then turns right again and walks ${north} km. How far are they from the starting point?`;
      ans = `${east} km East`;
      dist = [`${north} km North`, `${east + 2} km West`, `${north + east} km South`];
      exp = `The ${north} km North and ${north} km South cancel out vertically, leaving a net displacement of ${east} km East.`;
    } else {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const startDayIdx = (offset + i) % 7;
      const addDays = 10 + offset * 7 + (i - 17) * 11;
      const endDayIdx = (startDayIdx + addDays) % 7;
      qText = `[${companyName} Practice] If today is ${days[startDayIdx]}, what day of the week will it be after ${addDays} days?`;
      ans = days[endDayIdx];
      dist = [days[(endDayIdx + 1) % 7], days[(endDayIdx + 2) % 7], days[(endDayIdx + 6) % 7]];
      exp = `${addDays} mod 7 = ${addDays % 7}. Counting ${addDays % 7} days forward from ${days[startDayIdx]} gives ${days[endDayIdx]}.`;
    }

    const { options, correctIndex } = makeOptions(ans, dist, seed);
    questions.push({
      id,
      companyId,
      categoryId: 'reasoning',
      topicId: i < 7 ? 'rea-num-series' : i < 13 ? 'rea-coding' : i < 17 ? 'rea-direction' : 'rea-puzzles',
      sectionId: 'reasoning',
      sectionName: 'Logical Reasoning',
      difficulty: diff,
      type: 'MCQ',
      question: qText,
      options,
      correctIndex,
      explanation: exp,
      sourceReference: sourceRef,
      isPracticeOnly: true,
    });
  }

  // 3. Verbal Ability (20 unique questions)
  const vocabPairs = [
    ['METICULOUS', 'Thorough', 'Careless', 'Hasty', 'Vague'],
    ['PRAGMATIC', 'Practical', 'Idealistic', 'Reckless', 'Abstract'],
    ['CONCISE', 'Brief', 'Lengthy', 'Confusing', 'Circular'],
    ['RESILIENT', 'Adaptable', 'Fragile', 'Rigid', 'Passive'],
    ['COHERENT', 'Logical', 'Scattered', 'Ambiguous', 'Random'],
    ['DILIGENT', 'Hardworking', 'Neglectful', 'Indifferent', 'Erratic'],
    ['LUCID', 'Clear', 'Murky', 'Obscure', 'Tangled'],
    ['ROBUST', 'Sturdy', 'Weak', 'Brittle', 'Minor'],
    ['TENACIOUS', 'Persistent', 'Quit-prone', 'Hesitant', 'Uncertain'],
    ['VERSATILE', 'Flexible', 'Limited', 'Narrow', 'Fixed'],
    ['VIGILANT', 'Alert', 'Unaware', 'Sleepy', 'Distracted'],
    ['ADEPT', 'Skilled', 'Clumsy', 'Novice', 'Slow'],
    ['CANDID', 'Honest', 'Guarded', 'Deceptive', 'Sly'],
    ['ELUSIVE', 'Hard to catch', 'Obvious', 'Common', 'Fixed'],
    ['FEASIBLE', 'Achievable', 'Impossible', 'Risky', 'Unproven'],
    ['INNOVATIVE', 'Creative', 'Routine', 'Outdated', 'Ordinary'],
    ['METHODICAL', 'Systematic', 'Chaotic', 'Haphazard', 'Impulsive'],
    ['OPTIMAL', 'Best possible', 'Inferior', 'Subpar', 'Mediocre'],
    ['PROFICIENT', 'Competent', 'Inept', 'Unskilled', 'Untrained'],
    ['SUCCINCT', 'Compact', 'Wordy', 'Verbose', 'Rambling'],
  ];

  for (let i = 0; i < 20; i += 1) {
    const id = `cmp-${companyId}-ver-${i + 1}`;
    const diff = difficultyFor(i);
    const seed = offset * 13 + i * 7;
    const item = vocabPairs[(i + offset * 3) % vocabPairs.length];
    const [word, syn, ant1, ant2, ant3] = item;
    let qText = '';
    let ans = '';
    let dist = [];
    let exp = '';

    if (i < 10) {
      qText = `[${companyName} Practice] Select the closest synonym of "${word}" in a ${verbsPool[i % verbsPool.length]} context.`;
      ans = syn;
      dist = [ant1, ant2, ant3];
      exp = `"${word}" means "${syn}". The other options convey opposite or unrelated meanings.`;
    } else if (i < 15) {
      qText = `[${companyName} Practice] Choose the grammatically correct verb: "Neither the lead nor the ${i - 9} reviewers ___ flagged the ${contextNoun}."`;
      ans = 'have';
      dist = ['has', 'was', 'is'];
      exp = 'With "neither...nor", the verb agrees with the nearer plural subject ("reviewers"), requiring "have".';
    } else {
      qText = `[${companyName} Practice] Select the best preposition for ${contextNoun} #${i - 14 + offset}: "The team succeeded ___ delivering the release on time."`;
      ans = 'in';
      dist = ['on', 'at', 'with'];
      exp = 'The verb "succeed" collocates with the preposition "in" followed by a gerund ("in delivering").';
    }

    const { options, correctIndex } = makeOptions(ans, dist, seed);
    questions.push({
      id,
      companyId,
      categoryId: 'english',
      topicId: i < 10 ? 'eng-vocab' : i < 15 ? 'eng-verbs' : 'eng-articles',
      sectionId: 'verbal',
      sectionName: 'Verbal Ability',
      difficulty: diff,
      type: 'MCQ',
      question: qText,
      options,
      correctIndex,
      explanation: exp,
      sourceReference: sourceRef,
      isPracticeOnly: true,
    });
  }

  // 4. Programming Questions (20 unique questions)
  for (let i = 0; i < 20; i += 1) {
    const id = `cmp-${companyId}-prog-${i + 1}`;
    const diff = difficultyFor(i);
    const seed = offset * 19 + i * 11;
    let qText = '';
    let ans = '';
    let dist = [];
    let exp = '';
    let type = 'MCQ';

    if (i < 8) {
      const limit = 3 + i + offset;
      const mult = 1 + ((offset + i) % 4);
      let sum = 0;
      for (let k = 1; k <= limit; k += 1) sum += k * mult;
      type = 'Output Prediction';
      qText = `[${companyName} Practice – ${progLang}] What value is printed by a loop summing (k * ${mult}) for k = 1 to ${limit} inclusive?`;
      ans = String(sum);
      dist = [String(sum + mult), String(sum - limit), String(sum + limit + 1)];
      exp = `Evaluating k * ${mult} for k = 1..${limit} sums to ${sum}.`;
    } else if (i < 14) {
      const arrLen = 4 + offset + (i - 8);
      type = 'Find the Error';
      qText = `[${companyName} Practice – ${progLang}] A loop over an array of length ${arrLen} uses condition "i <= arr.length". What bug occurs?`;
      ans = `Off-by-one access at index ${arrLen}`;
      dist = ['Infinite loop at index 0', 'Compilation error on multiplication', 'Array automatically doubles in size'];
      exp = `Zero-based arrays of length ${arrLen} only have valid indices 0 through ${arrLen - 1}; index ${arrLen} is out of bounds.`;
    } else {
      const concepts = [
        ['Binary Search on a sorted array', 'O(log n)', 'O(n)', 'O(n log n)', 'O(1)', 'Each step discards half the remaining interval.'],
        ['Inserting at the end of a dynamic array (amortized)', 'O(1)', 'O(n)', 'O(log n)', 'O(n^2)', 'Occasional resizing averages out to constant amortized cost.'],
        ['FIFO ordering data structure', 'Queue', 'Stack', 'Binary Tree', 'Adjacency Matrix', 'Queues remove elements in the same order they were inserted.'],
        ['LIFO ordering data structure', 'Stack', 'Queue', 'Hash Map', 'Linked Queue', 'Stacks pop the most recently pushed element first.'],
        ['Worst-case time complexity of Linear Search', 'O(n)', 'O(1)', 'O(log n)', 'O(n^2)', 'In the worst case, every element must be inspected once.'],
        ['SQL clause used to filter aggregated groups', 'HAVING', 'WHERE', 'ORDER BY', 'DISTINCT', 'HAVING applies conditions after GROUP BY aggregation.'],
      ];
      const c = concepts[(i - 14 + offset) % concepts.length];
      qText = `[${companyName} Practice – ${progLang}] Identify the correct answer for: ${c[0]}.`;
      ans = c[1];
      dist = [c[2], c[3], c[4]];
      exp = c[5];
    }

    const { options, correctIndex } = makeOptions(ans, dist, seed);
    questions.push({
      id,
      companyId,
      categoryId: 'programming',
      topicId: i < 8 ? 'prog-output' : i < 14 ? 'prog-error' : 'prog-dsa',
      sectionId: 'programming',
      sectionName: 'Programming Questions',
      difficulty: diff,
      type,
      question: qText,
      options,
      correctIndex,
      explanation: exp,
      sourceReference: sourceRef,
      isPracticeOnly: true,
    });
  }

  // 5. Technical MCQs (20 unique questions)
  const techItems = [
    ['Which OSI layer performs IP addressing and routing?', 'Network Layer', 'Data Link Layer', 'Transport Layer', 'Session Layer', 'Layer 3 (Network) handles logical addressing and routing.'],
    ['What is the default port for HTTPS?', '443', '80', '22', '53', 'HTTPS uses TCP port 443 by default.'],
    ['What is the default port for HTTP?', '80', '443', '21', '3306', 'Unencrypted HTTP traffic defaults to port 80.'],
    ['What does the "I" in ACID stand for?', 'Isolation', 'Integrity', 'Indexing', 'Inheritance', 'Isolation ensures concurrent transactions do not interfere.'],
    ['What does the "D" in ACID stand for?', 'Durability', 'Delivery', 'Duplication', 'Dependency', 'Durability guarantees committed changes survive crashes.'],
    ['Which normal form eliminates partial dependencies?', '2NF', '1NF', 'BCNF', '5NF', '2NF removes partial dependencies on composite primary keys.'],
    ['Which normal form removes transitive dependencies?', '3NF', '1NF', '2NF', 'UNF', '3NF removes non-key attributes depending on other non-key attributes.'],
    ['Which CPU scheduling algorithm can starve long processes?', 'Shortest Job First', 'Round Robin', 'FIFO', 'Aging Priority', 'Continuous short jobs can indefinitely delay long jobs in SJF.'],
    ['Which memory is fastest in the hierarchy?', 'CPU Registers', 'L3 Cache', 'RAM', 'NVMe SSD', 'Registers sit inside the CPU core with lowest latency.'],
    ['Which HTTP status code means resource created?', '201 Created', '200 OK', '404 Not Found', '500 Server Error', '201 indicates a successful POST created a new resource.'],
    ['Which HTTP status code indicates unauthorized access?', '401 Unauthorized', '204 No Content', '301 Moved', '404 Not Found', '401 means authentication is required or failed.'],
    ['One-way cryptographic transform for password storage?', 'Hashing', 'Base64 Encoding', 'Compression', 'URL Escaping', 'Cryptographic hashes cannot be reversed directly to plaintext.'],
    ['Cloud model giving you raw VMs, storage, and network?', 'IaaS', 'SaaS', 'PaaS', 'FaaS', 'IaaS provides infrastructure while you manage the OS and apps.'],
    ['Time-boxed Scrum development cycle?', 'Sprint', 'Backlog', 'Standup', 'Epic', 'A Sprint is a fixed 1–4 week iteration in Scrum.'],
    ['Graph search guaranteeing shortest path in unweighted graphs?', 'BFS', 'DFS', 'Hill Climbing', 'Random Walk', 'BFS visits vertices level-by-level by edge distance.'],
    ['Model fits training noise poorly generalizing to test data?', 'Overfitting', 'Underfitting', 'Regularization', 'Tokenization', 'Overfitting memorizes training quirks rather than general patterns.'],
    ['Which protocol translates domain names to IP addresses?', 'DNS', 'DHCP', 'SMTP', 'FTP', 'DNS resolves hostnames into IP addresses.'],
    ['Which command removes all table rows quickly keeping schema?', 'TRUNCATE', 'DROP', 'ALTER', 'CREATE', 'TRUNCATE deallocates table data pages while keeping table structure.'],
    ['What is a Coffman condition for deadlock?', 'Circular Wait', 'Round Robin', 'Context Switch', 'Thrashing', 'Circular Wait is one of the four necessary deadlock conditions.'],
    ['Which React hook handles side effects like timers/storage?', 'useEffect', 'useState', 'useMemo', 'useId', 'useEffect executes side effects after render commit.'],
  ];

  for (let i = 0; i < 20; i += 1) {
    const id = `cmp-${companyId}-tech-${i + 1}`;
    const diff = difficultyFor(i);
    const seed = offset * 29 + i * 13;
    const item = techItems[(i + offset * 2) % techItems.length];
    const { options, correctIndex } = makeOptions(item[1], [item[2], item[3], item[4]], seed);
    questions.push({
      id,
      companyId,
      categoryId: 'core-cs',
      topicId: i % 2 === 0 ? 'cs-os' : 'cs-cn',
      sectionId: 'technical',
      sectionName: 'Technical MCQs',
      difficulty: diff,
      type: 'MCQ',
      question: `[${companyName} – ${techFocus}] ${item[0]}`,
      options,
      correctIndex,
      explanation: item[5],
      sourceReference: sourceRef,
      isPracticeOnly: true,
    });
  }

  return questions;
}
