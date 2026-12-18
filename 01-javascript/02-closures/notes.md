# 02 · Closures

## One line
A **closure** = a function **plus the outer variables it remembers**, even after the outer function has finished.
🧠 The function carries a **backpack** 🎒 holding the outer variables it uses.

## Step 0: a function can return a function
Before closures, get comfortable with this:
```js
function makeGreeter() {
  return function () {
    console.log("hello");
  };
}
const g = makeGreeter(); // g is now the INNER function (it hasn't run yet)
g();                     // "hello": now it runs
```
`makeGreeter()` runs once and **hands you back** a function. You call that one later.

## Step 1: the inner function uses an outer variable
```js
function makeGreeter(name) {
  return function () {
    console.log("hello " + name); // uses `name` from outside
  };
}
const g = makeGreeter("Ravi"); // makeGreeter has FINISHED here
g();                           // "hello Ravi": name is still remembered!
```
Normally `name` would be deleted when `makeGreeter` finishes. But the inner function still needs it, so JS **keeps it alive**. That's a closure.

## Step 2: the counter (the classic example), line by line
```js
function counter() {
  let count = 0;          // 1. a box called count is created = 0
  return function () {    // 2. return the inner function (count goes in its backpack)
    count++;              // 4. when called: change the count IN THE BACKPACK
    return count;
  };
}

const c1 = counter();     // 3. c1 = the inner function + backpack {count: 0}
c1(); // 1                //    backpack → {count: 1}
c1(); // 2                //    backpack → {count: 2}

const c2 = counter();     // new call = NEW backpack {count: 0}
c2(); // 1                // c1 and c2 do NOT share anything
```

## How it works inside
- JS uses **lexical scope**: a function finds variables based on **where it is written**, not where it's called.
- The closure holds a **reference** to the variable, **not a copy**. If the variable changes later, the closure sees the new value.

```js
function outer() {
  let x = 10;
  const inner = () => console.log(x);
  x = 20;         // changed AFTER inner was created
  return inner;
}
outer()();        // 20 (reference, not a copy)
```

## Where closures are used
- **Private data**: a bank balance nobody can touch directly
- **Functions that remember**: `once`, `memoize`, `debounce`, `throttle`
- **Callbacks / setTimeout / event handlers**
- **React**: hooks rely on closures. *Stale closure* = an effect sees an old state value.

## Traps ⚠️
- "A closure copies the value" → WRONG, it keeps a **reference**.
- A `var` in a loop + closures → all of them share one variable → `3 3 3`.
- Closures keep memory alive → holding big data in one can cause a memory leak.

## Interview Q&A
**Q: What is a closure?**
A function bundled with its lexical environment. The inner function can access the outer function's variables even after the outer function has returned.

**Q: Real use case?**
Data privacy (a counter or bank account), `once`, memoize, debounce/throttle, event handlers, React hooks.

**Q: Write `once(fn)`**
```js
function once(fn) {
  let called = false, result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
```
`called` lives in the backpack, so it remembers across calls.

**Q: Output?**
```js
const fns = [];
for (var i = 0; i < 3; i++) fns.push(() => i);
console.log(fns[0](), fns[1](), fns[2]()); // 3 3 3 (with let → 0 1 2)
```
