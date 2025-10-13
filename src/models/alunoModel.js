const pool = require('../config/db');

const selecionaTodosAlunos = async () => {
    const sql = "SELECT * FROM alunos;";
    const [rows] = await pool.query(sql);
    return rows;
};

const selecionaIdAluno = async (id) => {
    const sql = `SELECT * FROM alunos WHERE id_aluno = ?;`;
    const [rows] = await pool.query(sql, id);
    return rows;
};

const selecionaNomeAluno = async (nome) => {
    const sql = `SELECT * FROM alunos WHERE nome LIKE ?;`;
    const [rows] = await pool.query(sql, [`%${nome}%`]);
    return rows;
};

const idMax = async () => {
    const sql = "SELECT MAX(id_aluno) AS maximo FROM alunos;";
    const [rows] = await pool.query(sql);
    return rows[0].maximo;
};

const inserirAluno = async (nome, matricula) => {
    const sql = `INSERT INTO alunos (nome, matricula) VALUES (?, ?);`;
    const values = [nome, `MA${matricula}`];
    const [rows] = await pool.query(sql, values);
    return rows;
};


module.exports = { selecionaTodosAlunos, selecionaIdAluno, selecionaNomeAluno, idMax, inserirAluno }