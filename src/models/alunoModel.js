const pool = require('../config/db');

const selecionaTodosAlunos = async () => {
    const sql = "SELECT * FROM alunos;";
    const [rows] = await pool.query(sql);
    return rows;
};

const selecionaIdAluno = async (abobora) => {
    const sql = `SELECT * FROM alunos WHERE id_aluno = ?;`;
    const [rows] = await pool.query(sql, abobora);
    return rows;
};

const selecionaNomeAluno = async (nome) => {
    const sql = `SELECT * FROM alunos WHERE nome = ?;`;
    const [rows] = await pool.query(sql, nome);
    return rows;
};

const idMax = async () => {
    const sql = "SELECT MAX(id_aluno) AS maximo FROM alunos;";
    const [rows] = await pool.query(sql);
    return rows[0].maximo;
};

module.exports = { selecionaTodosAlunos, selecionaIdAluno, selecionaNomeAluno, idMax}