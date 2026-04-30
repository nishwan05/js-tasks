// // const a="Welcome ";
// // const b="To ";
// // const c="Javascript";
// // const d=a.concat(b,c);
// // console.log(d)

// const a={
//     name:"Nishwan",
//     age:20,
//     dept:"AI&DS"
// }

// const b={
//     name:"Vignesh",
//     age:69,
//     dept:"Bio Medical"
// }

// const c=Object.assign(a,b)
// console.log(c);

const a = [
  { name: "Arun", dept: "CSE" },
  { name: "Kumar", dept: "ECE" },
  { name: "Ravi", dept: "CSE" }
];

const b = Object.groupBy(a, c => c.dept);

console.log(b);