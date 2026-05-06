const db = require('../config/database');
const funcionarioRepository = require('../repositories/funcionarioRepository');

function obterPrefixo(idFuncao) {
  const mapa = {
    1: 'P', // Professor
    2: 'F', // Funcionário
    3: 'G', // Gestor
    4: 'S'  // Secretaria
  };

  return mapa[idFuncao] || 'F';
}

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
    numero = parseInt(ultima.replace(prefixo, '')) + 1;
  }

  return `${prefixo}${numero}`;
}