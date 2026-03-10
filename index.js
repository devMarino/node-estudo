
const express = require('express')

const app = express();

// get = buscar
app.get("/guerreiros", (req,res) => {
    res.json({"mensagem":"todos os alunos do senai são guerreiros"})
})

// put = atualizar
app.put("/guerreiro/:id", (req,res) => {
    const id = req.params.id
    res.json({
        "mensagem": "atualizar o guerreiro"
    })
})
// post = criar 
app.post('/guerreiros' , (req,res) => {
    res.json({
        "mensagem": "Todos os alunos do senai foram comer pizza"
    })
})

// delete = deletar
app.delete("/guerreiro/:id", (req, res) => {
    const id = req.params.id
    res.json({
        "mensagem": `delete o guerreiro ${id}`
    })
})
// criando server
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})