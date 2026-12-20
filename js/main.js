/* Declaracion De variables Iniciales*/
let carga = true

const materia = "INGLES"
const notaMinima = 0
const notaMaxima = 10

let alumnos =[]

function registrarAlumno(){

    let nombre = prompt("Ingrese el nombre del alumno")
    let apellido = prompt("Ingrese el apellido del alumno")

    let id = alumnos.length + 1

    let alumno = [
        nombre,
        apellido,
        id,
        false,//Ahora no es relevante (Lo dejo a futuro para validacion) 
        0,//guardar cantidad de notas
        [],
        0// guardar promedio
    ]
    alumnos.push(alumno)
}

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
    let respuestaNota

    for(let i = 0; i < cargas; i++){

        respuestaNota = prompt("Ingrese la "+contador+"º nota del Alumno")

        if(respuestaNota == null){
            alert("Se cancelo la carga de notas")
            i--
        }else{
            nota = Number(respuestaNota)

            if(Number.isNaN(nota) || nota < notaMinima || nota > notaMaxima){
                alert("Debe ingresar una nota entre "+notaMinima+" y "+notaMaxima)
                i--
            }else{
                console.log("Se cargo la nota "+nota)
                sumaNotas = nota + sumaNotas
                contador ++
            }
        }
    }

    console.log("En la sumatoria queda "+sumaNotas)
    return sumaNotas
}

// Calcula El Promedio De Las Notas
const calcularPromedio = (nota,cantNotas) => nota/cantNotas;

// Consulta Si Se Desea Continuar Con La Carga
function consultarContinuacion(){
    let respuestaUsuario
    let continuarRespuesta = true
    let continuarCarga = true

    while(continuarRespuesta == true){
        respuestaUsuario = prompt("Desea continuar con la Carga\nEscribe SI/NO para seguir")

        if(respuestaUsuario == null){
            alert("Se cancelo la carga")
            continuarRespuesta = false
            continuarCarga = false
        }else{
            respuestaUsuario = respuestaUsuario.toLowerCase()

            if (respuestaUsuario == "si"){
                alert("Continuamos con el siguiente alumno")
                continuarRespuesta = false
            }else if (respuestaUsuario == "no"){
                alert("Terminamos con la carga de notas")
                continuarRespuesta = false
                continuarCarga = false
            }else{
                alert("Opcion Invalida")
                continuarRespuesta = true
            }
        }
    }

    return continuarCarga
}

/* Programa Principal */
do{
    let nombre = solicitudDatos(
        "Ingresar nombre del Alumno",
        "Ingresar apellido del Alumno"
    )
    console.log("Se ingreso al alumno "+nombre)

    /* Informe De Accion*/
    alert("Realizaremos La carga de notas de " + materia + " Para el Alumno\n\n " + nombre)

    let controlCantNotas = false
    let cantidadNotas

    do{
        cantidadNotas = Number(prompt("Ingrese la cantidad de notas que desea cargar del alumno"))

        if(Number.isInteger(cantidadNotas) && cantidadNotas>0){
            alert("En la siguiente parte comenzaremos la carga")
            controlCantNotas = true
        }else{
            alert("INGRESO UN VALOR NO VALIDO")
        }
    }while(controlCantNotas == false)

    let notaSinCalculo = cargaDeNotas(cantidadNotas)

    const promedio = calcularPromedio(notaSinCalculo, cantidadNotas)

    alert("El promedio del alumno: "+nombre+" es: "+promedio.toFixed(2))

    carga = consultarContinuacion()

}while(carga == true)