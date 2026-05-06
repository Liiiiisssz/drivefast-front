"use client"

import Link from "next/link"

export default function Navbar(){
    return(
        <header>
            <div className="flex justify-between items-center">
                <h1 className="text-red-500 font-bold text-3xl">DriveFast</h1>
                <div className="flex gap-5">
                    <Link
                        href="/"
                    >Home</Link>
                    <Link
                        href="/clientes"
                    >Clientes</Link>
                    <Link
                        href="/veiculos"
                    >Veículos</Link>
                    <Link
                        href="/locacoes"
                    >Locações</Link>
                </div>
            </div>
        </header>
    )
}