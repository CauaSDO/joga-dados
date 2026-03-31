"use client";
import { useState } from "react";
import Dado from "./Dado";

    export default function JogoDados() {
        const [d1, setD1] = useState(1);
        const [d2, setD2] = useState(1);
        const [rodada, setRodada] = useState(1);
        const [pontos1, setPontos1] = useState(0);
        const [pontos2, setPontos2] = useState(0);

        function jogar() {
            if (rodada > 5) return;

            const v1 = Math.floor(Math.random() * 6) + 1;
            const v2 = Math.floor(Math.random() * 6) + 1;

            setD1(v1);
            setD2(v2);

            if (v1 > v2) {
                setPontos1(pontos1 + 1);
            } else if (v2 > v1) {
                setPontos2(pontos2 + 1);
            }

            setRodada(rodada + 1);
        }
        return (
            <div>
                <h2>Rodada {rodada}</h2>

                <div style={{ display: "flex", gap: "40px", alignItems: "center" }}>
     
                {/* Jogador 1 */}
                <div>
                    <Dado valor={d1} />
                    <p>
                        {d1 > d2 ? "Ganhou" : d1 < d2 ? "Perdeu" : "Empate"}
                    </p>
                </div>  

                <div>|</div>
     
                {/* Jogador 2 */}
                <div>
                    <Dado valor={d2} />
                    <p>
                        {d2 > d1 ? "Ganhou" : d2 < d1 ? "Perdeu" : "Empate"}
                    </p>
                </div>

            </div>
            <br />

            <button onClick={jogar} disabled={rodada > 5}>
                Jogar Dado
            </button>
   
            {rodada > 5 && (
                <h3>
                    Resultado final:{" "}
                    {pontos1 > pontos2
                        ? "Jogador 1 venceu"
                        : pontos2 > pontos1
                        ? "Jogador 2 venceu"
                        : "Empate"}
                </h3>
            )}
        </div>
         );
    }
