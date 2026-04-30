const a = "Hello World! Hello JS World";


// Lowercase - 1

// const b=a.toLowerCase();
// console.log(b);


// Remove Punctuations - 2

const b = a.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
console.log(b);


// Split Words - 3

const c = b.split(" ")
console.log(c);


// Count Words - 4

// const d = c.length
// console.log(d);


// Count Frequency - 5

// let freq={}
// for (let word of c){
//     freq[word]=(freq[word]||0)+1
// }
// console.log(freq);


// Find Longest Word - 6

let x="";
for(let word of c){
    if(word.length > x.length){
        x=word;
    }
}
console.log(x);


// Average Length - 7

let total=0;
for(let word of c){
    total+=word.length
}
let average=total/c.length;
console.log(average);
