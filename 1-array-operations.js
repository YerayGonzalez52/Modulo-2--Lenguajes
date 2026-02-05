const names = ["Yeray", "Javi", "Pepe"];
const numers = ["one", "two", "three"];
const colors = ["red", "blue", "green"];

const a = {
  name: "Antonio",
  age: 26,
  hobbies: ["gimnasio", "programación", "videojuegos"],
};

const b = {
  name: "Maria",
  age: 32,
  married: true,
};





const head = ([first]) => first;

console.log(head(names));


const tail = ([, ...rest]) => rest;


console.log(tail(names));



const init = (arr) => arr.slice(0, -1);

console.log(init(names));


const last = (arr) => arr.at(-1);

console.log(last(names));

const concat = (a, b) => [...a, ...b];

console.log(concat(names, numers))


const betterConcat = (a, b, ...others) => [...a, ...b, ...others.flat()];

console.log(betterConcat(names, numers, colors))







function clone(source) {
    const newObj = {...source};
    return newObj;
}

const copy = clone(a);

console.log(copy);



function merge(source, target) {
  const mergeObj = {...target, ...source};
  return mergeObj;
}

console.log(merge(a, b)) 


