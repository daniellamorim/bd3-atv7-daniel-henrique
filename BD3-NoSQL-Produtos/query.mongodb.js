// Criação da constante que representa o nome do banco de dados
const database = "BD3-NoSQL-Produtos";

// Criação da constante que representa o nome da coleção de arquivos
const collection = "bd3-nosql-atv7";

// Defina o banco de dados que será utilizado, caso não exista, será criado
use(database);

// Buscando todos os dados inseridos
// db['bd3-nosql-atv7'].find();

// Utilizando LT retorne os itens com valor menor que 450
db['bd3-nosql-atv7'].find(
   { "valor": { $lt: 450 } }
).pretty();

// Utilizando LT retorne os itens com valor maior que 700
db['bd3-nosql-atv7'].find(
   { "valor": { $lt: 700 } }
).pretty();

// Utilizando GTE e LTA retorne os itens com valor maior ou igual a 500 e menor que 950
db['bd3-nosql-atv7'].find(
   {
     "valor": {
       $gte: 500,
       $lte: 950
     }
   }
);