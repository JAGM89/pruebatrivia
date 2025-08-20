import { createContext } from "react";

export const contexTrivia=createContext({
    score:0,
    cantidadPreguntas:0,
    incrementarScore: (puntos:number)=>{},
    reinicarJuego:()=>{}
})