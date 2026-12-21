
/* Declaracion De variables Iniciales*/
let carga = true

const materia = "INGLES"
const notaMinima = 0
const notaMaxima = 10

//Profesor Dejo El Comentario No Entendi la Consigna Bien 
//Y De La Forma Estoy Haciendo El Trabajo Sin Tener Que Cambiar Todo
//Solo Se Me Ocurrio Cargarlos Manual

let alumnos = [
    ["Santiago", "Ramirez", 1, false, 3, [8, 7, 9], 8],
    ["Valentina", "Castro", 2, false, 4, [6, 9, 8, 7], 7.5],
    ["Matias", "Gonzalez", 3, false, 2, [10, 8], 9],
    ["Camila", "Rodriguez", 4, false, 5, [7, 6, 9, 8, 10], 8],
    ["Nicolas", "Fernandez", 5, false, 3, [5, 7, 8], 6.67]
]

/* Solicitud De Nombre*/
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


// Realiza La carga De Notas Por Cantidad Entregada
function cargaDeNotas(alumno, cargas){
    let contador = 1
    let nota
    let respuestaNota

    for(let i = 0; i < cargas; i++){

        respuestaNota = prompt("Ingrese la "+contador+"º nota del Alumno")

        if(respuestaNota == null){
            alert("Se cancelo la carga de notas")
            i--
        }else{
            nota = Number(respuestaNota)

            if(respuestaNota.trim() == "" || Number.isNaN(nota) || nota < notaMinima || nota > notaMaxima){
                alert("Debe ingresar una nota entre "+notaMinima+" y "+notaMaxima)
                i--
            }else{
                console.log("Se cargo la nota "+nota)
                alumno[5].push(nota)
                contador++
            }
        }
    }

    alumno[4] = alumno[5].length
}


// Calcula El Promedio De Las Notas
const calcularPromedio = (alumno) => {
    let sumaNotas = 0

    for(let i = 0; i < alumno[5].length; i++){
        sumaNotas += alumno[5][i]
    }

    alumno[6] = sumaNotas / alumno[4]

    return alumno[6]
}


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
    registrarAlumno()

    let alumnoActual = alumnos[alumnos.length - 1]

    let nombre = alumnoActual[0] + " " + alumnoActual[1]

    console.log("Se ingreso al alumno "+nombre)

    /* Informe De Accion*/
    alert("Realizaremos La carga de notas de " + materia + " Para el Alumno\n\n " + nombre)

    let controlCantNotas = false
    let cantidadNotas

    do{
        cantidadNotas = Number(prompt("Ingrese la cantidad de notas que desea cargar del alumno"))

        if(Number.isInteger(cantidadNotas) && cantidadNotas > 0){
            alert("En la siguiente parte comenzaremos la carga")
            controlCantNotas = true
        }else{
            alert("INGRESO UN VALOR NO VALIDO")
        }
    }while(controlCantNotas == false)

    cargaDeNotas(alumnoActual, cantidadNotas)

    const promedio = calcularPromedio(alumnoActual)

    alert("El promedio del alumno: "+nombre+" es: "+promedio.toFixed(2))

    carga = consultarContinuacion()

    console.log("Estado de carga:", carga)
}while(carga == true)

    

console.log("Listado completo de alumnos:", alumnos)