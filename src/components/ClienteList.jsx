"use client"

import { getClientes } from "@/services/clienteService";
import { useEffect, useState } from "react";

export default function ClienteList() {
    const [clientes, setClientes] = useState([])

    useEffect(() => {
        getClientes()
            .then(dados => setClientes(dados))
            .catch(erro => alert("Erro ao carregar lista"))
    }, [])

    return (
        <div className="flex flex-wrap gap-6  items-start content-start">
            {clientes.map(cliente => (
                <div 
                    key={cliente.id} 
                    className="bg-white border border-gray-200 rounded-xl shadow-sm hover:-translate-y-1 transition-all duration-300 w-full sm:w-80 overflow-hidden flex flex-col"
                >
                    <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex justify-between items-center">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                            Ficha do Cliente
                        </span>
                        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
                            ID: {cliente.id}
                        </span>
                    </div>
                    
                    <div className="p-5 flex-1">
                        <ul className="flex flex-col gap-3">
                            <li className="flex items-center">
                                <span className="w-20 text-sm font-semibold text-gray-400">Nome:</span>  
                                <span className="text-gray-800 font-medium truncate" title={cliente.nome}>
                                    {cliente.nome}
                                </span>
                            </li>
                            
                            <li className="flex items-center">
                                <span className="w-20 text-sm font-semibold text-gray-400">CNH:</span>  
                                <span className="text-gray-800 truncate" title={cliente.cnh}>
                                    {cliente.cnh}
                                </span> 
                            </li>
                            
                            <li className="flex items-center">
                                <span className="w-20 text-sm font-semibold text-gray-400">E-mail:</span>  
                                <span className="text-gray-600 text-sm truncate" title={cliente.email}>
                                    {cliente.email}
                                </span> 
                            </li>
                        </ul>
                    </div>
                </div>
            ))}
        </div>
    )
}