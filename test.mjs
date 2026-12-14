import{writeFileSync,readFileSync,mkdirSync,rmSync}from'fs';

// Setup
rmSync('/input',{recursive:true,force:true});
rmSync('/output',{recursive:true,force:true});
mkdirSync('/input');
mkdirSync('/output');

// Test 1: Sample
writeFileSync('/input/sample.in','3\nAAABBC\nZZZZZ\nABBBAA');
await import('./main.mjs?'+Date.now());
let out=readFileSync('/output/sample.out','utf8');
console.assert(out==='3A2B1C\n5Z\n1A3B2A','Sample failed: '+out);
console.log('✓ Sample test passed');

// Test 2: Edge - Single character
rmSync('/output',{recursive:true});mkdirSync('/output');
writeFileSync('/input/edge1.in','1\nA');
await import('./main.mjs?'+Date.now());
out=readFileSync('/output/edge1.out','utf8');
console.assert(out==='1A','Edge single char failed: '+out);
console.log('✓ Edge single character passed');

// Test 3: Edge - Long run (count 10000)
rmSync('/output',{recursive:true});mkdirSync('/output');
writeFileSync('/input/edge2.in','1\n'+'A'.repeat(10000));
await import('./main.mjs?'+Date.now());
out=readFileSync('/output/edge2.out','utf8');
console.assert(out==='10000A','Edge long run failed: '+out);
console.log('✓ Edge long run passed');

// Test 4: Edge - Alternating
rmSync('/output',{recursive:true});mkdirSync('/output');
writeFileSync('/input/edge3.in','1\nABABAB');
await import('./main.mjs?'+Date.now());
out=readFileSync('/output/edge3.out','utf8');
console.assert(out==='1A1B1A1B1A1B','Edge alternating failed: '+out);
console.log('✓ Edge alternating passed');

// Test 5: Edge - T=100
rmSync('/output',{recursive:true});mkdirSync('/output');
let lines=['100'];
for(let i=0;i<100;i++)lines.push('AAA');
writeFileSync('/input/edge4.in',lines.join('\n'));
await import('./main.mjs?'+Date.now());
out=readFileSync('/output/edge4.out','utf8');
let expected=Array(100).fill('3A').join('\n');
console.assert(out===expected,'Edge T=100 failed');
console.log('✓ Edge T=100 passed');

// Test 6: Multi-file
rmSync('/output',{recursive:true});mkdirSync('/output');
writeFileSync('/input/multi1.in','1\nAAA');
writeFileSync('/input/multi2.in','1\nBBB');
await import('./main.mjs?'+Date.now());
let out1=readFileSync('/output/multi1.out','utf8');
let out2=readFileSync('/output/multi2.out','utf8');
console.assert(out1==='3A','Multi-file 1 failed: '+out1);
console.assert(out2==='3B','Multi-file 2 failed: '+out2);
console.log('✓ Multi-file test passed');

console.log('\n✅ All tests passed!');
