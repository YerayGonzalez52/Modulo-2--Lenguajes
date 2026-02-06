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





const books = [
  { title: "Harry Potter y la piedra filosofal", isRead: true },
  { title: "Canción de hielo y fuego", isRead: false },
  { title: "Devastación", isRead: true },
];


function isBookRead(books, titleToSearch) {
  for (let i = 0; i < books.length; i++){
    if(books[i].title === titleToSearch){
      if(books[i].isRead){
        return true;
      }
      return false;
    }
  }
    return false;
}

console.log(isBookRead(books, "Devastación")); // true
console.log(isBookRead(books, "Canción de hielo y fuego")); // false
console.log(isBookRead(books, "Los Pilares de la Tierra")); // false





class SlotMachine {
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


