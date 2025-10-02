/*
let nacimiento =  prompt("Ingrese su año de nacimiento:");
let edad = 2024 - nacimiento;
alert("Tienes " + edad + " años");
*/
/*
let nacimiento =  prompt("En que año naciste:");
let fecha_actual = new Date();
let anio_actual = fecha_actual.getFullYear();
let edad = anio_actual - nacimiento;
alert("Tienes " + edad + " años");
*/


// cuestionario

let score = 0;


let q1 = prompt("¿Cuál es la capital de Perú? a) Santiago b) Lima c) Buenos Aires");
if(q1.toLowerCase() === "b" || q1.toLowerCase() === "lima"){score++;}

let q2 = prompt("5+5=? a) 11 b) 2 c) 10");
if(q2.toLowerCase() === "c" || q2.toLowerCase() === "10"){score++;}

alert("Tu puntaje es: " + score + "/2");