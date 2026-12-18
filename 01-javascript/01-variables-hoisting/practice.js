// 01 · Variables, Scope & Hoisting: PRACTICE
// Run: node fsd-prep/01-javascript/01-variables-hoisting/practice.js
// For "predict" questions: write your guess in the comment FIRST, then uncomment and run.

// ─────────────────────────────────────────────
// P1 (predict): What prints?
// My guess:
// ─────────────────────────────────────────────
// for (var i = 0; i < 3; i++) {
//   console.log(i);
// }

// ─────────────────────────────────────────────
// P2 (predict): What prints? (careful: shadowing + TDZ)
// My guess:
// ─────────────────────────────────────────────
// let a = 1;
// {
//   console.log(a);
//   let a = 2;
// }

// ─────────────────────────────────────────────
// P3 (predict): What prints?
// My guess:
// ─────────────────────────────────────────────
// console.log(typeof hello);
// console.log(typeof bye);
// function hello() {}
// var bye = () => {};

// ─────────────────────────────────────────────
// P4 (fix it): This prints 5 5 5 5 5. Make it print 0 1 2 3 4.
// Do it TWO ways: (a) with let  (b) with an IIFE, keeping var
// ─────────────────────────────────────────────
// for (var k = 0; k < 5; k++) {
//   setTimeout(() => console.log(k), 0);
// }

// your (a):

// your (b):

// ─────────────────────────────────────────────
// P5 (predict): Which lines throw an error, and which work?
// My guess:
// ─────────────────────────────────────────────
// const arr = [1, 2];
// arr.push(3);      // line A
// arr = [4, 5];     // line B
