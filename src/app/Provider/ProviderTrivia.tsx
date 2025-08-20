'use client'
import React, { useContext, useState } from "react"
import { Plantilla } from "../Modelos/Plantilla"
import { contexTrivia } from "../Context/TriviaContext";
import { useRouter } from "next/navigation";

export default function ProviderTrivia({children}:Plantilla){
    
    const[score,setScore]=useState(0);
    const[cantidadPreguntas,setCantidadPreguntas]=useState(0);
    const route=useRouter();

    function incrementarScore(punto:number){
        setScore(score+punto);
        setCantidadPreguntas(cantidadPreguntas+1)
    }
    
    function reinicarJuego(){
        setScore(0)
        setCantidadPreguntas(0)
        route.push('/')

    }

    return(
        <contexTrivia.Provider value={{
            score,
            cantidadPreguntas,
            incrementarScore,
            reinicarJuego
        }}>
            {children}
        </contexTrivia.Provider>
    )
}
export function useContextTrivia(){
    return useContext(contexTrivia)
}