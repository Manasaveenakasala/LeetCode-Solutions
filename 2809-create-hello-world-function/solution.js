// let a = myFunction("Hello World");
// function myFunction[a];
// return a;

function createHelloWorld() {
    return function(...args) {
        return "Hello World";
    }
}