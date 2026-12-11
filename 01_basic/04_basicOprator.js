let x = 1;
 let xx = -x; // unary negation was applied
 //console.log(xx);

 let xo=3, y=5;
 //console.log((y-x),(","),(x*y));

 let str1 = "hello ";
 let str2 = "ridhi";

 let str3 = str1 + str2;
 //console.log(str3);

// console.log(1 + 2);
  //console.log("1" + 2 + 2);
   //console.log(1 + "2");
   // console.log("1" + "2");
let a = 2;
let b=4;

let c = 4-(a =b-1); //assingmwnt retun a value
console.log(a);
console.log(b);
console.log(c);

let aa, bb, cc;
aa = bb= cc= 3+5; // chaining assingment
console.log(aa);
console.log(bb);
console.log(cc);

let n = 3; //modiefued in place
n += 3; //n =n+3
n *= 4; //n = n * 4
console.log(n);

let counter = 9; // basic increment
counter ++;
console.log(counter);

// postfix and prifix inc/dec difference
//The prefix form returns the new value while the postfix form returns the old value (prior to increment/decrement).

let count = 4;
let q = ++count;
console.log(q);

let count2 =4 ;
let p = count2++;
console.log(p);

//If the result of increment/decrement is not used, there is no difference in which form to use:

let counter4 = 0;
counter4++;
++counter4;
console.log( counter4 ); // 2, the lines above did the same


//If we’d like to increase a value and immediately use the result of the operator, we need the prefix form:

let counter5 = 0;
console.log( ++counter5 ); // 1


//If we’d like to increment a value but use its previous value, we need the postfix form:

let counter7 = 0;
console.log( counter7++ ); // 0



