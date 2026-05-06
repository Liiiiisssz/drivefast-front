"use client"

import { useState } from "react"
import { postCliente } from "@/services/clienteService"

export default function ClienteForm(){
    const [cliente, setCliente] = useState({
        nome: "",
        cnh: "",
        email: ""
    })

    const [carregando, setCarregando] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setCliente({ ...cliente, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setCarregando(true)

        try{
            await postCliente(cliente)
            alert("Cliente cadastrado com sucesso")

            setCliente({ nome: "", cnh: "", email: "" })

            window.location.reload()
        } catch(erro){
            alert("Erro ao salvar cliente")
        } finally {
            setCarregando(false)
        }
    }
    
    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Cadastrar Novo Cliente
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Nome Completo</label>
                    <input 
                        required
                        type="text"
                        name="nome"
                        value={cliente.nome}
                        onChange={handleChange}
                        placeholder="João da Silva"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
                <div>
                    <label className="">CNH</label>
                    <input 
                        required
                        type="number" 
                        name="cnh"
                        value={cliente.cnh}
                        onChange={handleChange}
                        placeholder="123456789"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
                <div>
                    <label className="">E-mail</label>
                    <input
                        required 
                        type="email"
                        name="email" 
                        value={cliente.email}
                        onChange={handleChange}
                        placeholder="joao@email.com"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                </div>

                <button
                    type="submit"
                    disabled={carregando}
                    className={`mt-10 py-3 rounded-lg font-bold text-white transition-all 
                        ${carregando ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-blue-700 active:scale-95 shadow-md'}`}
                >
                    {carregando ? "Salvando..." : "Salvar Cliente"}
                </button>
            </form>
        </div>
    )
}