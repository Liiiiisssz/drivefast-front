"use client"

import ClienteList from "@/components/ClienteList";
import ClienteForm from "@/components/ClienteForm";
import { useState } from "react";

export default function Clientes(){
    const [modalAberto, setModalAberto] = useState(false)

    return(
        <main className="p-10 bg-gray-100 min-h-screen overflow-y-auto rounded-lg">
            <div className="mx-auto mb-8 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-red-800">Cliente Dashboard</h1>
                <button 
                    onClick={() => setModalAberto(true)}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-5 rounded-lg shadow transition-all active:scale-95"
                >
                    Add Cliente
                </button>
            </div>

            <div className="pt-10 mx-auto">
                <ClienteList />
            </div>

            {modalAberto && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 transition-opacity">
                    <div className="relative w-full max-w-md">
                        <button 
                            onClick={() => setModalAberto(false)}
                            className="absolute -top-3 -right-3 bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full font-bold shadow-lg flex items-center justify-center z-10 transition-transform hover:scale-110"
                        >
                            X
                        </button>
                        <ClienteForm />
                    </div>
                    
                </div>
            )}
        </main>
    )
}