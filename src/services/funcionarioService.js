const db = require('../config/database');
const funcionarioRepository = require('../repositories/funcionarioRepository');

// define prefixo
function obterPrefixo(idFuncao) {
  const mapa = {
    1: 'P',
    2: 'F',
    3: 'G',
    4: 'S'
  };

  return mapa[idFuncao] || 'F';
}

// gera matrícula
async function gerarMatricula(idFuncao) {
  const prefixo = obterPrefixo(idFuncao);

  const result = await db.query(
    `SELECT MatriculaFuncionario 
     FROM Funcionario 
     WHERE MatriculaFuncionario LIKE $1 
     ORDER BY MatriculaFuncionario DESC 
     LIMIT 1`,
    [`${prefixo}%`]
  );

  let numero = 1;

  if (result.rows.length > 0) {
    const ultima = result.rows[0].matriculafuncionario;
    const numeroExtraido = parseInt(ultima.replace(prefixo, ''));

    if (!isNaN(numeroExtraido)) {
      numero = numeroExtraido + 1;
    }
  }

  return `${prefixo}${numero}`;
}

//  FUNÇÃO QUE ESTAVA FALTANDO OU ERRADA
async function criarFuncionario(dados) {
  const matricula = await gerarMatricula(dados.idFuncao);

  const funcionario = {
    ...dados,
    matricula,
    ativo: true
  };

  return await funcionarioRepository.create(funcionario);
}

//  EXPORT CORRETO
module.exports = {
  criarFuncionario
};