const alunoModel = require('../models/alunoModel')
const buscarTodosAlunos = async (req, res) => {

    try {
        const resultado = await alunoModel.selecionaTodosAlunos();
        res.status(200).json({ message: 'Rota funcionando perfeitamente!', dados: resultado })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'ocorreu um erro no servidor', errorMessage: error.message });
    }
}

const buscarIdAluno = async (req, res) => {

    try {
        const id = req.params.id;
        const idMaximo = await alunoModel.idMax();

        if(!id || isNaN(id) || id > idMaximo){
            res.status(400).json({message: "Forneça um ID válido."});
        }

        const resultado = await alunoModel.selecionaIdAluno(id);
        res.status(200).json({ message: `Rota funcionando perfeitamente!`, dados: resultado })
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'ocorreu um erro no servidor', errorMessage: error.message });

    }
}

const buscarNomeAluno = async (req, res) => {

    try {
        const nome = req.params.nome;

        if(!nome || !isNaN(nome)){
            res.status(400).json({message: "Forneça um ID válido."});
        }
        const resultado = await alunoModel.selecionaNomeAluno(nome);
        res.status(200).json({ message: `Rota funcionando perfeitamente!`, dados: resultado })
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'ocorreu um erro no servidor', errorMessage: error.message });
    }
}


module.exports = { buscarIdAluno, buscarTodosAlunos, buscarNomeAluno }