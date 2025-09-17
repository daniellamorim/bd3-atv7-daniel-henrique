// Criação da constante que representa o nome do banco de dados
const database = "BD3-NoSQL-Produtos";

// Criação da constante que representa o nome da coleção de arquivos
const collection = "bd3-nosql-atv7";

// Defina o banco de dados que será utilizado, caso não exista, será criado
use(database);

// Exemplo de inserção de dados com insertMany
db['bd3-nosql-atv7'].insertMany(
    [
        {
            "cod_produto": 1,
            "nome_produto": "Maçaneta",
            "desc_produto": "Puxador de porta",
            "valor": 175
        },
        {
            "cod_produto": 2,
            "nome_produto": "Coxinha Crua",
            "desc_produto": "Alimento salgado",
            "valor": 645
        },
        {
            "cod_produto": 3,
            "nome_produto": "Rosca",
            "desc_produto": "Bolo doce, pão",
            "valor": 527
        },
        {
            "cod_produto": 4,
            "nome_produto": "Piano de Calda",
            "desc_produto": "Instrumento musical",
            "valor": 887
        },
        {
            "cod_produto": 5,
            "nome_produto": "Alcaparras",
            "desc_produto": "Botão de flor",
            "valor": 808
        },
        {
            "cod_produto": 6,
            "nome_produto": "Anchovas",
            "desc_produto": "Peixe salgado, pequeno",
            "valor": 431
        },
        {
            "cod_produto": 7,
            "nome_produto": "Caixa de Giz de Cera",
            "desc_produto": "Recipiente com bastões coloridos",
            "valor": 542
        },
        {
            "cod_produto": 8,
            "nome_produto": "Aro de Bicicleta",
            "desc_produto": "Estrutura da roda",
            "valor": 370
        },
        {
            "cod_produto": 9,
            "nome_produto": "Fóssil de Camundongo",
            "desc_produto": "Resto de roedor pré-histórico",
            "valor": 223
        },
        {
            "cod_produto": 10,
            "nome_produto": "Celular da Positivo",
            "desc_produto": "Telefone móvel",
            "valor": 235
        }
    ]
);

db['bd3-nosql-atv7'].find();