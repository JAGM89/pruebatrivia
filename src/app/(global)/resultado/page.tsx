'use client'
import ComponentePregunta from "@/app/Componentes/ComponentePregunta"
import { contexTrivia } from "@/app/Context/TriviaContext"
import { useContextTrivia } from "@/app/Provider/ProviderTrivia"
import React from "react"

export default function page(){
    const {score,reinicarJuego}=useContextTrivia()
    return(
        <div className="container">
            <div className="alert alert-primary">
                puntaje obtenido en el juego {score}
            </div>
            <button className="btn btn-warning" onClick={reinicarJuego}>Reiniciar juego</button>

        </div>
    )
}