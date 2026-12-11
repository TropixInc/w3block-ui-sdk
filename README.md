# Readme

Como padrão, para iniciar o projeto:

```
// NPM
npm install

//YARN
yarn install
```

## Linkando a lib

Para fazer a linkagem da lib para um outro projeto é necessário a utilização `npm link`, porem o `npm link` nao consegue resolver o problema de dependecias duplicadas, no caso desse projeto o React e o react-query. Para resolver esse problema é necessário fazer um link para a pasta do react no node_modules do projeto que voce vai aplicar essa lib.

```
npm link <PATH_TO_YOUR_APP>/node_modules/react --force
npm link <PATH_TO_YOUR_APP>/node_modules/react-query --force
```

## Linkando o projeto

Para teste da lib dentro do projeto é necessário fazer o link tambem do projeto com a lib, para isso utilizamos novamente o `npm link`, só que dessa vez dentro da pasta do seu app/projeto.

```
npm link <PATH_TO_LIB>
```

## Link 'nao' funcionando

Verificar a versão do react utilizado no SDK e o site, ambos tem que ser o mesmo.

## Rodando o projeto

Tendo feito a linkagem do react da lib com o react do projeto e o link do projeto com a lib, para que a mudanças aconteçam em tempo real basta rodar o comando:

```
//NPM
npm dev:watch

//YARN
yarn dev:watch
```

## Verificações

O workflow `ci` roda estas verificações em todo pull request, inclusive os do Dependabot. Para rodar localmente:

```bash
yarn check:types     # tipos
yarn test            # testes unitários (arquivos *.test.ts)
yarn build           # build de produção
yarn check:package   # confere o pacote gerado em dist/
```

O `check:package` confere três coisas no build: se todo arquivo citado em `exports` no `package.json` existe, se cada entrada carrega sem erro, e se os nomes exportados por cada entrada são os registrados em `scripts/package-api.json`. Quando a mudança na API pública for intencional (um export novo, removido ou renomeado), atualize o registro e inclua o arquivo no commit:

```bash
node scripts/check-package.mjs --update
```

## Processo de release

A release hoje em dia pode ser feita para staging em formato beta ou para produção.
Caso seja feita para staging verificar sempre o publish.yml para ver se o nome da branch está correto, no caso staging, 

```yml
 target_branch:
        description: 'Target branch of push tags'
        required: false
        default: 'staging'
```

Estando correto a crição de release é feito como sempre foi 

```bash 
yarn pre-release
```

No caso de produçao o processo é o mesmo, porem o nome da branch é main.

```yml
 target_branch:
        description: 'Target branch of push tags'
        required: false
        default: 'main'
```

E o comando para o release ja altera um pouco pois é necessário dizer para qual versão o release vai ser feito.

```bash 
yarn release --release-as v*.*.*
```