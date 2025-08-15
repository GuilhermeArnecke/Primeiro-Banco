const fs = require("fs");

const categorias = [
"Carnes", "Doces", "Hortifruti", "Massas", "Bebidas", "Laticinios", "Limpeza",
"Higiente Pessoal", "Padaria", "Brinquedos", "Vestimenta", "Eletronicos",
"Temperos", "Academia", "isentos de lactose", "Papelaria", "Bebidas Alcoólicas", "Cereais", "Congelados", "Plantas"
];

let linhas = "";
for (let i = 0; i < categorias.length; i++) {
linhas += `INSERT INTO t_categorias (id, descricao) VALUES (${i}, '${categorias[i]}');\n`;
}

fs.writeFileSync("gerarCategorias.txt", linhas);
console.log(linhas);