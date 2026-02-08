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


// 1. Array operations

// Head


const head = ([first]) => first;

console.log(head(names));

// Tail


const tail = ([, ...rest]) => rest;


console.log(tail(names));

// Init

const init = (arr) => arr.slice(0, -1);

console.log(init(names));

// Last

const last = (arr) => arr.at(-1);

console.log(last(names));

// 2. Concat

const concat = (a, b) => [...a, ...b];

console.log(concat(names, numers))

// 2. Concat Opcional

const betterConcat = (a, b, ...others) => [...a, ...b, ...others.flat()];

console.log(betterConcat(names, numers, colors))

// 3. Clone Merge

// Clone

function clone(source) {
    const newObj = {...source};
    return newObj;
}

const copy = clone(a);

console.log(copy);

// Merge

function merge(source, target) {
  const mergeObj = {...target, ...source};
  return mergeObj;
}

console.log(merge(a, b)) 



// 4. Read Books

// Read books se encuenta en el archivo "4-read-books.ts"


// 5. Slot Machine

class SlotMachine{
  constructor(){
    this.coins = 0;
  }
  play(){
    this.coins++;
    
    const roulletes = Array.from({ length: 3 }, () => Math.random() < 0.5);

    if(roulletes.every(Boolean)){
      console.log(`Congratulations!!!. You won ${this.coins} coins!!`);
      this.coins = 0;
    }
    else{
      console.log("Good luck next time!!");
    }
  }
}


const machine1 = new SlotMachine();


machine1.play(); 
machine1.play(); 
machine1.play(); 
machine1.play(); 
machine1.play(); 
machine1.play(); 
