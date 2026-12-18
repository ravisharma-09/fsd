// 02 · Closures: PRACTICE (easy → interview level)
// Run: node fsd-prep/01-javascript/02-closures/practice.js
// Write your code under each TODO, then uncomment the test lines.
// If the output matches the "expected" comment, you've got it.

// ─────────────────────────────────────────────
// C1 (warm-up): makeGreeter(name) returns a function.
// Calling that function prints "Hello, <name>!"
// ─────────────────────────────────────────────
function makeGreeter(name) {
  // TODO
  return function () {
    console.log(`Hello, ${name}`)
  }
}
// const hi = makeGreeter("Ravi");
// hi(); // expected: Hello, Ravi!

// ─────────────────────────────────────────────
// C2: makeCounter() → returns a function that gives 1, 2, 3... on each call.
// Two counters must NOT share their count.
// ─────────────────────────────────────────────
function makeCounter() {
  // TODO
  const a = 0
  return function () {
    a++ 
  }
  
}
const a = makeCounter();
const b = makeCounter();
console.log(a(), a(), b()); // expected: 1 2 1

// ─────────────────────────────────────────────
// C3: makeMultiplier(n) → returns a function that multiplies its input by n.
// ─────────────────────────────────────────────
function makeMultiplier(n) {
  // TODO
}
// const double = makeMultiplier(2);
// const triple = makeMultiplier(3);
// console.log(double(5), triple(5)); // expected: 10 15

// ─────────────────────────────────────────────
// C4 (predict): What prints? Write your guess first.
// My guess:
// ─────────────────────────────────────────────
// function outer() {
//   let x = 1;
//   function inner() { return x; }
//   x = 99;
//   return inner;
// }
// console.log(outer()());

// ─────────────────────────────────────────────
// C5 ⭐ INTERVIEW: createBankAccount(initial)
// - deposit(amt)   → adds money, returns the new balance
// - withdraw(amt)  → if there isn't enough money return "Insufficient funds", else return the new balance
// - getBalance()   → returns the balance
// - account.balance must be undefined (private!)
// Hint: return an OBJECT whose methods all use one `let balance`.
// ─────────────────────────────────────────────
function createBankAccount(initial) {
  // TODO
}
// const acc = createBankAccount(100);
// console.log(acc.deposit(50));    // expected: 150
// console.log(acc.withdraw(500));  // expected: Insufficient funds
// console.log(acc.withdraw(30));   // expected: 120
// console.log(acc.getBalance());   // expected: 120
// console.log(acc.balance);        // expected: undefined

// ─────────────────────────────────────────────
// C6 ⭐ INTERVIEW: once(fn): fn runs only the first time.
// Later calls return the first result without running fn again.
// ─────────────────────────────────────────────
function once(fn) {
  // TODO
}
// const init = once(() => { console.log("running init"); return 42; });
// console.log(init()); // expected: running init  then  42
// console.log(init()); // expected: 42  (no "running init")

// ═════════════════════════════════════════════
// ✅ SOLUTIONS (checked 18 Dec). Try first, then compare!
// ═════════════════════════════════════════════
// Review of your attempt:
// C1 ✅ logic correct, but the output is missing the "!" → `Hello, ${name}!`  (in machine rounds, exact output matters)
// C2 ❌ 2 bugs:
//    1. `const a = 0` then `a++` → TypeError (a const can't change) → use `let`
//    2. the inner function doesn't RETURN anything → prints undefined → add `return count`
//    Also: naming the inner var `a` and the outside counter `a` is confusing. Use clear names like `count`.
//
// C1
// function makeGreeter(name) {
//   return function () {
//     console.log(`Hello, ${name}!`);
//   };
// }
//
// C2: count lives in the backpack, and each makeCounter() call = a new backpack
// function makeCounter() {
//   let count = 0;
//   return function () {
//     count++;
//     return count;
//   };
// }
//
// C3: n is remembered and x comes in on each call
// function makeMultiplier(n) {
//   return function (x) {
//     return x * n;
//   };
// }
//
// C4 → 99 (a closure keeps a REFERENCE to x, not a copy; x was 99 before inner ran)
//
// C5: one private `balance`, shared by 3 methods
// function createBankAccount(initial) {
//   let balance = initial;              // NOT on the object → private
//   return {
//     deposit(amt) {
//       balance += amt;
//       return balance;
//     },
//     withdraw(amt) {
//       if (amt > balance) return "Insufficient funds";
//       balance -= amt;
//       return balance;
//     },
//     getBalance() {
//       return balance;
//     },
//   };
// }
// Interview follow-up: "what if amt is negative or not a number?" → validate:
//   if (typeof amt !== "number" || amt <= 0) throw new Error("Invalid amount");
//
// C6: the `called` flag + the saved `result` live in the closure
// function once(fn) {
//   let called = false, result;
//   return function (...args) {
//     if (!called) {
//       called = true;
//       result = fn.apply(this, args);   // apply keeps `this` + passes all args
//     }
//     return result;
//   };
// }
