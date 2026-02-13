// Task 1.1 – Set Behavior Investigation

// Create a new Set
const mySet = new Set();

// Add different types of values
mySet.add(42);                  // number
mySet.add("hello");             // string
mySet.add(true);                // boolean
const obj = { name: "Alice" };  // object
mySet.add(obj);
const arr = [1, 2, 3];          // array
mySet.add(arr);

console.log("After initial additions:");
console.log("Size:", mySet.size);
console.log("Contents:", [...mySet]);

// Attempt to add duplicates
mySet.add(42);                  // duplicate number
mySet.add("hello");             // duplicate string
mySet.add(obj);                 // same object reference
mySet.add([1, 2, 3]);           // new array with same values (different reference)

console.log("\nAfter attempting duplicates:");
console.log("Size:", mySet.size);
console.log("Contents:", [...mySet]);

// Modify the stored object
obj.name = "Bob";

console.log("\nAfter modifying the object:");
console.log("Size:", mySet.size);
console.log("Contents:", [...mySet]);


// Task 1.2 – Map vs Object Comparison

console.log("=== Using Plain Object ===");
const objStore = {};

// Add entries
objStore["name"] = "Alice";          // string key
objStore[42] = "Number key";         // number key (converted to string "42")
objStore[true] = "Boolean key";      // boolean key (converted to string "true")
const objKey = { id: 1 };
objStore[objKey] = "Object key";     // object key (converted to "[object Object]")

// Retrieve values
console.log("Retrieve 'name':", objStore["name"]);
console.log("Retrieve 42:", objStore[42]);
console.log("Retrieve true:", objStore[true]);
console.log("Retrieve object key:", objStore[objKey]);

console.log("Contents of Object:", objStore);


console.log("\n=== Using Map ===");
const mapStore = new Map();

// Add entries
mapStore.set("name", "Alice");       // string key
mapStore.set(42, "Number key");      // number key (kept as number)
mapStore.set(true, "Boolean key");   // boolean key (kept as boolean)
const mapKey = { id: 1 };
mapStore.set(mapKey, "Object key");  // object key (kept as reference)

// Retrieve values
console.log("Retrieve 'name':", mapStore.get("name"));
console.log("Retrieve 42:", mapStore.get(42));
console.log("Retrieve true:", mapStore.get(true));
console.log("Retrieve object key:", mapStore.get(mapKey));

console.log("Contents of Map:", mapStore);


// Task 2.1 – Default Value Traps

function greet(name = "Guest") {
  console.log("Input:", name, "=> Final:", name);
}

function multiply(a, b = 10) {
  const result = a * b;
  console.log("Inputs:", a, b, "=> Result:", result);
}

// Testing with undefined, null, and valid values

console.log("=== greet() tests ===");
greet();                // no argument → default "Guest"
greet(undefined);        // explicitly undefined → default "Guest"
greet(null);             // null → stays null (default NOT applied)
greet("Alice");          // valid string → "Alice"

console.log("\n=== multiply() tests ===");
multiply(5);             // b defaults to 10 → 50
multiply(5, undefined);  // b defaults to 10 → 50
multiply(5, null);       // b = null → result = 0 (null coerces to 0)
multiply(5, 3);          // valid number → 15


// Task 2.2 – Defaults with Functions & Objects

function processData(
  transform = (x) => x * 2,          // default function
  options = { count: 1, label: "Default" } // default object
) {
  console.log("Initial inputs:");
  console.log("transform:", transform.toString());
  console.log("options:", options);

  // Use the function
  const value = transform(options.count);
  console.log("Transformed value:", value);

  // Modify the object
  options.count += 5;
  options.label = "Modified";

  console.log("After modification:");
  console.log("options:", options);

  return value;
}

// === Tests ===
console.log("=== Call with no arguments ===");
processData();

console.log("\n=== Call with custom function only ===");
processData((x) => x + 100);

console.log("\n=== Call with custom object only ===");
processData(undefined, { count: 10, label: "Custom" });

console.log("\n=== Call with both custom function and object ===");
processData((x) => x * x, { count: 3, label: "Square" });


// Task 3.1 – Functions as Data

// 1. Store function in a variable
const greet = function(name) {
  return `Hello, ${name}!`;
};

console.log("Stored in variable:", greet("Alice"));


// 2. Pass function as an argument
function runTwice(fn, value) {
  const first = fn(value);
  const second = fn(first);
  console.log("Passed as argument:", { first, second });
}

runTwice((x) => x + "!", "Hi");


// 3. Return function from another function
function multiplier(factor) {
  return function(x) {
    return x * factor;
  };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log("Returned from function (double):", double(5));
console.log("Returned from function (triple):", triple(5));


// Task 3.2 – Build Your Own Higher-Order Function

// Higher-order function: controls execution
function repeatAction(action, times = 1, delay = 0) {
  console.log(`Running function ${times} time(s) with delay ${delay}ms`);

  for (let i = 0; i < times; i++) {
    setTimeout(() => {
      const result = action(i + 1);
      console.log(`Execution #${i + 1}:`, result);
    }, i * delay);
  }
}

// Example functions to pass in
function sayHello(runNumber) {
  return `Hello on run ${runNumber}`;
}

function squareNumber(runNumber) {
  return `Square of ${runNumber} is ${runNumber * runNumber}`;
}

function randomEmoji(runNumber) {
  const emojis = ["😀", "🚀", "🌟", "🔥", "🍀"];
  return `Run ${runNumber}: ${emojis[Math.floor(Math.random() * emojis.length)]}`;
}

// === Tests ===
console.log("=== Using sayHello ===");
repeatAction(sayHello, 3, 500);

console.log("\n=== Using squareNumber ===");
repeatAction(squareNumber, 4, 300);

console.log("\n=== Using randomEmoji ===");
repeatAction(randomEmoji, 5, 200);


// Task 4.1 – Synchronous Callback Flow

function step1(next) {
  console.log("Step 1: Start");
  // Do some work...
  console.log("Step 1: End");
  if (next) next();
}

function step2(next) {
  console.log("Step 2: Start");
  // Do some work...
  console.log("Step 2: End");
  if (next) next();
}

function step3(next) {
  console.log("Step 3: Start");
  // Do some work...
  console.log("Step 3: End");
  if (next) next();
}

// === Execution Flow ===
// Chain callbacks to control order
console.log("=== Flow: 1 → 2 → 3 ===");
step1(() => step2(() => step3()));

console.log("\n=== Flow: 2 → 3 → 1 ===");
step2(() => step3(() => step1()));

console.log("\n=== Flow: 3 → 1 → 2 ===");
step3(() => step1(() => step2()));


// Task 4.2 – Asynchronous Callback Observation

function step(name, delay, next) {
  console.log(`${name}: Scheduled at`, new Date().toLocaleTimeString());

  setTimeout(() => {
    console.log(`${name}: Executed at`, new Date().toLocaleTimeString());
    if (next) next();
  }, delay);
}

// === Execution Flow ===
console.log("=== Flow: Written order vs Execution order ===");
console.log("Start:", new Date().toLocaleTimeString());

// Written order: step1 → step2 → step3
step("Step 1", 1000, () => {
  step("Step 2", 500, () => {
    step("Step 3", 200);
  });
});

console.log("End of scheduling:", new Date().toLocaleTimeString());


// Final Project – JavaScript Task Runner App

class TaskRunner {
  constructor(config = { delay: 0, repeat: 1 }) {
    this.tasks = new Map(); // store tasks by name
    this.config = config;   // default configuration
  }

  // Add a task (function) to the runner
  addTask(name, fn) {
    if (typeof fn !== "function") {
      throw new Error("Task must be a function");
    }
    this.tasks.set(name, fn);
    console.log(`Task "${name}" added.`);
  }

  // Execute a task by name with optional overrides
  runTask(name, { delay = this.config.delay, repeat = this.config.repeat } = {}) {
    const task = this.tasks.get(name);
    if (!task) {
      console.log(`Task "${name}" not found.`);
      return;
    }

    console.log(`Running task "${name}" ${repeat} time(s) with delay ${delay}ms`);

    for (let i = 0; i < repeat; i++) {
      setTimeout(() => {
        const result = task(i + 1);
        console.log(`Execution #${i + 1} of "${name}":`, result);
      }, i * delay);
    }
  }

  // Run all tasks in sequence
  runAll({ delay = this.config.delay, repeat = this.config.repeat } = {}) {
    console.log(`Running all tasks with repeat=${repeat}, delay=${delay}ms`);
    for (const [name] of this.tasks) {
      this.runTask(name, { delay, repeat });
    }
  }
}

// === Example Usage ===

// Create runner with default config
const runner = new TaskRunner({ delay: 500, repeat: 2 });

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
runner.addTask("greet", greet);
runner.addTask("square", square);
runner.addTask("emoji", randomEmoji);

// Run individual tasks
runner.runTask("greet");              // uses default config
runner.runTask("square", { repeat: 3, delay: 300 }); // custom config

// Run all tasks
runner.runAll({ repeat: 1, delay: 200 });
