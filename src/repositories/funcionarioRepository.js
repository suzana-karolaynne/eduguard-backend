const db = require('../config/database');

async function create(funcionario) {
  const result = await db.query(
    `INSERT INTO Funcionario 
    (MatriculaFuncionario, Nome, CPF, DataNascimento, DataAdmissao, IdFuncao, Ativo, Email, Senha, IdInstituicao)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    RETURNING *`,
    [
      funcionario.matricula,
      funcionario.nome,
      funcionario.cpf,
      funcionario.dataNascimento,
      funcionario.dataAdmissao,
      funcionario.idFuncao,
      funcionario.ativo,
      funcionario.email,
      funcionario.senha,
      funcionario.idInstituicao
    ]
  );

  return result.rows[0];
}

module.exports = {
  create
};