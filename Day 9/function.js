// Lowercase - 1

const a = "Hello World! Hello JS World";
function lowercase(b){
    return b.toLowerCase();
}
const c=lowercase(a);
console.log(c);


// Remove punctuations - 2

const a = "Hello World! Hello JS World";
function removePunctuations(b){
    return b.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
}
const c=removePunctuations(a);
console.log(c);


//  Split - 3

const a = "Hello World! Hello JS World";
function splitWords(b){
    return b.split(" ");
}
const c=splitWords(a);
console.log(c);


// Count Words - 4

const a = "Hello World! Hello JS World";
function splitWords(b){
    return b.split(" ");
}
function countWords(c){
    return c.length;
}
const c = splitWords(a);
const d = countWords(c);
console.log(d);


// Frequency - 5

const a = "Hello World! Hello JS World";
function removePunctuations(b){
    return b.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
}
function splitWords(b){
    return b.split(" ");
}
function wordFrequency(c){
    let freq={};
    for(let word of c){
        freq[word] = (freq[word] || 0)+1;
    }
    return freq;
}
const b = removePunctuations(a);
const c=splitWords(b);
const d=wordFrequency(c);
console.log(d);


// Longest Word - 6

const a = "Hello World! Hello JS World";
function splitWords(b) {
    return b.split(" ");
}
function removePunctuations(b){
    return b.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
}
function splitWords(b){
    return b.split(" ");
}
function LongestWord(c){
    let x = "";
    for (let word of c) {
        if (word.length > x.length) {
            x = word;
        }
    }
    return x;
}
const b = removePunctuations(a);
const c = splitWords(b);
const d = LongestWord(c);
console.log(d);


// Average Length - 7

const a = "Hello World! Hello JS World";
function removePunctuations(text){
    return text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
}
function splitWords(text) {
    return text.split(" ");
}
function avgLength(words){
    let total = 0;
    for (let word of words) {
        total += word.length;
    }
    return total / words.length;
}
const b=removePunctuations(a);
const c = splitWords(b);
const avg= avgLength(c);
console.log(avg);
