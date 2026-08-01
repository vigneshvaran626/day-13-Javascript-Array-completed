let fruits=["apple", "banana", "cherry", "date", "elderberry"];
console.log(fruits.includes("banana"));


 fruits=["apple", "banana", "cherry", "date", "elderberry"];
console.log(fruits.slice(1,4));
console.log(fruits);


fruits=["apple", "banana", "cherry", "date", "elderberry"];
console.log(fruits.splice(1,3,"ramu"));
console.log(fruits);

fruits=["apple", "banana", "cherry", "date", "elderberry"];
console.log(fruits[0].concat(fruits[1]));

fruits=["apple", "banana", "cherry", "date", "elderberry"];
console.log(fruits.join(" "));

 fruits=[ "banana", "cherry", "date", "elderberry","apple"];
console.log(fruits.sort());

fruits=[1,20,15,3,0];
console.log(fruits.sort((a,b)=>a-b));


fruits=[1,20,15,3,8];
console.log(fruits.sort((a,b)=>(b-a)));


fruits=[ "banana", "cherry", "date", "elderberry","apple"];
console.log(fruits.reverse());