// 01 · Variables, Scope & Hoisting: PRACTICE
// Run: node fsd-prep/01-javascript/01-variables-hoisting/practice.js
// For "predict" questions: write your guess in the comment FIRST, then uncomment and run.

// ─────────────────────────────────────────────
// P1 (predict): What prints?
// My guess: 3 3 3
// ─────────────────────────────────────────────
// for (var i = 0; i < 3; i++) {
//   console.log(i);
// }

// ─────────────────────────────────────────────
// P2 (predict): What prints? (careful: shadowing + TDZ)
// My guess:  refrence error
// ─────────────────────────────────────────────
// let a = 1;
// {
//   console.log(a);
//   let a = 2;
// }

// ─────────────────────────────────────────────
// P3 (predict): What prints?
// My guess: function
// undefined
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
// for (let k = 0; k<5 ; k++){
//      setTimeout(() => console.log(k), 0);
// }

// your (b):
//  IIFE: it runs right away and gets a COPY of k as j
//    for (var k = 0; k < 5; k++) {
//      (function (j) {
//        setTimeout(() => console.log(j), 0);
//      })(k);
//    }

// ─────────────────────────────────────────────
// P5 (predict): Which lines throw an error, and which work?
// My guess:lineB
// ─────────────────────────────────────────────
// const arr = [1, 2];
// arr.push(3);      // line A
// arr = [4, 5];     // line B

// ═════════════════════════════════════════════
// ✅ SOLUTIONS (checked 18 Dec): score 8/10, all done except P4(b)
// ═════════════════════════════════════════════
// P1 ❌ 0 1 2: there's no setTimeout, so it prints right away on each iteration.
//    var only causes "3 3 3" when something runs LATER and reads i.
// P2 ✅ ReferenceError: the inner `let a` is hoisted in the block (TDZ) and shadows the outer a.
// P3 ✅ "function" then "undefined": function declarations are hoisted fully,
//    `var bye` is hoisted only as undefined (typeof never throws).
// P4(a) ✅ let gives a new k on every iteration → 0 1 2 3 4
// P4(b) IIFE: it runs right away and gets a COPY of k as j
//    for (var k = 0; k < 5; k++) {
//      (function (j) {
//        setTimeout(() => console.log(j), 0);
//      })(k);
//    }
// P5 ✅ Line A works (it changes the inside of the array); Line B → TypeError: Assignment to constant variable.
