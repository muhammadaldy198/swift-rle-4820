// Test the RLE transformation logic without touching /input directory
// Extracts and tests the core regex behavior from main.ts

function rleTransform(input) {
  // Remove first line and apply RLE encoding
  return input.replace(/^.*\n|(.)\1*/g, (m, c) => c ? m.length + c : '');
}

const tests = [
  {
    name: "Basic RLE",
    input: "first line\naaabbc",
    expected: "3a2b1c"
  },
  {
    name: "Single characters",
    input: "header\nabc",
    expected: "1a1b1c"
  },
  {
    name: "Long runs",
    input: "ignore\naaaaaaaa",
    expected: "8a"
  },
  {
    name: "Mixed runs",
    input: "skip\nAAAbbbCCCC",
    expected: "3A3b4C"
  },
  {
    name: "Empty after first line",
    input: "first\n",
    expected: ""
  },
  {
    name: "Content with newlines",
    input: "header\naaabbb\nccc",
    expected: "3a3b\n3c"
  },
  {
    name: "Special characters",
    input: "line1\n!!!???",
    expected: "3!3?"
  }
];

let passed = 0;
let failed = 0;

for (const test of tests) {
  const result = rleTransform(test.input);
  if (result === test.expected) {
    console.log(`✓ ${test.name}`);
    passed++;
  } else {
    console.log(`✗ ${test.name}`);
    console.log(`  Expected: ${JSON.stringify(test.expected)}`);
    console.log(`  Got:      ${JSON.stringify(result)}`);
    failed++;
  }
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
