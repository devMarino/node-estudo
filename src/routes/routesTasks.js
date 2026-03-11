const express = require("express")
const router = express.Router()
const {getAllTasks, createTasks} = require("../controller/controllerTasks")

router.get("/tarefas", getAllTasks)
router.post("/tarefas", createTasks)

module.exports = router;