document.write("hello world")
console.log("This is a statement")
console.warn("warning")
console.error("Error")
//variable declaration
/*
These
are
commented
*/
// let const var
let name1="ammu"
console.log(name1)
let salary=75000
console.log(salary)
console.log(typeof(salary))
salary=90000
console.log(salary)


//cannot reassign a const value
// pi=3.1418
//console.log(pi)
var isValid=false
console.log(isValid)
isValid=true
console.log(isValid)
let myAge
console.log(myAge)//Undefined

console.log(100+200)
console.log(100-200)
console.log(100*200)
console.log(100/200)
console.log(10%5)
let a=10
let b=20
let c
c=a+b
console.log("Sum of {a} and ${b} is${c}")
c=a++
console.log(c)
let d=++a
console.log(d)

let x=5
// x=x+5
x+=5
console.log(x)
let y=2
// y-=6
console.log(y)
//OR ||
// AND &&
// NOT !
let flag1=true
let flag2=false
//comparison operator
console.log(flag1==flag2)//value comparison
console.log(flag1=flag2)//value and type comparison
console.log((flag1!=flag2)||(2,3))
console.log((flag1!=flag2) &&(2,3))
//conditional statements
if (5>3){
    console.log("5 is greater than 3")
}
else if(5==3){
    console.log("5 is equal to 3")
}
else{
    console.log("5 is equal to 3")
}
let time= new Date().getHours()
console.log(time)
if(time<12){
    console.log("Good morning")
}
else if(time <= 18){
    console.log("Good evening")
}
else{
    console.log("Good night")
}
//loops
let Sum=0
for(let i=0;i<=10;i++){
    Sum+=i
}
console.log(Sum)
let product=0
for(let i=0;i<=10;i++){
    product*=i
}
console.log(product)
//reference types
//objects
let student={
    name:"sreerag",
    age:24,
    hobby:'sports'
}
console.log(student)
console.log(student.name)
console.log("student.age")
const fruits={
    a:"apple",
    b:"grapes",
    c:"bannana"
}
console.log(fruits)
console.log(fruits.a)
console.log(fruits.b)
console.log(fruits.c)
//funstions
//function definition
function add(){
let a=10
let b=20
let c
c=a+b
console.log("sumof ${a} and ${b} is {c}")
}
add()
function addnumbers(num1,num2){
    return num1+num2
}
let result=addnumbers(45,34)
console.log(result)
console.log(addnumbers(40,30))

//Arrays
let seasons =["winter","summer","rainy"]
console.log(seasons)
console.log(seasons[0])
console.log(seasons[1])
console.log(seasons[2])
for(let i=0;i<seasons.length;i++){
    console.log(seasons[i])
}
