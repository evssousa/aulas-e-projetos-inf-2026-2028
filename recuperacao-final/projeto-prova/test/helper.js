const fs = require("fs")
const path = require("path")

const arquivo = path.join(__dirname, "..", "index.js")

// Executa somente o trecho de uma questão, para que o erro em uma não afete as outras
function executar(questao, respostas = []) {
  const numero = String(questao).padStart(2, "0")
  const trecho = fs
    .readFileSync(arquivo, "utf8")
    .match(
      new RegExp(
        `// ===== INICIO QUESTAO ${numero} =====([\\s\\S]*?)// ===== FIM QUESTAO ${numero} =====`
      )
    )

  if (!trecho) {
    throw new Error(`Marcadores da questão ${numero} não encontrados no index.js`)
  }

  const fila = [...respostas]
  const prompt = () => {
    if (fila.length === 0) {
      throw new Error("O programa fez mais perguntas do que o esperado")
    }

    return fila.shift()
  }

  const saidas = []
  const consoleFalso = { log: (...args) => saidas.push(args.join(" ")) }

  // Atende o aluno que repetir a linha do require("prompt-sync") dentro da questão
  const requireFalso = () => () => prompt

  new Function("prompt", "console", "require", trecho[1])(prompt, consoleFalso, requireFalso)

  if (fila.length > 0) {
    throw new Error(
      `O programa usou prompt() ${respostas.length - fila.length} vez(es), mas deveria usar ${respostas.length} (questão em branco ou com valor fixo)`
    )
  }

  return saidas
}

module.exports = { executar }
