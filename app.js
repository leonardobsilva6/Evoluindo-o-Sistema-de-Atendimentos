const fs = require('fs');
const path = require('path');
const minimist = require('minimist');

const argumentos = minimist(process.argv.slice(2));

const cliente = argumentos.cliente;
const aluno = argumentos.aluno;
const servico = argumentos.servico;


if ((!cliente && !aluno) || !servico) {
    console.log('Erro: informe cliente/aluno e serviço');
    console.log('Exemplo: node app.js --cliente Ana --servico "Troca de teclado"');
    console.log('Ou: node app.js --aluno Felipe --servico "Acesso AAPM"');
    process.exit();
}

const caminhoPasta = path.join(__dirname, 'registros');
const caminhoArquivo = path.join(caminhoPasta, 'atendimentos.txt');

if (!fs.existsSync(caminhoPasta)) {
    fs.mkdirSync(caminhoPasta);
}

const nome = cliente ? `Cliente: ${cliente}` : `Aluno: ${aluno}`;

const registro = `${nome} | Serviço: ${servico}\n`;

fs.appendFileSync(caminhoArquivo, registro);

const historico = fs.readFileSync(caminhoArquivo, 'utf-8');

console.log('Atendimento registrado com sucesso.');
console.log('--- Histórico ---');
console.log(historico);


// ETAPA 01

// Para que você acha que serve esse arquivo?
// Guardar informações do projeto , controlar dependências (bibliotecas), configurar o projeto
// Qual é o nome do projeto?
// "sistema-atendimentos-npm"
// Onde aparece a versão do projeto?
// "version": "1.0.0"
// O que significa ter um projeto “gerenciado pelo npm”?
// Ignifica que você usa o npm para: Instalar bibliotecas, Organizar o projeto, Executar comandos

// ETAPA 02
// O que apareceu de novo?
//  pasta node_modules, arquivo package-lock.json, alteração no package.json
// O que é a pasta node_modules?
// É a pasta onde ficam todas as bibliotecas instaladas no projeto
// O que é o arquivo package-lock.json?
// É um arquivo que guarda as versões exatas das bibliotecas instaladas e garante que o projeto funcione igual em qualquer computador
// O package.json foi alterado?
// Sim
// Onde aparece o nome minimist?
// Ele aparece dentro do package.json, na parte "dependencies"

// ETAPA 03
// O que apareceu dentro do objeto?
// Um objeto com as chaves e valores digitados no terminal
// O que aconteceu com –cliente?
// Virou a chave "cliente" dentro do objeto
// O que aconteceu com –servico?
// Virou a chave "servico" com o valor informado
// Por que usamos process.argv.slice(2)?
// Para ignorar os dois primeiros valores (node e arquivo)
// O que aconteceria se usássemos apenas process.argv?
// Viria informação extra desnecessária
// ETAPA 04
// O serviço apareceu completo?
// Sim, com aspas 
// Por que usamos aspas?
// Para manter o texto junto 
// Sem aspas?
// O texto quebra (fica errado) 

// ETAPA 05
// Vantagem?
// De onde vieram os valores?
// Do terminal 
// Estavam no código?
// Não 
// Vantagem?
// Não precisa alterar o código sempre
// ETAPA 06
// O arquivo foi criado?
// Sim 
// O atendimento foi salvo?
// Sim 
// Veio do código ou terminal?
// Do terminal 
// Método usado?
// AppendFileSync()

// ETAPA 07
// Registros mantidos?
// Sim 
// Nova linha?
// Sim 
// Funciona como histórico?
// Sim 

// ETAPA 08
// Pasta criada automaticamente?
// Sim 
// Verificação?
// existsSync() 
// Criação?
// mkdirSync() 
// Por que é melhor?
// Evita erro 

// ETAPA 09
// Salvou e leu?
// Sim 
// Histórico apareceu?
// Sim
// Quem salva?
// appendFileSync() 
// Quem lê?
// readFileSync() 

// ETAPA 10
// Falta cliente?
// Dá erro 
// Falta serviço?
// Dá erro 
// process.exit()?
// Para o programa 
// Por que validar?
// Evitar dados incompletos