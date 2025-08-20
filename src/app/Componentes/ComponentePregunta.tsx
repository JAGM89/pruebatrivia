'use client'
import React, { useState } from "react"
import { Pregunta } from "../Modelos/Pregunta"
import { useContextTrivia } from "../Provider/ProviderTrivia"
import { useRouter } from "next/navigation"
export default function ComponentePregunta(){

    const [seleccionado,setSeleccionado]=useState<null | boolean>(null)
    const [indicePregunta, setIndicePregunta]=useState(0)
    const [respuestaUsuario,setRespuestaUsuario]=useState('')
    const {incrementarScore,reinicarJuego}=useContextTrivia()
    const route =useRouter()

    const [preguntas,setPreguntas]=useState<Pregunta[]>([
        {idPregunta: 1, descripcionPregunta: "El cielo es azul", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: true, puntajePregunta: 1 },
        {idPregunta: 2, descripcionPregunta: "2+2 es 5", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: false, puntajePregunta: 1 },
        {idPregunta: 3, descripcionPregunta: "La tierra es plana", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: false, puntajePregunta: 1 },
        {idPregunta: 4, descripcionPregunta: "El agua hieve a 100°C", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: true, puntajePregunta: 1 },
        {idPregunta: 5, descripcionPregunta: "JavaScript es un lenguaje de programacion", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: true, puntajePregunta: 1 },

    ])

    function opcionSeleccionada(value:boolean){
        setSeleccionado(value);

        if (value===preguntas[indicePregunta].respuestaCorrecta) {
            
            setRespuestaUsuario("Respuesta Correcta")
            incrementarScore(preguntas[indicePregunta].puntajePregunta);
            
        }else{
            setRespuestaUsuario("Respuesta Incorrecta")
        }
    }

    function siguientePregunta(){
        if (indicePregunta<preguntas.length-1) {
            setIndicePregunta(indicePregunta+1);
            setRespuestaUsuario('')
            setSeleccionado(null)

        }else{
            route.push('/resultado')
        }

    }

    if (preguntas.length==0) return <p>Preguntas Cargando...</p>

    return(
        <div className="container">
            <div className="card">
                <div className="card-body">
                    <p>{preguntas[indicePregunta].descripcionPregunta}</p>
                    <button className="btn btn-success" onClick={()=>opcionSeleccionada(true)}>Verdadero</button>
                    <button className="btn btn-danger" onClick={()=>opcionSeleccionada(false)}>Falso</button>

                    {respuestaUsuario && <p>{respuestaUsuario}</p>}

                </div>
                <div className="card-footer">
                    <button className="btn btn-primary" onClick={siguientePregunta}>Siguiente Pregunta</button>

                </div>

            </div>
        </div>
    )
}