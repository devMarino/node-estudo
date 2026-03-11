let tarefas = [
    {
        id: 1,
        titulo: "Tarefa 1",
        descricao: "Descrição da tarefa 1",
        concluida: false
    },
    {
        id: 2,
        titulo: "Tarefa 2",
        descricao: "Descrição da tarefa 2",
        concluida: false
    },
    {
        id: 3,
        titulo: "Tarefa 3",
        descricao: "Descrição da tarefa 3",
        concluida: false
    },
    {
        id: 4,
        titulo: "Tarefa 4",
        descricao: "Descrição da tarefa 4",
        concluida: false
    },
    {
        id: 5,
        titulo: "Tarefa 5",
        descricao: "Descrição da tarefa 5",
        concluida: false
    }
]

const getAllTasks = (req,res) => {
    res.status(200).json(tarefas)
}

const createTasks = (req,res) => {
    req.body.id = tarefas.length + 1
    tarefas.push(req.body)
    res.status(201).json(req.body)
}

module.exports = {
    getAllTasks,
    createTasks
}