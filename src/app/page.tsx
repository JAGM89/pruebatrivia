'use client'
import Image from "next/image";
import ComponentePregunta from "./Componentes/ComponentePregunta";
import { useContextTrivia } from "./Provider/ProviderTrivia";

export default function Home() {

  const {score}=useContextTrivia()
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1>Aplicacion de trivia</h1>
        <h2>Puntaje Actual {score}</h2>
        <ComponentePregunta></ComponentePregunta>
      </main>
      
    </div>
  );
}
