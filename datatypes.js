//In JavaScript, data types can be classified into two main categories: primitive and non-primitive 

//Primitive Data Types:They store simple values and are immutable (cannot be changed after creation)

//1.String
let name = "Alice";         // Double quotes
let greeting = 'Hello!';    // Single quotes
let message = `Hi, ${name}! Welcome to JavaScript!`;  // Template literal
console.log(message);  // Outputs: Hi, Alice! Welcome to JavaScript!

//2.Number
let age=30;
console.log(typeof age);

//3.Booleans
let isadult=false;
let myage=24;
if(myage>=18)
{
    isadult=true;
}
if(isadult)
{
    console.log("I am adult");
}
else{
    console.log("I am not adult")
}

//4.Undefined: undefined is the default value assigned to a variable that has been declared but not yet assigned a value.
let a;
console.log(a);
console.log(typeof a);

//5.Null :null is an intentional absence of any object value. Unlike undefined, which means “not yet assigned,” null is used to explicitly represent “no value.”
let emptyBox = null;
console.log(emptyBox);  // Outputs: null

//Key Difference Between undefined and null:

/* undefined: Automatically assigned by JavaScript when a variable is declared but not initialized.
null: Explicitly assigned by the programmer to indicate the absence of any value or object.
Think of undefined as "I don’t know what this is yet" and null as "I know there’s nothing here."*/

//6.Symbols and BigInt
//Symbols: Unique and immutable primitive values that can be used as object property keys.
let uniqueKey = Symbol("unique");
console.log(uniqueKey);  // Outputs: Symbol(unique)
//BigInt: Used to represent integers larger than the maximum safe integer limit for Number type.
let largeNumber = BigInt(9007199254740991);  // Very large number
console.log(largeNumber);  // Outputs: 9007199254740991n


//Non-Primitive (Reference) Data Types: Non-primitive data types are more complex and include objects and arrays. These types can store collections of data and are mutable, meaning their content can be changed after creation.

//1.Objects: Objects in JavaScript are collections of key-value pairs. You can think of them like dictionaries or maps in other programming languages. Each key is a string (or symbol), and each value can be any data type (including other objects).
let myobject= {
    "name":"Lakshya",
    "age":"24",
    "profession":["programmer","teacher"],
    "courses":[
        {
            "name":"JS Basic",
            "duration":"2 weeks"
        },
        {
            "name":"JS adv",
            "duration":"3 weeks"
        }
    ]
}

//2. Arrays: Arrays are used to store multiple values in a single variable, and they can hold any type of data, including numbers, strings, and even other arrays or objects. Arrays are also a type of object in JavaScript, but they come with special methods to manipulate the data inside them.
let colors = ["red", "green", "blue"];
console.log(colors[0]);  // Outputs: red

// Arrays can hold mixed data types
let mixedArray = [42, "hello", true, { key: "value" }];
console.log(mixedArray[3]);  // Outputs: { key: "value" }
