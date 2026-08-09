/* ============================================
   TALLER DE EJERCICIOS LINEALES - JAVASCRIPT
   ============================================ */

/* -------------------------------------------
   Ejercicio 1: Salario con descuentos
   Salud 4% + Pensión 7%
------------------------------------------- */
let salarioBase = parseFloat(prompt("Ingrese el salario del trabajador:"));

let descuentoSalud = salarioBase * 0.04;
let descuentoPension = salarioBase * 0.07;
let salarioNeto = salarioBase - descuentoSalud - descuentoPension;

console.log("---- Ejercicio 1: Salario ----");
console.log("Descuento salud: " + descuentoSalud);
console.log("Descuento pensión: " + descuentoPension);
console.log("Salario neto a pagar: " + salarioNeto);


/* -------------------------------------------
   Ejercicio 2: Área de un triángulo
   a = (b*h)/2
------------------------------------------- */
let base = parseFloat(prompt("Ingrese la base del triángulo:"));
let altura = parseFloat(prompt("Ingrese la altura del triángulo:"));

let areaTriangulo = (base * altura) / 2;

console.log("---- Ejercicio 2: Área del triángulo ----");
console.log("El área es: " + areaTriangulo);


/* -------------------------------------------
   Ejercicio 3: Operaciones básicas entre 2 números
------------------------------------------- */
let num1 = parseFloat(prompt("Ingrese el primer número:"));
let num2 = parseFloat(prompt("Ingrese el segundo número:"));

let suma = num1 + num2;
let resta = num1 - num2;
let multiplicacion = num1 * num2;
let division = num1 / num2;
let modulo = num1 % num2;

console.log("---- Ejercicio 3: Operaciones ----");
console.log("Suma: " + suma);
console.log("Resta: " + resta);
console.log("Multiplicación: " + multiplicacion);
console.log("División: " + division);
console.log("Módulo: " + modulo);


/* -------------------------------------------
   Ejercicio 4: Sueldo mensual con horas extra
------------------------------------------- */
let horasNormales = parseFloat(prompt("Ingrese el número de horas normales trabajadas:"));
let valorHoraNormal = parseFloat(prompt("Ingrese el valor de la hora normal:"));
let horasExtra = parseFloat(prompt("Ingrese el número de horas extra trabajadas:"));
let valorHoraExtra = parseFloat(prompt("Ingrese el valor de la hora extra:"));

let sueldoMensual = (horasNormales * valorHoraNormal) + (horasExtra * valorHoraExtra);

console.log("---- Ejercicio 4: Sueldo mensual ----");
console.log("Sueldo mensual: " + sueldoMensual);


/* -------------------------------------------
   Ejercicio 5: Precio + IVA
------------------------------------------- */
let precioProducto = parseFloat(prompt("Ingrese el precio del producto (sin IVA):"));

let iva = precioProducto * 0.19; // en Colombia el IVA general es 19%
let totalPagar = precioProducto + iva;

console.log("---- Ejercicio 5: IVA ----");
console.log("Precio sin IVA: " + precioProducto);
console.log("Valor del IVA: " + iva);
console.log("Total a pagar: " + totalPagar);


/* -------------------------------------------
   Ejercicio 6: Porcentaje de hombres y mujeres
------------------------------------------- */
let hombres = parseInt(prompt("Ingrese el número de alumnos hombres:"));
let mujeres = parseInt(prompt("Ingrese el número de alumnas mujeres:"));

let totalAlumnos = hombres + mujeres;
let porcentajeHombres = (hombres / totalAlumnos) * 100;
let porcentajeMujeres = (mujeres / totalAlumnos) * 100;

console.log("---- Ejercicio 6: Porcentaje del salón ----");
console.log("Porcentaje de hombres: " + porcentajeHombres + "%");
console.log("Porcentaje de mujeres: " + porcentajeMujeres + "%");


/* -------------------------------------------
   Ejercicio 7: Promedio de 3 notas (rango 1 a 5)
------------------------------------------- */
let nota1 = parseFloat(prompt("Ingrese la primera nota (1 a 5):"));
let nota2 = parseFloat(prompt("Ingrese la segunda nota (1 a 5):"));
let nota3 = parseFloat(prompt("Ingrese la tercera nota (1 a 5):"));

let promedio = (nota1 + nota2 + nota3) / 3;

console.log("---- Ejercicio 7: Promedio de notas ----");
console.log("El promedio es: " + promedio);
