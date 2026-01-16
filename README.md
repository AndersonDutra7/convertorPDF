# 📄 ConvertorPDF (Node.js)

Conversor simples de arquivos **PDF para PNG ou JPEG**, utilizando **Node.js** e o motor **Poppler**.

Projeto focado em automação local e estudos com processamento de arquivos.

---

## 🚀 Tecnologias utilizadas

- Node.js
- JavaScript
- pdf-poppler
- Poppler (pdftocairo)

---

## 📦 Requisitos

- Node.js (v16+ recomendado)
- Poppler instalado no sistema

### Instalação do Poppler (Windows)

1. Baixe:
   https://github.com/oschwartz10612/poppler-windows/releases

2. Extraia para:
   C:\Program Files\poppler

3. Adicione ao PATH:
   C:\Program Files\poppler\Library\bin

4. Teste no terminal:

```
pdftoppm -h
```

## Instalação do projeto

git clone https://github.com/AndersonDutra7/convertorPDF.git
cd convertorPDF
npm install

## Como usar

O script pode receber **caminhos relativos ou absolutos** para o arquivo PDF.

### Opção 1 — Estando na pasta do projeto (mais comum)

Entre na pasta do projeto:

```
cd caminho/para/convertorPDF
```

Execute:

```
node converter.js arquivo.pdf nome_saida
```

Exemplo:

node converter.js diploma.pdf diploma

### Opção 2 — Informando o caminho completo do PDF

Você também pode informar o caminho completo do arquivo, sem precisar estar na pasta do projeto:

node converter.js "C:\Users\Anderson\Documents\MeusPDFs\diploma.pdf" diploma


No Windows, use aspas quando o caminho contiver espaços.

📁 Resultado

As imagens serão geradas automaticamente na pasta:

output/


📌 A pasta output/ é criada localmente durante a execução do script e não é versionada no GitHub.

node converter.js caminho/do/arquivo.pdf nome_saida

Exemplo
node converter.js diploma.pdf diploma

As imagens serão geradas automaticamente na pasta:

# output/

📌 A pasta output/ é criada localmente e não é versionada no GitHub.

## Estrutura do projeto

convertorPDF/
├── converter.js
├── output/ # gerada automaticamente (ignorada pelo Git)
├── package.json
├── package-lock.json
└── .gitignore

⚠️ Observações

Arquivos gerados não são versionados

PDFs grandes podem levar mais tempo

O projeto utiliza binários nativos do sistema

## Licença

MIT License
