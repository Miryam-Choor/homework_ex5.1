import leftPad from 'left-pad';
import fs from 'fs';

const fileName = 'output.txt';
const text = "hello world";
let content = "";

for (let i = 0; i < 15; i++) {
    const padded = leftPad(text, text.length + i);
    content += padded + "\n"; 
}

try {
    fs.writeFileSync(fileName, content);
    console.log('success');
} catch (err) {
    console.error(err);
}