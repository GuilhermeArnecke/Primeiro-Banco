const fs = require ("fs");

const nomes = [
  "Jarvas", "Pedro", "Michelly", "Ana", "Lucas", "Beatriz", "João", "Mariana", "Carlos", "Fernanda",
  "Rafael", "Camila", "Gustavo", "Juliana", "Bruno", "Larissa", "Felipe", "Patrícia", "André", "Aline",
  "Daniel", "Isabela", "Rodrigo", "Tatiane", "Eduardo", "Vanessa", "Diego", "Renata", "Thiago", "Letícia",
  "Marcelo", "Natália", "Leandro", "Bianca", "Vinícius", "Sabrina", "Murilo", "Carolina", "Igor", "Simone",
  "Leonardo", "Elaine", "Matheus", "Priscila", "Alex", "Jéssica", "Fábio", "Cristiane", "Henrique", "Tainá",
  "Samuel", "Bruna", "Caio", "Roberta", "Vitor", "Nicole", "Renan", "Tatiana", "Jonathan", "Michele",
  "Antônio", "Débora", "Ricardo", "Lívia", "Fernando", "Rafaela", "José", "Luana", "Hugo", "Estefani",
  "Jorge", "Milena", "Alan", "Lorena", "Nathan", "Gisele", "William", "Andressa", "César", "Talita",
  "Cristiano", "Emanuelle", "Alexandre", "Viviane", "Luciano", "Paula", "Ruan", "Sandra", "Maurício", "Júlia",
  "Elias", "Mônica", "Otávio", "Clarissa", "Sérgio", "Daniela", "Paulo", "Eloá", "Davi", "Nathalia"
]

const sobrenomes = [
  "Silva", "Santos", "Oliveira", "Souza", "Pereira", "Costa", "Rodrigues", "Almeida", "Nascimento", "Lima",
  "Araújo", "Fernandes", "Carvalho", "Gomes", "Martins", "Rocha", "Ribeiro", "Barbosa", "Dias", "Teixeira",
  "Moreira", "Correia", "Melo", "Castro", "Freitas", "Cardoso", "Pinto", "Monteiro", "Andrade", "Ramos",
  "Vieira", "Cavalcante", "Machado", "Leite", "Batista", "Assis", "Neves", "Fonseca", "Coelho", "Campos",
  "Borges", "Peixoto", "Farias", "Bezerra", "Moura", "Cunha", "Sales", "Azevedo", "Tavares", "Morais",
  "Barros", "Amaral", "Antunes", "Rezende", "Ferreira", "Queiroz", "Aguiar", "Brandão", "Pinheiro", "Vasconcelos",
  "Severino", "Lacerda", "Siqueira", "Mendes", "Brito", "Xavier", "Cordeiro", "Duarte", "Guimarães", "Figueiredo",
  "Simões", "Menezes", "Alves", "Nogueira", "Pacheco", "Valente", "Soares", "Cavalcanti", "Bittencourt", "Teles",
  "Camargo", "Rezende", "Sampaio", "Meireles", "Lourenço", "Barreto", "Gonçalves", "Macedo", "Braga", "Serpa",
  "Torres", "Matos", "Prado", "Henriques", "Lopes", "Franco", "Viana", "Saraiva", "Rangel", "Cabral",
  "Furtado", "Alencar", "Macedo", "Bandeira", "Castilho", "Cavalheiro", "Diniz", "Esteves", "Garcia", "Goulart",
  "Leal", "Lacerda", "Magalhães", "Maranhão", "Marques", "Mascarenhas", "Medeiros", "Miranda", "Monteiro", "Muniz",
  "Neiva", "Noronha", "Novaes", "Paredes", "Pedrosa", "Peres", "Portela", "Porto", "Quintana", "Ramalho",
  "Reis", "Rezende", "Romero", "Saldanha", "Sampaio", "Santana", "Sarmento", "Schmidt", "Serra", "Sousa",
  "Teles", "Trindade", "Valadares", "Vargas", "Veloso", "Vidal", "Vieira", "Zanetti", "Zanini", "Zanotto",
  "Zeni", "Zilli", "Zorzan", "Zucolotto", "Zuin", "Zuliani", "Zamboni", "Zanardi", "Zandoná", "Zanella",
  "Zanetti", "Zaniboni", "Zanini", "Zanotto", "Zeni", "Zilli", "Zorzan", "Zucolotto", "Zuin", "Zuliani",
  "Abreu", "Abranches", "Accioli", "Achcar", "Acioli", "Adorno", "Affonso", "Agostinho", "Aidar", "Aita",
  "Albuquerque", "Alcântara", "Alencastro", "Alvarenga", "Alvim", "Amado", "Amorim", "Anastácio", "Andion", "Angelo",
  "Anjos", "Anunciação", "Aparecido", "Aquino", "Aragão", "Arantes", "Arantes", "Arcanjo", "Arcoverde", "Areias",
  "Argolo", "Arlindo", "Arruda", "Arueira", "Assunção", "Atayde", "Aureliano", "Avellar", "Ayres", "Azambuja",
  "Bacelar", "Bahia", "Bairros", "Balbino", "Baldo", "Balthazar", "Bandeira", "Barcellos", "Barros", "Barroso",
  "Bastos", "Bastos", "Batista", "Bauer", "Bazan", "Bechara", "Belchior", "Belém", "Belisário", "Beltrão",
  "Benício", "Benjamim", "Bentes", "Beraldo", "Bernardes", "Bertolucci", "Bessa", "Betim", "Bevilacqua", "Bicalho",
  "Bittar", "Bittencourt", "Boaventura", "Bocaiúva", "Bohrer", "Bonfim", "Bonifácio", "Borba", "Borges", "Botelho",
  "Braga", "Brandão", "Brasil", "Braun", "Braz", "Breda", "Brito", "Brum", "Brunelli", "Bruno",
  "Bueno", "Bulgarelli", "Búrigo", "Caetano", "Caires", "da Silva Pinto", "Calazans", "Caldeira", "Calheiros", "Camargo",
  "Camelo", "Camilo", "Campelo", "Campos", "Canedo", "Caniato", "Cano", "Cantú", "Capistrano", "Caputo",
  "Carneiro", "Carvalho", "Casado", "Casagrande", "Cascudo", "Castanho", "Castilho", "Castro", "Cavalcante", "Cavalcanti",
  "Caxambu", "Cazé", "César", "Chagas", "Chaves", "Chequer", "Chedid", "Chermont", "Chiarelli", "Chiquito",
  "Cipriano", "Clemente", "Coelho", "Colares", "Colombo", "Conceição", "Conrado", "Conti", "Cordeiro", "Coriolano",
  "Corrêa", "Cortez", "Costa", "Coutinho", "Couto", "Crispim", "Cristaldo", "Cristiano", "Cunha", "Curado"
]

function pegarItensAleatorios(array) {
  return Math.floor(Math.random() * array.length);
}

function gerarCPF() {
  let cpf = '';
  for (let i = 0; i < 11; i++) {
    cpf += Math.floor(Math.random() * 10);
  }
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

let linhas = "";

for (let i = 0; i <= 1000000; i++) {
  linhas += `INSERT INTO t_clientes (id, documento, nome) VALUES (${i}, '${gerarCPF()}', '${nomes[pegarItensAleatorios(nomes)]} ${sobrenomes[pegarItensAleatorios(sobrenomes)]}');\n`;
}

fs.writeFileSync("gerarClientes.txt", linhas);
console.log(linhas);