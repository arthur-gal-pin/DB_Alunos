const alunoModel = require('../models/alunoModel');

function tratarNomeEntrada(nome) {
    if (!nome || typeof nome !== "string") return "";

    // 1. Normaliza e remove acentos
    let nomeTratado = nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // 2. Remove caracteres especiais (mantendo letras, números e espaço)
    nomeTratado = nomeTratado.replace(/[^a-zA-Z0-9\s]/g, "");

    // 3. Substitui múltiplos espaços por apenas um
    nomeTratado = nomeTratado.replace(/\s+/g, " ");

    // 4. Remove espaços extras no início e fim
    nomeTratado = nomeTratado.trim();

    return nomeTratado;
}

const buscarTodosAlunos = async (req, res) => {

    try {
        const resultado = await alunoModel.selecionaTodosAlunos();
        res.status(200).json({ message: 'Rota funcionando perfeitamente!', dados: resultado });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'ocorreu um erro no servidor', errorMessage: error.message });
    }
}

const buscarIdAluno = async (req, res) => {

    try {
        const id = Number(req.params.id);
        const idMaximo = await alunoModel.idMax();

        if (!id || isNaN(id) || id > idMaximo || !Number.isInteger(id)) {
            res.status(400).json({ message: "Forneça um ID válido." });
        }

        const resultado = await alunoModel.selecionaIdAluno(id);
        res.status(200).json({ message: `Rota funcionando perfeitamente!`, dados: resultado });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'ocorreu um erro no servidor', errorMessage: error.message });

    }
}

const buscarNomeAluno = async (req, res) => {

    try {
        let nome = req.params.nome;
        nome = tratarNomeEntrada(nome);

        if (!nome || !isNaN(nome)) {
            res.status(400).json({ message: "Forneça um nome válido." });
        }
        const resultado = await alunoModel.selecionaNomeAluno(nome);
        res.status(200).json({ message: `Rota funcionando perfeitamente!`, dados: resultado });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'ocorreu um erro no servidor', errorMessage: error.message });
    }
}


const adicionarNovoAluno = async (req, res) => {

    try {
        const { nome, matricula } = req.body;

        if (!nome || !isNaN(nome) || nome.length < 3) {
            return res.status(400).json({ message: "Forneça um Nome válido." });
        }
        const numeroMatricula = Number(matricula);


        if (!matricula || isNaN(numeroMatricula) || !Number.isInteger(numeroMatricula) || matricula.toString().length !== 3) {
            return res.status(400).json({ message: "Forneça um Número de Matrícula Válido." });
        }

        const resultado = await alunoModel.inserirAluno(nome, matricula);
        return res.status(201).json({ message: 'Registro incluído com sucesso!', dados: resultado });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'ocorreu um erro no servidor', errorMessage: error.message });
    }
}

module.exports = { buscarIdAluno, buscarTodosAlunos, buscarNomeAluno, adicionarNovoAluno }