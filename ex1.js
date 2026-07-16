import leftPad from 'left-pad';
import { titleCase } from 'title-case';
import fs from 'fs';

const fileName = 'output.txt';
const text = "hello world";
let content = "";

for (let i = 0; i < 15; i++) {
    let padded = leftPad(text, text.length + i);
    
    if (i % 2 !== 0) {
        padded = titleCase(padded);
    }
    
    content += padded + "\n";
    console.log(padded);
}

try {
    fs.writeFileSync(fileName, content);
    console.log('success');
} 
catch (err) {
    console.error(err);
}