const pdf = require('pdf-poppler');
const path = require('path');
const fs = require('fs');
const prompt = require('prompt-sync')();

// Perguntas ao usuário
const pdfPath = prompt('Digite o caminho do PDF: ');
const outputName = prompt('Digite o nome base das imagens: ') || 'pagina';

// Resolve caminho absoluto
const inputFile = path.resolve(pdfPath);

// Validação
if (!fs.existsSync(inputFile)) {
  console.error('Arquivo PDF não encontrado:', inputFile);
  process.exit(1);
}

// Pasta de saída
const outputDir = path.join(__dirname, 'output');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

// Opções
const options = {
  format: 'png',
  out_dir: outputDir,
  out_prefix: outputName,
  page: null,
};

// Conversão
pdf
  .convert(inputFile, options)
  .then(() => {
    console.log('PDF convertido com sucesso!');
    console.log('Arquivos gerados em:', outputDir);
  })
  .catch((error) => {
    console.error('Erro na conversão:', error);
  });
