const fs = require("fs");

const nomesEmpresas = [
  "Global", "Tech", "Prime", "Eco", "Smart", "Max", "Nova", "Alpha", "Delta", "Next",
  "Vision", "Core", "Net", "Green", "Blue", "Safe", "Bright", "Fast", "Ultra", "Flex",
  "Power", "Cloud", "Data", "Inova", "Plus", "One", "Mega", "Neo", "Pro", "Fusion",
  "Digital", "Secure", "Smart", "Eco", "Bright", "Global", "Next", "Max", "Core", "Prime",
  "Nova", "Alpha", "Delta", "Vision", "Net", "Green", "Blue", "Safe", "Fast", "Ultra",
  "Flex", "Power", "Cloud", "Data", "Inova", "Plus", "One", "Mega", "Neo", "Pro",
  "Fusion", "Digital", "Secure", "Bright", "Next", "Max", "Core", "Prime", "Nova", "Alpha",
  "Delta", "Vision", "Net", "Green", "Blue", "Safe", "Fast", "Ultra", "Flex", "Power",
  "Cloud", "Data", "Inova", "Plus", "One", "Mega", "Neo", "Pro", "Fusion", "Digital"
];

const sobrenomesEmpresas = [
  "Solutions", "Group", "Systems", "Industries", "Logistics", "Enterprises", "Partners", "Holdings", "Corporation", "Consulting",
  "Services", "Networks", "Technologies", "Labs", "Dynamics", "Resources", "Ventures", "Global", "Experts", "Analytics",
  "Strategies", "Concepts", "Studio", "Works", "Brands", "Motors", "Foods", "Energy", "Retail", "Digital",
  "Finance", "Capital", "Investments", "Media", "Design", "Security", "Mobility", "Automation", "Biotech", "Telecom",
  "Solutions", "Group", "Systems", "Industries", "Logistics", "Enterprises", "Partners", "Holdings", "Corporation", "Consulting",
  "Services", "Networks", "Technologies", "Labs", "Dynamics", "Resources", "Ventures", "Global", "Experts", "Analytics",
  "Strategies", "Concepts", "Studio", "Works", "Brands", "Motors", "Foods", "Energy", "Retail", "Digital",
  "Finance", "Capital", "Investments", "Media", "Design", "Security", "Mobility", "Automation", "Biotech", "Telecom",
  "Solutions", "Group", "Systems", "Industries", "Logistics", "Enterprises", "Partners", "Holdings", "Corporation", "Consulting"
];

const endereco = ["Florianópolis", "Pinhalzinho", "Chapecó", "Blumenau", "Joinville", "Curitiba", "Lages", "Itajaí", "Criciúma", "Palhoça",
  "Balneário Camboriú", "São José", "Tubarão", "Jaraguá do Sul", "Brusque", "Caçador", "Concórdia", "Canoinhas", "Mafra", "Rio do Sul",
  "Indaial", "Camboriú", "Gaspar", "Xanxerê", "Videira", "São Bento do Sul", "Itapema", "Imbituba", "Araranguá", "Laguna",
  "Navegantes", "São Miguel do Oeste", "Içara", "Pomerode", "Tijucas", "Porto União", "Fraiburgo", "São Francisco do Sul", "Urubici", "Itapoá",
  "Guaramirim", "Santo Amaro da Imperatriz", "Araquari", "Campo Alegre", "Corupá", "Nova Trento", "Papanduva", "Monte Carlo", "Treze Tílias", "Bom Retiro",
  "Major Gercino", "São Joaquim", "Abelardo Luz", "Ipuaçu", "Ipumirim", "Irani", "Luzerna", "Zortéa", "Celso Ramos", "Erval Velho",
  "Campos Novos", "Capinzal", "Ouro", "Catanduvas", "Vargem Bonita", "Presidente Castello Branco", "Xaxim", "Faxinal dos Guedes", "Maravilha", "Modelo",
  "Saudades", "Palmitos", "Descanso", "Belmonte", "Tunápolis", "Iporã do Oeste", "Mondaí", "Riqueza", "Itapiranga", "São João do Oeste",
  "Barra Bonita", "Guaraciaba", "Anchieta", "Romelândia", "Paraíso", "São José do Cedro", "Princesa", "Dionísio Cerqueira", "Santa Helena", "Campo Erê",
  "São Bernardino", "Saltinho", "Bom Jesus do Oeste", "Jupiá", "São Lourenço do Oeste", "Galvão", "Coronel Freitas", "Caxambu do Sul", "Águas Frias", "Nova Erechim",
  "Nova Itaberaba", "Planalto Alegre", "Quilombo", "Formosa do Sul", "Irati", "Ipira", "Peritiba", "Alto Bela Vista", "Arvoredo", "Lacerdópolis",
  "Calmon", "Matos Costa", "Lebon Régis", "Santa Cecília", "Ponte Alta", "Otacílio Costa", "Correia Pinto", "Ponte Serrada", "Passos Maia", "Vargeão",
  "São Domingos", "Jaborá", "Brunópolis", "Ibiam", "Iomerê", "Macieira", "Rio das Antas", "Tangará", "Ibicaré", "Treze de Maio",
  "São Martinho", "Gravatal", "Braço do Norte", "São Ludgero", "Orleans", "Urussanga", "Morro da Fumaça", "Nova Veneza", "Forquilhinha", "Siderópolis",
  "Lauro Müller", "Bom Jardim da Serra", "Jacinto Machado", "Praia Grande", "São José dos Ausentes", "Timbé do Sul", "Turvo", "Meleiro", "Ermo", "Maracajá",
  "Passo de Torres", "Sombrio", "Balneário Gaivota", "Santa Rosa do Sul", "São João do Sul", "Armazém", "Rio Fortuna", "Grão Pará", "Santa Rosa de Lima", "São Bonifácio",
  "Anitápolis", "Rancho Queimado", "Leoberto Leal", "Angelina", "Antônio Carlos", "Biguaçu", "Governador Celso Ramos", "Canelinha", "São João Batista", "Major Vieira",
  "Três Barras", "Bela Vista do Toldo", "Itaiópolis", "Papanduva", "Monte Castelo", "Santa Terezinha", "Vitor Meireles", "José Boiteux", "Doutor Pedrinho", "Rio Negrinho",
  "Campo Belo do Sul", "Anita Garibaldi", "Cerro Negro", "Bocaina do Sul", "Urupema", "Painel", "Bom Jesus", "Rio Rufino", "Ponte Alta do Norte", "São Cristóvão do Sul"
];

function pegarItensAleatorios(array) {
  return Math.floor(Math.random() * array.length);
}

function gerarContato() {
  let contato = '499';
  for (let i = 0; i < 8; i++) {
    contato += Math.floor(Math.random() * 10);
  }
  return contato.replace(/(\d{2})(\d{1})(\d{4})(\d{4})/, '($1) $2 $3-$4');  
}

function gerarCNPJ() {
  let cnpj = '';
  for (let i = 0; i < 10; i++) {
    cnpj += Math.floor(Math.random() * 10);
  }
  return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3/0001-$4');
}

let linhas = "";

for (let i = 0; i < 1000; i++) {
  linhas += `INSERT INTO t_fornecedores (id, razao_social, contato, documento, endereco) VALUES ('${i}', '${nomesEmpresas[pegarItensAleatorios(nomesEmpresas)]} ${sobrenomesEmpresas[pegarItensAleatorios(sobrenomesEmpresas)]}', '${gerarContato()}', '${gerarCNPJ()}', '${endereco[pegarItensAleatorios(endereco)]}')\n`;
}

fs.writeFileSync("gerarCategorias.txt", linhas);
console.log(linhas);