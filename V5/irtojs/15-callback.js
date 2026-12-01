setTimeout(doSomething,100);

function doSomething(){
    console.log("Demonstrating the callbacks");
}
console.log("The application is started");


const anon = function() { console.log("Anonymous function") };

setTimeout(anon,100);
const arrow = () => console.log("Arrow function");

setTimeout(arrow, 100);
