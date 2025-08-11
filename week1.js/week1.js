//lab1
function greetUser(name){
  console.log("Hello, "+name);
  
}
greetUser("Alice");

//lab2
function sayHello(){
  return "Hello, world!";
}
greeting = sayHello();
console.log(greeting);

//lab 3
function add(num1,num2){
  return num1+num2;

}
result = add(5,10);
console.log(result);


//lab4
var firstName= "kim";
var lastName="nini";
let fullName=firstName+" "+lastName;
let fullNameES6=`${firstName} ${lastName}`;
console.log(fullName);
console.log(fullNameES6);

//lab5
function multiply(a,b){
  return a*b;
}
const multiplyArrow = (a,b)=>a*b;
console.log(multiply(5,6));
console.log(multiplyArrow(5,6));


//lab6
function greet(name='Guest'){
    console.log(`Hello, ${name}` );
}
greet("Charlie");
greet();