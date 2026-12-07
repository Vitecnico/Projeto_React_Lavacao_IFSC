import { useEffect, useState } from 'react';

const dadosIniciais = {
  marca: '',
  modelo: '',
  placa: '',
  cor: '',
  observacoes: '',
};

const camposDeTexto = [
  { nome: 'marca', rotulo: 'Marca', exemplo: 'Ex.: Chevrolet' },
  { nome: 'modelo', rotulo: 'Modelo', exemplo: 'Ex.: Onix LT' },
  { nome: 'placa', rotulo: 'Placa', exemplo: 'ABC-1234 ou ABC1D23' },
];

const cores = ['Preto', 'Branco', 'Prata', 'Vermelho', 'Azul', 'Cinza'];
const placaAntiga = /^[A-Z]{3}-?[0-9]{4}$/i;
const placaMercosul = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/i;

function validarVeiculo(dados) {
  const erros = {};
  const marca = dados.marca.trim();
  const placa = dados.placa.trim();

  if (!marca) {
    erros.marca = 'Informe a marca.';
  } else if (marca.length > 100) {
    erros.marca = 'A marca deve ter até 100 caracteres.';
  }

  if (!dados.modelo.trim()) {
    erros.modelo = 'Informe o modelo.';
  }

  if (!placaAntiga.test(placa) && !placaMercosul.test(placa)) {
    erros.placa = 'Informe uma placa como ABC-1234 ou ABC1D23.';
  }

  if (!cores.includes(dados.cor)) {
    erros.cor = 'Selecione a cor.';
  }

  if (dados.observacoes.trim().length > 45) {
    erros.observacoes = 'Use até 45 caracteres.';
  }

  return erros;
}

export default function App() {
  const [dados, setDados] = useState(dadosIniciais);
  const [camposEditados, setCamposEditados] = useState({});
  const [podeSalvar, setPodeSalvar] = useState(false);
  const [requisicao, setRequisicao] = useState(null);

  const erros = validarVeiculo(dados);
  const formularioValido = Object.keys(erros).length === 0;

  useEffect(() => {
    setPodeSalvar(formularioValido);
  }, [formularioValido]);

  function atualizarCampo(evento) {
    const { name, value } = evento.target;

    setDados((anteriores) => ({ ...anteriores, [name]: value }));
    setCamposEditados((anteriores) => ({ ...anteriores, [name]: true }));
    setRequisicao(null);
  }

  function obterErroVisivel(campo) {
    return camposEditados[campo] ? erros[campo] : undefined;
  }

  function salvar(evento) {
    evento.preventDefault();
    if (!formularioValido) return;

    const veiculo = {
      marca: dados.marca.trim(),
      modelo: dados.modelo.trim(),
      placa: dados.placa.trim().toUpperCase().replace('-', ''),
      cor: dados.cor,
      observacoes: dados.observacoes.trim() || null,
    };

    setRequisicao({
      method: 'POST',
      url: '/api/veiculos',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(veiculo, null, 2),
    });
  }

  const erroCor = obterErroVisivel('cor');
  const erroObservacoes = obterErroVisivel('observacoes');

  return (
    <>
      <header className="topo">
        <div className="limite">Sistema de Lavação</div>
      </header>

      <main className="limite">
        <h1 id="titulo-cadastro">Cadastro de veículos</h1>
        <p className="introducao">Preencha os dados do veículo para gerar a requisição de cadastro.</p>

        <div className="conteudo">
          <form className="formulario" aria-labelledby="titulo-cadastro" onSubmit={salvar} noValidate>
            <div className="campos">
              {camposDeTexto.map(({ nome, rotulo, exemplo }) => {
                const erro = obterErroVisivel(nome);

                return (
                  <div className="campo" key={nome}>
                    <label htmlFor={nome}>{rotulo}</label>
                    <input
                      id={nome}
                      name={nome}
                      type="text"
                      placeholder={exemplo}
                      value={dados[nome]}
                      onChange={atualizarCampo}
                      autoCapitalize={nome === 'placa' ? 'characters' : 'words'}
                      spellCheck={false}
                      aria-invalid={Boolean(erro)}
                      aria-describedby={erro ? `erro-${nome}` : undefined}
                      required
                    />
                    {erro && <p className="erro" id={`erro-${nome}`}>{erro}</p>}
                  </div>
                );
              })}

              <div className="campo">
                <label htmlFor="cor">Cor</label>
                <select
                  id="cor"
                  name="cor"
                  value={dados.cor}
                  onChange={atualizarCampo}
                  aria-invalid={Boolean(erroCor)}
                  aria-describedby={erroCor ? 'erro-cor' : undefined}
                  required
                >
                  <option value="">Selecione a cor</option>
                  {cores.map((cor) => <option key={cor} value={cor}>{cor}</option>)}
                </select>
                {erroCor && <p className="erro" id="erro-cor">{erroCor}</p>}
              </div>

              <div className="campo campo-observacoes">
                <label htmlFor="observacoes">
                  Observações <span className="opcional">(opcional)</span>
                </label>
                <textarea
                  id="observacoes"
                  name="observacoes"
                  rows={3}
                  value={dados.observacoes}
                  onChange={atualizarCampo}
                  aria-invalid={Boolean(erroObservacoes)}
                  aria-describedby="dica-observacoes"
                />
                <p className={erroObservacoes ? 'erro' : 'dica'} id="dica-observacoes">
                  {erroObservacoes || 'Até 45 caracteres.'}
                </p>
              </div>
            </div>

            <div className="acoes">
              <button type="submit" disabled={!podeSalvar}>Salvar</button>
            </div>
          </form>

          <section className="painel" aria-labelledby="titulo-requisicao">
            <h2 id="titulo-requisicao">Prévia da requisição</h2>
            <div className="saida" aria-live="polite">
              {requisicao ? (
                <>
                  <div className="rota">
                    <span className="metodo">{requisicao.method}</span>
                    <code>{requisicao.url}</code>
                  </div>
                  <pre><code>{`Content-Type: ${requisicao.headers['Content-Type']}\n\n${requisicao.body}`}</code></pre>
                </>
              ) : (
                <p>Quando os dados estiverem válidos, clique em Salvar para ver o POST simulado.</p>
              )}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
