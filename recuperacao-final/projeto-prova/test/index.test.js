const { executar } = require("./helper")

// Um teste por questão: o total de testes aprovados é o número de acertos.
// Cada questão usa duas entradas diferentes para evitar respostas fixas.

test("Questão 01 - Crachá do evento", () => {
  expect(executar(1, ["Maria", "1A"])).toEqual(["Cracha: Maria - Turma: 1A"])
  expect(executar(1, ["Joao", "1B"])).toEqual(["Cracha: Joao - Turma: 1B"])
})

test("Questão 02 - Idade no futuro", () => {
  expect(executar(2, ["2010", "2030"])).toEqual(["Em 2030 voce tera 20 anos"])
  expect(executar(2, ["2008", "2035"])).toEqual(["Em 2035 voce tera 27 anos"])
})

test("Questão 03 - Troco da papelaria", () => {
  expect(executar(3, ["3.5", "4", "20"])).toEqual(["Troco: R$ 6"])
  expect(executar(3, ["2.25", "3", "10"])).toEqual(["Troco: R$ 3.25"])
})

test("Questão 04 - Liquidação", () => {
  expect(executar(4, ["80", "25"])).toEqual(["Preco com desconto: R$ 60"])
  expect(executar(4, ["200", "10"])).toEqual(["Preco com desconto: R$ 180"])
})

test("Questão 05 - Viagem de carro", () => {
  expect(executar(5, ["300", "12", "6"])).toEqual(["Gasto com combustivel: R$ 150"])
  expect(executar(5, ["400", "10", "5"])).toEqual(["Gasto com combustivel: R$ 200"])
})

test("Questão 06 - Sessão de cinema", () => {
  expect(executar(6, ["2", "15"])).toEqual(["O filme tem 135 minutos"])
  expect(executar(6, ["1", "48"])).toEqual(["O filme tem 108 minutos"])
})

test("Questão 07 - Moldura", () => {
  expect(executar(7, ["2", "3", "8"])).toEqual(["Moldura: 10 metros, total R$ 80"])
  expect(executar(7, ["1.5", "2", "12"])).toEqual(["Moldura: 7 metros, total R$ 84"])
})

test("Questão 08 - Cofrinho", () => {
  expect(executar(8, ["5", "8", "7"])).toEqual(["Total no cofrinho: R$ 10.75"])
  expect(executar(8, ["12", "3", "2"])).toEqual(["Total no cofrinho: R$ 14"])
})

test("Questão 09 - Campeonato interclasse", () => {
  expect(executar(9, ["4", "2", "2"])).toEqual(["O time fez 14 pontos em 8 jogos"])
  expect(executar(9, ["7", "0", "3"])).toEqual(["O time fez 21 pontos em 10 jogos"])
})

test("Questão 10 - Festa de aniversário", () => {
  expect(executar(10, ["50", "10", "40"])).toEqual(["Salgados: 500, total R$ 200"])
  expect(executar(10, ["30", "8", "50"])).toEqual(["Salgados: 240, total R$ 120"])
})
