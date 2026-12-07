# Mão na Massa 2 — Cadastro de veículos

Aplicação React para o sistema de lavação da atividade anterior. O formulário usa marca, modelo, placa, cor e observações opcionais. O botão **Salvar** gera uma prévia local de `POST /api/veiculos` com `Content-Type: application/json`. O endpoint é ilustrativo.

## Rodar o projeto

Com Node.js 22.12 ou superior, execute na pasta `mao-na-massa-2`.

```bash
npm ci
npm run dev
```

Abra o endereço mostrado pelo Vite no terminal. Para verificar o build, execute `npm run build`.

## Como demonstrar no vídeo

1. Mostre que **Salvar** começa desabilitado. Preencha marca `Chevrolet`, modelo `Onix LT`, placa `ABC12` e cor `Prata`. A placa incompleta mostra o erro, e o botão continua desabilitado.
2. Troque a placa por `ABC1D23`. Mostre que o erro desaparece e o botão é habilitado. Clique em **Salvar** e mostre o método, a rota, o cabeçalho e o JSON gerado.
3. Abra [`src/App.jsx`](src/App.jsx). Mostre como `onChange` chama `atualizarCampo` e o `useState` guarda os valores digitados. A função `validarVeiculo` verifica os dados a cada atualização. Em seguida, mostre como o `useEffect` atualiza o estado que controla o botão.
4. Mostre como `salvar` monta a requisição e converte os dados do veículo em JSON com `JSON.stringify`. Explique que a requisição é exibida como uma simulação local.

Grave a demonstração com a sua voz e envie o vídeo ao YouTube. Se escolher a visibilidade **Não listado**, teste o link fora da sua conta antes de entregar.

## Publicar para a entrega

Crie um repositório vazio no GitHub. Na pasta `mao-na-massa-2`, execute os comandos abaixo, substituindo `SEU_USUARIO` e o nome do repositório pelos seus. Assim, o repositório da entrega contém apenas o app React.

```bash
git init -b main
git add .
git commit -m "Cadastro de veículos com React"
git remote add origin https://github.com/SEU_USUARIO/mao-na-massa-2.git
git push -u origin main
```

Para a nota extra, importe o repositório na Vercel e selecione o preset **Vite**. Se o app estiver na pasta `mao-na-massa-2` de um repositório maior, escolha essa pasta em **Root Directory**. O comando de build é `npm run build` e a pasta de saída é `dist`. Depois do deploy, abra o endereço público e teste o cadastro.

[Guia do GitHub para importar código local](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) · [Guia do Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite)
