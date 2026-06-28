import fs from 'fs';

const code = fs.readFileSync('c:/Users/praka/Desktop/Project/Chandra-Prakash/src/framer/ThreeDMagazine.js', 'utf8');
const lines = code.split('\n');

const matches = [];
lines.forEach((line, idx) => {
  if (line.includes('import ') && line.includes('React') && !line.includes('ReactCurrent') && !line.includes('ReactDebug') && !line.includes('React2')) {
    matches.push({ lineNum: idx + 1, content: line });
  }
});

console.log(`Found ${matches.length} matches:`);
matches.forEach(m => {
  console.log(`Line ${m.lineNum}: ${m.content}`);
});
