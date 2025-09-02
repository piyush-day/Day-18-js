// call
// var person1 = {fristName: 'Petabyets', lastName: 'stundents'};
// function test (greeting, year){
//     console.log(greeting + '' + this.fristName + '' + this.lastName + '' + year);
// }
// test.call(person1, 'Hello');

//  apply 
let obj = {
    name: "aman",
    age: 25,
    email: "aman123@gamil.com",
};

function fun (greets, gender){
    console.log(greets + "" +  this.name + " " + this.age + "years old "  + this.email + gender );
    
}
fun.apply(obj , ["hey....", "male"]);


// Bind

var person = {fristName: 'piyush', lastName: ' dubey'};
function test (greeting, year){
    console.log(greeting + "" + this.fristName + '' + this.lastName + '' + year);
    
}
var user = test.bind(person);
user("hello",2021)

// promises , async , await in js 

async function myFunction() {
    let myPromise = new Promise(function (resolve, reject) {
        resolve("Hello World");
    });

    const result = await myPromise;
    return result;
}

myFunction().then(console.log); // Output: Hello World
