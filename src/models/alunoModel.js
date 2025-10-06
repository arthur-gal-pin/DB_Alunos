const pool = require('../config/db');

const selecionaTodosAlunos = async () => {
    const sql = "SELECT * FROM alunos;";
    const [rows] = await pool.query(sql);
    return rows;
}

const selecionaIdAluno = async (id) => {
    const sql = `SELECT * FROM alunos WHERE id_aluno = ?;`;
    const [rows] = await pool.query(sql, id);
    return rows;
}

const selecionaNomeAluno = async (nome) => {
    const sql = `SELECT * FROM alunos WHERE nome = ?;`;
    const [rows] = await pool.query(sql, nome);
    return rows;
}

module.exports = { selecionaTodosAlunos, selecionaIdAluno, selecionaNomeAluno }