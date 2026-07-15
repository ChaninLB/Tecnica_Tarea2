/* EJERCICIO #1 */

function producto(codigo, nombre, categoria, precio, cantidad) {
    this.codigo = codigo;
    this.nombre = nombre;
    this.categoria = categoria;
    this.precio = precio;
    this.cantidad = cantidad;
}

const inventario = [];

function registrarproducto(codigo, nombre, categoria, precio, cantidad) {
    const nuevoProducto = new producto(codigo, nombre, categoria, precio, cantidad);
    inventario.push(nuevoProducto);
}

let producto1 = registrarproducto(101, "laptop", "Electrónica", 800, 4);
let producto2 = registrarproducto(102, "mouse", "Accesorios", 20, 15);
let producto3 = registrarproducto(103, "teclado", "Accesorios", 35, 3);
let producto4 = registrarproducto(104, "monitor", "Electrónica", 250, 6);

for (let i = 0; i < inventario.length; i++) {
    console.log(`Codigo: ${inventario[i].codigo}, Nombre: ${inventario[i].nombre}, Categoria: ${inventario[i].categoria}, Precio: ${inventario[i].precio}, Cantidad: ${inventario[i].cantidad}`);
}

const calcularValorTotal = (inventario) => {
    let total = 0;
    for (let i = 0; i < inventario.length; i++) {
        total += inventario[i].precio * inventario[i].cantidad;
    }
    return total;
};
console.log(`Valor total del inventario: $${calcularValorTotal(inventario)}`);

const productosBajoStock = inventario.filter(producto => producto.cantidad < 5);
console.log("Productos con bajo stock:");
console.log(productosBajoStock);

console.log("inventario-----")
for (let i = 0; i < inventario.length; i++) {
    console.log("Código: " + inventario[i].codigo);
    console.log("Nombre: " + inventario[i].nombre);
    console.log("Categoría: " + inventario[i].categoria);
    console.log("Precio: $" + inventario[i].precio);
    console.log("Cantidad: " + inventario[i].cantidad);
}

/* EJERCICIO #2 */
/*
function estudiante(nombre, notas, asistencia){
    this.nombre = nombre;
    this.notas = notas; 
    this.asistencia = asistencia;
}

const arrayEstudiantes = [];

function registrarEstudiante(nombre, notas, asistencia) {
    const nuevoEstudiante = new estudiante(nombre, notas, asistencia);
    arrayEstudiantes.push(nuevoEstudiante);
}

let estudiante1 = registrarEstudiante("Luis", [8.5, 9, 7], 90);
let estudiante2 = registrarEstudiante("María", [10, 9, 8], 95);
let estudiante3 = registrarEstudiante("Pedro", [6, 7.5, 5], 80);
let estudiante4 = registrarEstudiante("Ana", [9.5, 8, 10], 85);
*/
const estudiantes = [
    { nombre: "Luis", notas: [8.5, 9.0, 7.8], asistencia: 85 },
    { nombre: "Ana", notas: [6.0, 5.5, 6.5], asistencia: 90 },
    { nombre: "Pedro", notas: [4.0, 5.0, 3.5], asistencia: 70 },
    { nombre: "María", notas: [9.5, 10, 9.8], asistencia: 60 }
];

const calcularPromedio = (notas) => {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    return suma / notas.length;
}

let promedios = estudiantes.map(estudiante => {
    return {
        nombre: estudiante.nombre,
        promedio: calcularPromedio(estudiante.notas)
    };
});
console.log(promedios)

const estudiantesPromedio = estudiantes.map(estudiante => {
    const promedioFinal = calcularPromedio(estudiante.notas);
    let rendimiento = "";
    if (promedioFinal >= 9){
        rendimiento = "Excelente";
    } else if (promedioFinal >= 7){
        rendimiento = "Bueno";
    } else if (promedioFinal >= 5){
        rendimiento = "Regular";
    } else {
        rendimiento = "Deficiente";
    }
    const aprobado = promedioFinal >= 7 && estudiante.asistencia >= 75;
    return {
        nombre: estudiante.nombre,
        promedio: promedioFinal,
        rendimiento: rendimiento,
        aprobado: aprobado
    };
});
console.log("Estudiantes con su promedio y rendimiento:");
console.log(estudiantesPromedio);

const estudiantesAprobados = estudiantesPromedio.filter(estudiante => estudiante.promedio >= 7);
for (let i = 0; i < estudiantesAprobados.length; i++) {
    console.log(estudiantesAprobados[i].nombre + " - Promedio: " + estudiantesAprobados[i].promedio);
}
console.log("Estudiantes aprobados:");
console.log(estudiantesAprobados);

console.log("NOTAS WHILE");
let i = 0;
while (i < estudiantes.length) {
    let c = 0
    console.log("Notas de " + estudiantes[i].nombre);
    while(c < estudiantes[i].notas.length){
        console.log(estudiantes[i].notas[c])
        c++
    }
    i++;
}

console.log("NOTAS FOR");
for (let i = 0; i < estudiantes.length; i++) {
    console.log("Notas de " + estudiantes[i].nombre);
    for (let j = 0; j < estudiantes[i].notas.length; j++) {
        console.log(estudiantes[i].notas[j]);
    }
}


/* EJERCICIO #3 */

function vehiculo(placa, marca, anio, kilometraje) {
    this.placa = placa;
    this.marca = marca;
    this.anio = anio;
    this.kilometraje = kilometraje;
}

const arrayVehiculos = [];

function registrarVehiculo(placa, marca, anio, kilometraje) {
    const nuevoVehiculo = new vehiculo(placa, marca, anio, kilometraje);
    arrayVehiculos.push(nuevoVehiculo);
}

let vehiculo1 = registrarVehiculo("ABC-1234", "Toyota", 2015, 120000);
let vehiculo2 = registrarVehiculo("DEF-5678", "Honda", 2018, 80000);
let vehiculo3 = registrarVehiculo("GHI-9012", "Ford", 2020, 5000);
let vehiculo4 = registrarVehiculo("JKL-3456", "Chevrolet", 2017, 100000);
console.log("Lista de Vehiculos")
console.log(arrayVehiculos)

const mayorKilometraje = (arrayVehiculos) => {
    let maxKilometraje = arrayVehiculos[0].kilometraje;
    for (let i = 1; i < arrayVehiculos.length; i++) {
        if (arrayVehiculos[i].kilometraje > maxKilometraje) {
            maxKilometraje = arrayVehiculos[i].kilometraje;
        }
    }
    return maxKilometraje;
};
console.log("Vehículo con mayor kilometraje:");
console.log(mayorKilometraje(arrayVehiculos));

function calificarAntiguedad(arrayVehiculos){
    const anioActual = 2026;
    for (let i = 0; i < arrayVehiculos.length; i++) {
        const vehiculo = arrayVehiculos[i];
        const antiguedad = anioActual - vehiculo.anio;
        let Clasificacion = "";
        if (antiguedad <= 3) {
            Clasificacion = "Nuevo";
        }else if (antiguedad <= 7) {
            Clasificacion = "Semi-nuevo";
        } else {
            Clasificacion = "Antiguo";
        }
        console.log(`${vehiculo.placa}: ${Clasificacion}`);
    }
}
console.log(calificarAntiguedad(arrayVehiculos));

/* EJERCICIO #4 */

function libro(titulo, autor, anio, disponible) {
    this.titulo = titulo;
    this.autor = autor;
    this.anio = anio;
    this.disponible = disponible;
}

const biblioteca = [];
function registrarLibro(titulo, autor, anio, disponible) {
    const nuevoLibro = new libro(titulo, autor, anio, disponible);
    biblioteca.push(nuevoLibro);
}

let libro1 = registrarLibro("Cien años de soledad", "Gabriel García Márquez", 1967, true);
let libro2 = registrarLibro("Don Quijote de la Mancha", "Miguel de Cervantes", 1605, false);
let libro3 = registrarLibro("El Principito", "Antoine de Saint-Exupéry", 1943, true);
let libro4 = registrarLibro("La Odisea", "Homero", -700, false);
let libro5 = registrarLibro("El Alquimista", "Paulo Coelho", 1988, true);
console.log(biblioteca)

function buscarPorAutor(nombreAutor){
    let encontrados = biblioteca.filter(libro => libro.autor.toLowerCase() === nombreAutor.toLowerCase());
    if (encontrados.length > 0) {
        for (let i = 0; i < encontrados.length; i++) {
            console.log(encontrados[i].titulo);
        }
    }else {
        console.log("No se encontraron libros de ese autor.");
    }
}
buscarPorAutor("Gabriel García Márquez");

const librosDisponibles = biblioteca.filter(libro => libro.disponible);
console.log(librosDisponibles);

let anioActual = 2026;
for (let i = 0; i < biblioteca.length; i++) {
    let antiguedad = anioActual - biblioteca[i].anio;
    console.log("\nLibro: " + biblioteca[i].titulo);
    if (antiguedad <= 10) {
        console.log("Clasificación: Libro Reciente");
    } else if (antiguedad <= 50) {
        console.log("Clasificación: Libro Moderno");
    } else {
        console.log("Clasificación: Libro Clásico");
    }
}

/* EJERCICIO #5 */

function Empleado(nombre, departamento, salario, experiencia) {
    this.nombre = nombre;
    this.departamento = departamento;
    this.salario = salario;
    this.experiencia = experiencia;
}

const empleados = [];

function registrarEmpleado(nombre, departamento, salario, experiencia) {
    let nuevoEmpleado = new Empleado(nombre, departamento, salario, experiencia);
    empleados.push(nuevoEmpleado);
}

registrarEmpleado("Carlos", "Sistemas", 1200, 2);
registrarEmpleado("María", "Contabilidad", 1500, 8);
registrarEmpleado("José", "Ventas", 1000, 5);
registrarEmpleado("Ana", "Recursos Humanos", 1800, 12);
registrarEmpleado("Pedro", "Marketing", 1400, 6);
console.log(empleados);

function sumarSalarios(){
    let sumaSalarios = 0;
    for (let i = 0; i < empleados.length; i++) {
        sumaSalarios += empleados[i].salario;
    }
    let promedio = sumaSalarios / empleados.length;
    console.log("Salario promedio: $" + promedio);
    }
sumarSalarios()

function salarioAlto(){
    let mayorSalario = empleados[0];
    for (let i = 1; i < empleados.length; i++) {
        if (empleados[i].salario > mayorSalario.salario) {
            mayorSalario = empleados[i];
        }
    }
    console.log("\n EMPLEADO CON MAYOR SALARIO");
    console.log("Nombre: " + mayorSalario.nombre);
    console.log("Departamento: " + mayorSalario.departamento);
    console.log("Salario: $" + mayorSalario.salario);
    }
salarioAlto()

function empleadoExperiencia(){
    for (let i = 0; i < empleados.length; i++) {
        console.log("\nEmpleado: " + empleados[i].nombre);
        if (empleados[i].experiencia < 3) {
            console.log("Clasificación: Principiante");
        } else if (empleados[i].experiencia <= 7) {
            console.log("Clasificación: Intermedio");
        } else {
            console.log("Clasificación: Experto");
        }
    }
}
empleadoExperiencia()

/* EJERCICIO #6 */

function Cuenta(titular, saldo, tipoCuenta) {
    this.titular = titular;
    this.saldo = saldo;
    this.tipoCuenta = tipoCuenta;
}

const cuentas = [];

function registrarCuenta(titular, saldo, tipoCuenta) {
    let nuevaCuenta = new Cuenta(titular, saldo, tipoCuenta);
    cuentas.push(nuevaCuenta);
}

registrarCuenta("Carlos Pérez", 1500, "Ahorros");
registrarCuenta("María López", 2500, "Corriente");
registrarCuenta("Juan Torres", 800, "Ahorros");
console.log(cuentas)

function depositar(cuenta, monto) {
    cuenta.saldo += monto;
    console.log("Nuevo saldo: $" + cuenta.saldo);
}
depositar(cuentas[0], 500);

function retirar(cuenta, monto) {
    if (monto <= cuenta.saldo) {
        cuenta.saldo -= monto;
        console.log("Nuevo saldo: $" + cuenta.saldo);
    } else {
        console.log("Fondos insuficientes.");
    }
}
retirar(cuentas[0], 300);

function consultarCuenta(cuenta) {
    console.log("Titular: " + cuenta.titular);
    console.log("Tipo de cuenta: " + cuenta.tipoCuenta);
    console.log("Saldo disponible: $" + cuenta.saldo);
}
consultarCuenta(cuentas[0]);

/* EJERCICIO #7 */

let ciudades = [
    {nombre: "Guayaquil", temperatura: 32},
    {nombre: "Quito", temperatura: 18},
    {nombre: "Cuenca", temperatura: 20},
    {nombre: "Loja", temperatura: 24},
    {nombre: "Manta", temperatura: 30}
];

for (let i = 0; i < ciudades.length; i++) {
    console.log(ciudades[i].nombre + ": " +ciudades[i].temperatura +" °C");
}

function maximaTemp(){
let maxima = ciudades[0];
    for (let i = 1; i < ciudades.length; i++) {
        if (ciudades[i].temperatura > maxima.temperatura) {
            maxima = ciudades[i];
        }
    }
    console.log("Temperatura máxima:");
    console.log(maxima.nombre + " - " + maxima.temperatura + " °C");
}
maximaTemp()

function minimaTemp(){
let minima = ciudades[0];
    for (let i = 1; i < ciudades.length; i++) {
        if (ciudades[i].temperatura < minima.temperatura) {
            minima = ciudades[i];
        }
    }
    console.log("Temperatura mínima:");
    console.log(minima.nombre + " - " + minima.temperatura + " °C");
}
minimaTemp()

function promedio(){
let suma = 0;
    for (let i = 0; i < ciudades.length; i++) {
        suma += ciudades[i].temperatura;
    }
    let promedio = suma / ciudades.length;
    console.log("Temperatura promedio: " + promedio + " °C");
}
promedio()

function clasificarClima(){
    for (let i = 0; i < ciudades.length; i++) {
        let clima = "";
        if (ciudades[i].temperatura >= 30) {
            clima = "Caluroso";
        } else if (ciudades[i].temperatura >= 20) {
            clima = "Templado";
        } else {
            clima = "Frío";
        }
        console.log(ciudades[i].nombre + ": " + clima);
    }
}
clasificarClima()

function recomnedaciones(){
for (let i = 0; i < ciudades.length; i++) {
    let clima = "";
    if (ciudades[i].temperatura >= 30) {
        clima = "Caluroso";
    } else if (ciudades[i].temperatura >= 20) {
        clima = "Templado";
    } else {
        clima = "Frío";
    }
console.log("Ciudad: " + ciudades[i].nombre);
    switch (clima) {
        case "Caluroso":
            console.log("Recomendación: Usa ropa ligera y mantente hidratado.");
            break;
        case "Templado":
            console.log("Recomendación: Clima agradable, disfruta del día.");
            break;
        case "Frío":
            console.log("Recomendación: Usa ropa abrigada.");
            break;
        default:
            console.log("No hay recomendaciones.");
    }
}
}
recomnedaciones()

/* EJERCICIO #8 */

function Habitacion(numero, tipo, precio, disponible) {
    this.numero = numero;
    this.tipo = tipo;
    this.precio = precio;
    this.disponible = disponible;
}

const habitaciones = [];

function registrarHabitacion(numero, tipo, precio, disponible) {
    let nuevaHabitacion = new Habitacion(numero, tipo, precio, disponible);
    habitaciones.push(nuevaHabitacion);
}

registrarHabitacion(101, "Simple", 40, true);
registrarHabitacion(102, "Doble", 70, false);
registrarHabitacion(103, "Suite", 120, true);
registrarHabitacion(104, "Simple", 40, true);
registrarHabitacion(105, "Suite", 150, false);
console.log(habitaciones)

function habitacionDisponible(){
let disponibles = habitaciones.filter(habitacion => habitacion.disponible);
    if (disponibles.length === 0) {
        console.log("Lo sentimos, no hay habitaciones disponibles en este momento.");
    } else {
        for (let i = 0; i < disponibles.length; i++){
            const hab = disponibles[i];
            console.log(`Habitación N° ${hab.numero} | Tipo: ${hab.tipo} | Precio: $${hab.precio} por noche`);
        }
    }
    }
habitacionDisponible()