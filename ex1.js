import leftPad from 'left-pad';
import { titleCase } from 'title-case';
import fs from 'fs';

const text = "hello world";

for (let i = 0; i < 15; i++) {
    const padded = leftPad(text, text.length + i);
    console.log(padded);
}