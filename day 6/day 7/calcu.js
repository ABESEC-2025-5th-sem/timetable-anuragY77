const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const output = document.getElementById('output');
// console.log("num1:",num1.value);
// console.log("num2:",num2.value);
let result = 0;
const add = ()=>{

    if (num1.value=="" || num2.value==""){
        error.innerText = "Please enter both numbers";
        error.style.color = "red";

    console.log("parseInt(num1.value)", + parseInt(num1.value));
    console.log("parseInt(num2.value)", + parseInt(num2.value));
    
}
const sub = ()=>{

    let result = parseInt(num1.value) - parseInt(num2.value);
}
const mul = ()=>{

    let result = parseInt(num1.value) * parseInt(num2.value);
}
const div = ()=>{

    let result = parseInt(num1.value) / parseInt(num2.value);
}