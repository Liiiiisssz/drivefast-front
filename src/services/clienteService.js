import API_URL from "./api";

export const getClientes = async () => {
    try {
        const resposta = await fetch(`${API_URL}/clientes`)

        if(!resposta.ok){
            throw new Error("Erro ao buscar clientes na API")
        }
        return await resposta.json();
    } catch(erro){
        console.error(erro)
        throw erro
    }
}

export const postCliente = async (clienteDados) => {
    try {
        const resposta = await fetch(`${API_URL}/clientes`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(clienteDados),
        })
        if(!resposta.ok){
            throw new Error("Erro ao cadastrar cliente na API")
        }
        return await resposta.json()
    } catch(erro) {
        console.error("Erro ao criar cliente: ", erro)
        throw erro
    }
}