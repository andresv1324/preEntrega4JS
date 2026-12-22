/* Declaracion De variables Iniciales*/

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


// Muestra El Listado Completo De Alumnos
function mostrarAlumnos(alumnos){
    let listado = "LISTADO DE ALUMNOS\n\n"

    for(let alumno of alumnos){
        listado += "Nombre: " + alumno[0] + " " + alumno[1] + "\n"
        listado += "Promedio: " + alumno[6].toFixed(2) + "\n\n"
    }
    alert(listado)
}

// Busca Un Alumno Por Nombre Y Apellido
function buscarAlumno(alumnos){
let datosAlumno = solicitarDatosAlumno(
        "Ingrese el nombre del alumno que desea buscar",
        "Ingrese el apellido del alumno que desea buscar"
    )
    if(datosAlumno == null){
        return
    }
    let nombreBuscado = datosAlumno[0]
    let apellidoBuscado = datosAlumno[1]

    let alumnoEncontrado = false

    for(let alumno of alumnos){
        let nombre = alumno[0].toLowerCase()
        let apellido = alumno[1].toLowerCase()

        if(alumnos.includes(alumno)){
            if(nombre == nombreBuscado && apellido == apellidoBuscado){
                let indice = alumnos.indexOf(alumno)
                alert(
                    "ALUMNO ENCONTRADO\n\n"+
                    "Nombre: "+alumno[0]+"\n"+
                    "Apellido: "+alumno[1]+"\n"+
                    "Promedio: "+alumno[6].toFixed(2)+"\n"+
                    "Posicion en el array: "+indice
                )
                alumnoEncontrado = true
                break
            }
        }
    }
    if(alumnoEncontrado == false){
        alert("No se encontro ningun alumno con ese nombre y apellido")
    }
}

/* Modifica El Apellido De Un Alumno */
function modificarApellido(alumnos){
    let datosAlumno = solicitarDatosAlumno(
        "Ingrese el nombre del alumno",
        "Ingrese el apellido actual del alumno"
    )
    if(datosAlumno == null){
        return
    }

    let nombreBuscado = datosAlumno[0]
    let apellidoBuscado = datosAlumno[1]

    let alumnoEncontrado = false

    for(let alumno of alumnos){
        let nombre = alumno[0].toLowerCase()
        let apellido = alumno[1].toLowerCase()

        if(nombre == nombreBuscado && apellido == apellidoBuscado){
            let indice = alumnos.indexOf(alumno)
            let nuevoApellido = prompt("Ingrese el nuevo apellido del alumno")

            if(nuevoApellido == null){
                alert("Se cancelo la modificacion")
                return
            }

            nuevoApellido = nuevoApellido.trim()

            if(nuevoApellido == ""){
                alert("El apellido no puede estar vacio")
                return
            }

            // Creamos Una Copia Del Array Sobre el alumo Para El Reemplazo
            let alumnoModificado = [...alumno]
            alumnoModificado[1] = nuevoApellido

            // Realizamos El Cambio De Array Original
            alumnos.splice(indice, 1, alumnoModificado)

            alert(
                "APELLIDO MODIFICADO\n\n"+
                "Alumno: "+alumnoModificado[0]+"\n"+
                "Apellido anterior: "+alumno[1]+"\n"+
                "Apellido nuevo: "+nuevoApellido
            )
            alumnoEncontrado = true
            break
        }
    }

    if(alumnoEncontrado == false){
        alert("No se encontro el alumno")
    }
}

/* Solicita Nombre Y Apellido Del Alumno */
function solicitarDatosAlumno(mensajeNombre, mensajeApellido){
    let nombre = prompt(mensajeNombre)
    let apellido = prompt(mensajeApellido)

    if(nombre == null || apellido == null){
        alert("Se cancelo la operacion")
        return null
    }
    nombre = nombre.trim().toLowerCase()
    apellido = apellido.trim().toLowerCase()
    return [nombre, apellido]
}

//==========================================================================================================//

// Programa Principal

let opcion

do{

    opcion = Number(prompt(
        "SISTEMA DE GESTION DE ALUMNOS\n\n"+
        "1 - Registrar alumno y cargar notas\n"+
        "2 - Mostrar listado de alumnos\n"+
        "3 - Buscar alumno\n"+
        "4 - Modificar apellido de alumno\n"+
        "0 - Salir"
    ))

    switch(opcion){
        case 1: {
            registrarAlumno()

            let alumnoActual = alumnos[alumnos.length - 1]
            let nombre = alumnoActual[0] + " " + alumnoActual[1]

            console.log("Se ingreso al alumno "+nombre)

            alert("Realizaremos La carga de notas de "+materia+" Para el Alumno\n\n"+nombre)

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
            console.log("Estado de carga: alumno registrado")
            break
        }
        case 2:
            mostrarAlumnos(alumnos)
            break
        case 3:
            buscarAlumno(alumnos)
            break
        case 4:
            modificarApellido(alumnos)
            break
        case 0:
            alert("Saliendo del sistema")
            break
        default:
            alert("Opcion Invalida")
    }
}while(opcion != 0)

console.log("Listado completo de alumnos:", alumnos)