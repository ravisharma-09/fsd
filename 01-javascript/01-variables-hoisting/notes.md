# 01 · Variables, Scope & Hoisting

## Mental model: every variable is a box 📦

| | `var` | `let` | `const` |
|---|---|---|---|
| Scope (where the box lives) | Function | Block `{}` | Block `{}` |
| Before its line runs | `undefined` | Error (TDZ) | Error (TDZ) |
| Reassign | ✅ | ✅ | ❌ |
| Redeclare | ✅ | ❌ | ❌ |
| Value needed at declaration | No | No | **Yes** |

## How JS runs code: 2 phases
1. **Memory phase**: create all the boxes first
   - `var` → filled with `undefined`
   - `let`/`const` → box exists but is **locked** (TDZ)
   - function declaration → the whole function is stored
2. **Execution phase**: run line by line, put values in the boxes

**TDZ (Temporal Dead Zone)**: the time from the start of the scope until the `let`/`const` line runs. Touching the variable in that window → `ReferenceError`.

```js
console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError (TDZ)
let b = 20;

greet();        // "hi": the whole function is hoisted
function greet() { console.log("hi"); }

sayHi();        // TypeError: sayHi is not a function
var sayHi = function () {};
```

## const with objects
`const` locks the **box**, not the **stuff inside**.
```js
const user = { name: "Ravi" };
user.name = "Amit"; // ✅
user = {};          // ❌ TypeError
```

## The famous loop + setTimeout question
```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 3 3 3
for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 0 1 2
```
- setTimeout runs **later**, after the loop has finished.
- `var` → only **one** `i` box, shared by all callbacks → by then it's 3.
- `let` → a **new** `i` box on every iteration → each callback has its own value.
- Old fix: an IIFE `(function (j) { setTimeout(() => console.log(j)) })(i)`

## Traps ⚠️
- "let/const are not hoisted" → WRONG. They are hoisted but locked in the TDZ.
- Shadowing: an inner `let a` makes the outer `a` invisible for the whole block.
- `x = 5` without a declaration → an accidental global (non-strict mode).

## Rule for real code
Use `const` by default → `let` if the value changes → never `var`.

## Interview Q&A
**Q: var vs let vs const?**
`var` is function-scoped, hoisted as `undefined`, and can be redeclared. `let`/`const` are block-scoped and in the TDZ until their line runs. `const` can't be reassigned, but its object contents can change.

**Q: What is hoisting?**
In the memory phase JS creates memory for declarations before running the code. `var` gets `undefined`, functions are stored fully, and `let`/`const` stay uninitialized (TDZ). Code does not physically move.

**Q: What is the TDZ, and why does it exist?**
The window before a `let`/`const` is initialized. Accessing the variable throws a `ReferenceError`. It exists to catch use-before-declare bugs that `var` would hide as `undefined`.

**Q: Output?**
```js
var x = 1;
function foo() { console.log(x); var x = 2; }
foo(); // undefined: the local var x is hoisted and shadows the global
```
