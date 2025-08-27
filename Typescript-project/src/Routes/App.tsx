import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cadastro from "../components/Cadastro";
import Teste from "../components/Teste"



export function App(){
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/cadastro" element={<Cadastro />} />
                <Route path="/teste" element={<Teste />} />
            </Routes>
        </BrowserRouter>
    )
}