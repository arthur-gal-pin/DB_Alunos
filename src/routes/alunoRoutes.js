const express = require('express');
const app = express();
const router = express.Router();
const alunoController = require('../controllers/alunoController');
router.get('/alunos', alunoController.buscarTodosAlunos);
router.get("/alunos/id/:id", alunoController.buscarIdAluno);
router.get("/alunos/nome/:nome", alunoController.buscarNomeAluno);
router.post("/alunos/adicionar/", alunoController.adicionarNovoAluno);
router.put("/alunos/atualizar/:id", alunoController.atualizarAluno);
router.delete("/alunos/deletar/:id", alunoController.deletarAluno);
module.exports = router 
