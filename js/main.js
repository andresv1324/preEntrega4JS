/* Declaracion De variables Iniciales*/
let cantidadNotas

let respuesta
let carga = true


const materia = "INGLES"
const notaMinima = 0
const notaMaxima = 10

/* Solicitud De Nombre*/
function solicitudDatos(mensajeNombre, mensajeApellido){
    const nombreAlumno = prompt(mensajeNombre)
    const apellidoAlumno = prompt(mensajeApellido)
    const nombreCompleto = nombreAlumno + " " + apellidoAlumno;

    return nombreCompleto
}

// Realiza La carga De Notas Por Cantidad Entregada
function cargaDeNotas(cargas){
    let contador = 1
    let nota = 0
    let sumaNotas = 0

    while(cargas != 0){

        nota = Number(prompt("Ingrese la "+contador+"º nota del Alumno"))

        if(Number.isNaN(nota) || nota < notaMinima || nota > notaMaxima){
            alert("Debe ingresar una nota entre "+notaMinima+" y "+notaMaxima)
        }else{
            console.log("Se cargo la nota "+nota)
            sumaNotas = nota + sumaNotas
            contador ++
            cargas --
        }
    }

    console.log("En la sumatoria queda "+sumaNotas)
    return sumaNotas
}

const calcularPromedio = (nota,cantNotas) => nota/cantNotas;

do{
    let nombre = solicitudDatos(
        "Ingresar nombre del Alumno",
        "Ingresar apellido del Alumno"
    )
    console.log("Se ingreso al alumno"+nombre)

    /* Informe De Accion*/
    alert("Realizaremos La carga de notas de " + materia + " Para el Alumno\n\n " + nombre)

    let controlCantNotas = false
    do{
        cantidadNotas = Number(prompt("Ingrese la cantidad de notas que desea cargar del alumno"))
        if(Number.isInteger(cantidadNotas) && cantidadNotas>0){
            alert("En la siguiente parte comenzaremos la carga")
            controlCantNotas =true
        }else{
            alert("INCRESO UN VALOR NO VALIDO")
        }
    }while(controlCantNotas==false)

    let notaSinCalculo = cargaDeNotas(cantidadNotas)

    const promedio = calcularPromedio(notaSinCalculo, cantidadNotas);

    alert("El promedio del alumno: "+nombre+" es: "+promedio.toFixed(2))

    respuesta = true
    while(respuesta == true){
        respuesta = prompt("Desea contionuar con la Carga\nEscribe SI/NO para seguir")
        respuesta = respuesta.toLowerCase()

        if (respuesta == "si"){
            /* Condicion Para Continuar*/
            alert("Coninuamos con la siguiente nota")
            respuesta = false
        }else if (respuesta == "no"){
            /* Condicion De Saida*/
            alert("Terminamos con la carga de notas")
            respuesta = false
            carga = false
        }else{
            /* Condicion De Error*/
            alert("Opcion Invalida")
            respuesta = true
        }
    }
}while(carga==true)