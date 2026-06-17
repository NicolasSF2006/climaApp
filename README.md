# Climapp

![Prévia do projeto](thumb-4663.png)

Aplicação de clima desenvolvida com React e Vite. O projeto consome a API da HG Brasil para exibir informações climáticas em tempo real, permitindo buscar uma cidade manualmente ou carregar o clima com base na localização atual da pessoa usuária.

## 🔨 Funcionalidades

* Busca de clima por cidade
* Detecção de localização usando a Geolocation API do navegador
* Exibição da temperatura atual
* Ícone representando a condição climática
* Descrição do clima
* Umidade
* Temperatura mínima e máxima
* Horário do nascer e pôr do sol
* Cards de previsão diária com os dados disponíveis pela API
* Componente visual de loading durante as requisições
* Tratamento de erros da API e de geolocalização
* Organização da lógica em um hook customizado `useLocalWeather`

## ✔️ Técnicas e tecnologias utilizadas

* `React`: biblioteca para construção da interface
* `Vite`: ferramenta de build e desenvolvimento
* `JavaScript`: linguagem principal da aplicação
* `CSS`: estilização dos componentes
* `Geolocation API`: recurso do navegador para obter latitude e longitude
* `HG Brasil Weather API`: API utilizada para obter os dados climáticos
* `Git e GitHub`: versionamento do projeto
* `GitHub Pages`: deploy da aplicação

## 📁 Acesso ao projeto

Você pode acessar o projeto publicado pelo GitHub Pages:

[Ver projeto online](https://nicolassf2006.github.io/climaApp/)

Também é possível acessar o repositório no GitHub:

[Ver código-fonte](https://github.com/nicolassf2006/climaApp)

## 🛠️ Como rodar o projeto localmente

Depois de clonar ou baixar o repositório, siga os passos abaixo:

```bash
npm install
```

Crie um arquivo `.env` na raiz do projeto e adicione sua chave da API HG Brasil:

```env
VITE_WEATHER_API_KEY=sua_chave_aqui
```

Depois, rode o projeto:

```bash
npm run dev
```

O app estará disponível em:

```text
http://localhost:5173/
```

## 🚀 Deploy

O deploy foi configurado com GitHub Pages e GitHub Actions. A aplicação é gerada com o comando:

```bash
npm run build
```

A variável de ambiente `VITE_WEATHER_API_KEY` deve estar configurada nos secrets do repositório para que o build publicado consiga acessar a API.

## 📝 Observações

A API HG Brasil pode ter limitações no plano gratuito, como limite de consultas e quantidade reduzida de previsões futuras. Por isso, a aplicação foi preparada para lidar com erros e exibir mensagens amigáveis quando os dados não estiverem disponíveis.

## 📚 Créditos

Projeto desenvolvido como prática de React, consumo de API, geolocalização, componentização, hooks customizados, Git/GitHub e deploy com GitHub Pages.
