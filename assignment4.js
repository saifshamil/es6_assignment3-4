// Task 1.1 – Losing and Fixing `this`

const user = {
  name: "Alice",
  greet: function() {
    console.log("Hello, my name is", this.name);
  }
};

// 1. Call the method normally
console.log("=== Normal Method Call ===");
user.greet(); // "Hello, my name is Alice"

// 2. Assign the method to a variable and call it
console.log("\n=== Assigned to Variable ===");
const detachedGreet = user.greet;
detachedGreet(); // "Hello, my name is undefined" (lost context)

// 3. Fix the broken context using call
console.log("\n=== Fixed with call ===");
detachedGreet.call(user); // "Hello, my name is Alice"

// Task 1.2 – call vs apply (Argument Handling)

function introduce(name, age, city) {
  console.log(`Name: ${name}, Age: ${age}, City: ${city}`);
}

// Using call: arguments are passed individually
console.log("=== Using call ===");
introduce.call(null, "Alice", 25, "Karachi"); 
introduce.call(null, "Bob", 30); // fewer arguments

// Using apply: arguments are passed as an array
console.log("\n=== Using apply ===");
introduce.apply(null, ["Charlie", 35, "Lahore"]);
introduce.apply(null, ["Dana"]); // fewer arguments

// Task 1.3 – bind and Delayed Execution

const user = {
  name: "Alice",
  greet: function() {
    console.log("Hello, my name is", this.name, "at", new Date().toLocaleTimeString());
  }
};

// 1. Direct call (works fine)
console.log("=== Direct Call ===");
user.greet();

// 2. Delayed execution without bind (loses context)
console.log("\n=== Delayed without bind ===");
setTimeout(user.greet, 1000); 
// 'this' is lost, so name becomes undefined

// 3. Delayed execution with bind (fixes context permanently)
console.log("\n=== Delayed with bind ===");
const boundGreet = user.greet.bind(user);
setTimeout(boundGreet, 2000); 
// 'this' is fixed to user, so name is Alice


// Task 2.1 – Closure Proof

function createCounter() {
  let count = 0; // private variable

  // Inner function forms a closure over 'count'
  return function() {
    count++;
    console.log("Current count:", count);
    return count;
  };
}

// Create a counter instance
const counter = createCounter();

console.log("=== First Calls ===");
counter(); // Current count: 1
counter(); // Current count: 2
counter(); // Current count: 3

console.log("\n=== New Counter Instance ===");
const anotherCounter = createCounter();
anotherCounter(); // Current count: 1
anotherCounter(); // Current count: 2


// Task 2.2 – Independent Closures

function createCounter(label) {
  let count = 0; // private state for each instance

  return function() {
    count++;
    console.log(`${label} count: ${count}`);
    return count;
  };
}

// Create multiple independent counters
const counterA = createCounter("Counter A");
const counterB = createCounter("Counter B");
const counterC = createCounter("Counter C");

// Use them
console.log("=== Using Counter A ===");
counterA(); // Counter A count: 1
counterA(); // Counter A count: 2

console.log("\n=== Using Counter B ===");
counterB(); // Counter B count: 1
counterB(); // Counter B count: 2
counterB(); // Counter B count: 3

console.log("\n=== Using Counter C ===");
counterC(); // Counter C count: 1

// Task 3.1 – Constructor Functions with Prototype Methods

// Constructor function
function Person(name, age) {
  this.name = name;   // unique property
  this.age = age;     // unique property
}

// Shared method via prototype
Person.prototype.greet = function() {
  console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
};

// Another shared method
Person.prototype.haveBirthday = function() {
  this.age++;
  console.log(`${this.name} just turned ${this.age}!`);
};

// === Create multiple instances ===
const alice = new Person("Alice", 25);
const bob = new Person("Bob", 30);

// Unique properties
console.log("=== Unique Properties ===");
console.log("Alice's name:", alice.name);
console.log("Bob's name:", bob.name);

// Shared methods
console.log("\n=== Shared Methods ===");
alice.greet(); // Hello, my name is Alice and I am 25 years old.
bob.greet();   // Hello, my name is Bob and I am 30 years old.

// Modify state independently
console.log("\n=== Independent State Changes ===");
alice.haveBirthday(); // Alice just turned 26!
bob.haveBirthday();   // Bob just turned 31!

// Proof that methods are shared
console.log("\n=== Prototype Sharing Proof ===");
console.log("Are greet methods the same?", alice.greet === bob.greet);


// Task 3.2 – ES6 Classes (Comparison)

class Person {
  constructor(name, age) {
    this.name = name;   // unique property
    this.age = age;     // unique property
  }

  // Shared methods (automatically placed on prototype)
  greet() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }

  haveBirthday() {
    this.age++;
    console.log(`${this.name} just turned ${this.age}!`);
  }
}

// === Create multiple instances ===
const alice = new Person("Alice", 25);
const bob = new Person("Bob", 30);

// Unique properties
console.log("=== Unique Properties ===");
console.log("Alice's name:", alice.name);
console.log("Bob's name:", bob.name);

// Shared methods
console.log("\n=== Shared Methods ===");
alice.greet(); // Hello, my name is Alice and I am 25 years old.
bob.greet();   // Hello, my name is Bob and I am 30 years old.

// Independent state changes
console.log("\n=== Independent State Changes ===");
alice.haveBirthday(); // Alice just turned 26!
bob.haveBirthday();   // Bob just turned 31!

// Proof that methods are shared

// Task 3.3 – Inheritance & Method Overriding

// Base class
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a generic sound.`);
  }
}

// Child class
class Dog extends Animal {
  constructor(name, breed) {
    super(name); // call base constructor
    this.breed = breed;
  }

  // Override speak method
  speak() {
    console.log(`${this.name} the ${this.breed} barks loudly!`);
  }

  // Use super to extend behavior
  describe() {
    super.speak(); // call base class method
    console.log(`${this.name} is a loyal ${this.breed}.`);
  }
}

// Another child class
class Cat extends Animal {
  constructor(name, color) {
    super(name);
    this.color = color;
  }

  // Override speak method
  speak() {
    console.log(`${this.name} the ${this.color} cat meows softly.`);
  }
}

// === Demonstration ===
const genericAnimal = new Animal("Creature");
const dog = new Dog("Rex", "German Shepherd");
const cat = new Cat("Whiskers", "white");

console.log("=== Base Class ===");
genericAnimal.speak(); // Creature makes a generic sound.

console.log("\n=== Dog Class (Override + super) ===");
dog.speak();           // Rex the German Shepherd barks loudly!
dog.describe();        // Creature makes a generic sound. + Rex is a loyal German Shepherd.

console.log("\n=== Cat Class (Override) ===");
cat.speak();           // Whiskers the white cat meows softly.

// Polymorphism demonstration
console.log("\n=== Polymorphism Demo ===");
const animals = [genericAnimal, dog, cat];
animals.forEach(animal => animal.speak());


// Task 4.1 – Sync vs Async Execution Order

function syncStep(name) {
  console.log(`${name} (sync): Start at`, new Date().toLocaleTimeString());
  console.log(`${name} (sync): End at`, new Date().toLocaleTimeString());
}

function asyncStep(name, delay) {
  console.log(`${name} (async): Scheduled at`, new Date().toLocaleTimeString());
  setTimeout(() => {
    console.log(`${name} (async): Executed at`, new Date().toLocaleTimeString());
  }, delay);
}

// === Mixed Execution ===
console.log("=== Execution Flow ===");
console.log("Start:", new Date().toLocaleTimeString());

syncStep("Step 1");
asyncStep("Step 2", 1000);
syncStep("Step 3");
asyncStep("Step 4", 500);

console.log("End of main thread:", new Date().toLocaleTimeString());

// Task 4.2 – Callback Hell Simulation

function asyncStep(name, delay, prevResult, callback) {
  console.log(`${name}: Scheduled at ${new Date().toLocaleTimeString()} (depends on: ${prevResult})`);
  setTimeout(() => {
    const result = `${name} result at ${new Date().toLocaleTimeString()}`;
    console.log(`${name}: Executed -> ${result}`);
    if (callback) callback(result);
  }, delay);
}

console.log("=== Callback Hell Simulation ===");
console.log("Start:", new Date().toLocaleTimeString());

// Nested callbacks (hellish structure)
asyncStep("Step 1", 500, "none", (res1) => {
  asyncStep("Step 2", 700, res1, (res2) => {
    asyncStep("Step 3", 600, res2, (res3) => {
      asyncStep("Step 4", 400, res3, (res4) => {
        console.log("Final result chain:", res4);
      });
    });
  });
});

console.log("End of scheduling:", new Date().toLocaleTimeString());


// Task 4.3 – Promises vs Callbacks

function asyncStep(name, delay, prevResult) {
  console.log(`${name}: Scheduled at ${new Date().toLocaleTimeString()} (depends on: ${prevResult})`);
  return new Promise((resolve) => {
    setTimeout(() => {
      const result = `${name} result at ${new Date().toLocaleTimeString()}`;
      console.log(`${name}: Executed -> ${result}`);
      resolve(result);
    }, delay);
  });
}

console.log("=== Promises Simulation ===");
console.log("Start:", new Date().toLocaleTimeString());

// Chain promises instead of nesting callbacks
asyncStep("Step 1", 500, "none")
  .then(res1 => asyncStep("Step 2", 700, res1))
  .then(res2 => asyncStep("Step 3", 600, res2))
  .then(res3 => asyncStep("Step 4", 400, res3))
  .then(final => {
    console.log("Final result chain:", final);
  });

console.log("End of scheduling:", new Date().toLocaleTimeString());


// Final Project – Asynchronous Task Manager App

class TaskManager {
  constructor() {
    // Private state using closure
    const tasks = new Map();

    // Public methods exposed
    this.addTask = (name, fn) => {
      if (typeof fn !== "function") {
        throw new Error("Task must be a function");
      }
      tasks.set(name, fn);
      console.log(`Task "${name}" added.`);
    };

    this.runTask = (name, delay = 500, repeat = 1) => {
      const task = tasks.get(name);
      if (!task) {
        console.log(`Task "${name}" not found.`);
        return;
      }

      console.log(`Running task "${name}" ${repeat} time(s) with delay ${delay}ms`);

      for (let i = 0; i < repeat; i++) {
        setTimeout(() => {
          // Bind ensures correct context
          const boundTask = task.bind(this);
          const result = boundTask(i + 1);
          console.log(`Execution #${i + 1} of "${name}":`, result);
        }, i * delay);
      }
    };

    this.runAll = (delay = 300, repeat = 1) => {
      console.log(`Running all tasks with repeat=${repeat}, delay=${delay}ms`);
      for (const [name] of tasks) {
        this.runTask(name, delay, repeat);
      }
    };
  }
}

// === Example Usage ===
const manager = new TaskManager();

// Define tasks (functions as first-class citizens)
function greet(runNumber) {
  return `Hello! (run ${runNumber})`;
}

function square(runNumber) {
  return `Square of ${runNumber} is ${runNumber * runNumber}`;
}

function randomEmoji(runNumber) {
  const emojis = ["😀", "🚀", "🌟", "🔥", "🍀"];
  return `Run ${runNumber}: ${emojis[Math.floor(Math.random() * emojis.length)]}`;
}

// Add tasks
manager.addTask("greet", greet);
manager.addTask("square", square);
manager.addTask("emoji", randomEmoji);

// Run tasks
manager.runTask("greet"); 
manager.runTask("square", 400, 3);
manager.runAll(200, 1);
