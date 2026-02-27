/**
 * Data for Sporadic Simple Groups
 */

// All 26 sporadic simple groups
export const SPORADIC_GROUPS = [
  // Mathieu groups
  { id: 'M11', name: 'M₁₁', order: 7920, orderStr: '2⁴·3²·5·11', year: 1861, discoverer: 'Mathieu', family: 'Mathieu', happy: true },
  { id: 'M12', name: 'M₁₂', order: 95040, orderStr: '2⁶·3³·5·11', year: 1861, discoverer: 'Mathieu', family: 'Mathieu', happy: true },
  { id: 'M22', name: 'M₂₂', order: 443520, orderStr: '2⁷·3²·5·7·11', year: 1861, discoverer: 'Mathieu', family: 'Mathieu', happy: true },
  { id: 'M23', name: 'M₂₃', order: 10200960, orderStr: '2⁷·3²·5·7·11·23', year: 1861, discoverer: 'Mathieu', family: 'Mathieu', happy: true },
  { id: 'M24', name: 'M₂₄', order: 244823040, orderStr: '2¹⁰·3³·5·7·11·23', year: 1861, discoverer: 'Mathieu', family: 'Mathieu', happy: true },
  // Janko groups
  { id: 'J1', name: 'J₁', order: 175560, orderStr: '2³·3·5·7·11·19', year: 1965, discoverer: 'Janko', family: 'Pariah', happy: false },
  { id: 'J2', name: 'J₂', order: 604800, orderStr: '2⁷·3³·5²·7', year: 1966, discoverer: 'Janko', family: 'Happy', happy: true },
  { id: 'J3', name: 'J₃', order: 50232960, orderStr: '2⁷·3⁵·5·17·19', year: 1968, discoverer: 'Janko', family: 'Pariah', happy: false },
  { id: 'J4', name: 'J₄', order: 86775571046077562880, orderStr: '2²¹·3³·5·7·11³·23·29·31·37·43', year: 1975, discoverer: 'Janko', family: 'Pariah', happy: false },
  // Conway groups
  { id: 'Co1', name: 'Co₁', order: 4157776806543360000, orderStr: '2²¹·3⁹·5⁴·7²·11·13·23', year: 1968, discoverer: 'Conway', family: 'Happy', happy: true },
  { id: 'Co2', name: 'Co₂', order: 42305421312000, orderStr: '2¹⁸·3⁶·5³·7·11·23', year: 1968, discoverer: 'Conway', family: 'Happy', happy: true },
  { id: 'Co3', name: 'Co₃', order: 495766656000, orderStr: '2¹⁰·3⁷·5³·7·11·23', year: 1968, discoverer: 'Conway', family: 'Happy', happy: true },
  // Fischer groups
  { id: 'Fi22', name: 'Fi₂₂', order: 64561751654400, orderStr: '2¹⁷·3⁹·5²·7·11·13', year: 1971, discoverer: 'Fischer', family: 'Happy', happy: true },
  { id: 'Fi23', name: 'Fi₂₃', order: 4089470473293004800, orderStr: '2¹⁸·3¹³·5²·7·11·13·17·23', year: 1971, discoverer: 'Fischer', family: 'Happy', happy: true },
  { id: 'Fi24p', name: "Fi₂₄'", order: 1255205709190661721292800, orderStr: '2²¹·3¹⁶·5²·7³·11·13·17·23·29', year: 1971, discoverer: 'Fischer', family: 'Happy', happy: true },
  // Others
  { id: 'HS', name: 'HS', order: 44352000, orderStr: '2⁹·3²·5³·7·11', year: 1968, discoverer: 'Higman–Sims', family: 'Happy', happy: true },
  { id: 'McL', name: 'McL', order: 898128000, orderStr: '2⁷·3⁶·5³·7·11', year: 1969, discoverer: 'McLaughlin', family: 'Happy', happy: true },
  { id: 'He', name: 'He', order: 4030387200, orderStr: '2¹⁰·3³·5²·7³·17', year: 1969, discoverer: 'Held', family: 'Happy', happy: true },
  { id: 'Ru', name: 'Ru', order: 145926144000, orderStr: '2¹⁴·3³·5³·7·13·29', year: 1973, discoverer: 'Rudvalis', family: 'Pariah', happy: false },
  { id: 'Suz', name: 'Suz', order: 448345497600, orderStr: '2¹³·3⁷·5²·7·11·13', year: 1969, discoverer: 'Suzuki', family: 'Happy', happy: true },
  { id: 'ON', name: "O'N", order: 460815505920, orderStr: '2⁹·3⁴·5·7³·11·19·31', year: 1976, discoverer: "O'Nan", family: 'Pariah', happy: false },
  { id: 'HN', name: 'HN', order: 273030912000000, orderStr: '2¹⁴·3⁶·5⁶·7·11·19', year: 1976, discoverer: 'Harada–Norton', family: 'Happy', happy: true },
  { id: 'Ly', name: 'Ly', order: 51765179004000000, orderStr: '2⁸·3⁷·5⁶·7·11·31·37·67', year: 1972, discoverer: 'Lyons', family: 'Pariah', happy: false },
  { id: 'Th', name: 'Th', order: 90745943887872000, orderStr: '2¹⁵·3¹⁰·5³·7²·13·19·31', year: 1976, discoverer: 'Thompson', family: 'Happy', happy: true },
  { id: 'B', name: 'B', order: 4.154781481226426e33, orderStr: '2⁴¹·3¹³·5⁶·7²·11·13·17·19·23·31·47', year: 1977, discoverer: 'Fischer', family: 'Happy', happy: true },
  { id: 'M', name: 'M', order: 8.080174247945128e53, orderStr: '2⁴⁶·3²⁰·5⁹·7⁶·11²·13³·17·19·23·29·31·41·47·59·71', year: 1973, discoverer: 'Fischer–Griess', family: 'Happy', happy: true }
];

// Involvement relations (subgroup or quotient connections)
export const INVOLVEMENTS = [
  ['M11', 'M12'], ['M11', 'M22'], ['M11', 'M23'],
  ['M12', 'M24'], ['M22', 'M23'], ['M23', 'M24'],
  ['M22', 'HS'], ['M22', 'McL'], ['M22', 'Fi22'],
  ['M24', 'Co1'], ['M24', 'Co2'], ['M24', 'Co3'],
  ['J2', 'Suz'], ['J2', 'Co1'],
  ['HS', 'Co3'], ['McL', 'Co3'],
  ['Co2', 'Co1'], ['Co3', 'Co1'],
  ['Suz', 'Co1'],
  ['Co1', 'M'], ['Fi22', 'Fi23'], ['Fi23', 'Fi24p'],
  ['Fi24p', 'M'], ['He', 'M'], ['HN', 'M'],
  ['Th', 'M'], ['B', 'M'],
  ['Co1', 'B'],
  ['Fi22', 'B'],
  ['Suz', 'B']
];

// Golay code generator matrix (12x24 systematic form [I_12 | P])
// P is the 12x12 matrix
const P = [
  [1,1,0,1,1,1,0,0,0,1,0,1],
  [1,0,1,1,1,0,0,0,1,0,1,1],
  [0,1,1,1,0,0,0,1,0,1,1,1],
  [1,1,1,0,0,0,1,0,1,1,0,1],
  [1,1,0,0,0,1,0,1,1,0,1,1],
  [1,0,0,0,1,0,1,1,0,1,1,1],
  [0,0,0,1,0,1,1,0,1,1,1,1],
  [0,0,1,0,1,1,0,1,1,1,0,1],
  [0,1,0,1,1,0,1,1,1,0,0,1],
  [1,0,1,1,0,1,1,1,0,0,1,0],
  [0,1,1,0,1,1,1,0,0,1,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,0]
];

export function getGolayGenerator() {
  const G = [];
  for (let i = 0; i < 12; i++) {
    const row = new Array(24).fill(0);
    row[i] = 1;
    for (let j = 0; j < 12; j++) row[12 + j] = P[i][j];
    G.push(row);
  }
  return G;
}

// Generate all 759 octads from the Golay code
export function generateOctads() {
  const G = getGolayGenerator();
  const octads = [];
  const seen = new Set();

  // Codewords of weight 8 in the extended binary Golay code
  for (let mask = 1; mask < 4096; mask++) {
    const word = new Array(24).fill(0);
    for (let i = 0; i < 12; i++) {
      if (mask & (1 << i)) {
        for (let j = 0; j < 24; j++) word[j] ^= G[i][j];
      }
    }
    const weight = word.reduce((s, b) => s + b, 0);
    if (weight === 8) {
      const positions = [];
      for (let j = 0; j < 24; j++) { if (word[j]) positions.push(j); }
      const key = positions.join(',');
      if (!seen.has(key)) {
        seen.add(key);
        octads.push(positions);
      }
    }
  }
  return octads;
}

// Find all octads containing a given set of points
export function findOctadsContaining(octads, points) {
  return octads.filter(oct => points.every(p => oct.includes(p)));
}

// Moonshine: first Monster irrep dimensions and j-function coefficients
export const MOONSHINE = {
  // j(q) = q^-1 + 744 + 196884q + 21493760q^2 + ...
  // Monster irrep dimensions: 1, 196883, 21296876, 842609326, ...
  jCoefficients: [
    { n: -1, c: 1 },
    { n: 0, c: 744 },
    { n: 1, c: 196884 },
    { n: 2, c: 21493760 },
    { n: 3, c: 864299970 },
    { n: 4, c: 20245856256 },
    { n: 5, c: 333202640600 },
    { n: 6, c: 4252023300096 }
  ],
  monsterIrreps: [
    { dim: 1, label: 'χ₁' },
    { dim: 196883, label: 'χ₂' },
    { dim: 21296876, label: 'χ₃' },
    { dim: 842609326, label: 'χ₄' }
  ],
  // The key McKay decompositions: c_n = sum of irrep dims
  decompositions: [
    { n: 1, coeff: 196884, terms: '1 + 196883', explanation: '196884 = 1 + 196883' },
    { n: 2, coeff: 21493760, terms: '1 + 196883 + 21296876', explanation: '21493760 = 1 + 196883 + 21296876' },
    { n: 3, coeff: 864299970, terms: '2·1 + 2·196883 + 21296876 + 842609326', explanation: 'Decomposition into Monster irreps' }
  ]
};
