import * as api from "./api.js";
import * as ui from "./ui.js";
import {
  carregarFavoritos, salvarFavoritos, carregarLocais, salvarLocais,
  carregarExcluidos, salvarExcluidos, carregarAlteracoes, salvarAlteracoes,
} from "./storage.js";
import { calcularResumo, debounce, ordenarProdutos, validarProduto } from "./utils.js";
import { buscarCotacao, obterMoeda, definirMoeda, converterValor, precoParaUSD, precoNaMoeda, COTACAO_INICIAL } from "./currency.js";
import { obterIdioma, definirIdioma, traduzirTitulo, traduzirCategoria, categoriaParaSlug, texto } from "./i18n.js";

const POR_PAGINA = 12;
const $ = (id) => document.getElementById(id);

const estado = {
  produtos: [],
  total: 0,
  pagina: 1,
  busca: "",
  categoria: "",
  ordem: "",
  origem: "api",
  soFavoritos: false,
  carregando: false,
  erro: "",
  favoritos: carregarFavoritos(),
  locais: carregarLocais(),
  excluidos: carregarExcluidos(),
  alteracoes: carregarAlteracoes(),
  idioma: obterIdioma(),
  moeda: obterMoeda(),
  cotacao: COTACAO_INICIAL,
};

let sequenciaRequisicao = 0;
let controladorAtual = null;
let categoriasApi = [];

function atualizarCategoriasDisponiveis() {
  const categoriasLocais = estado.locais.map((produto) => produto.category).filter(Boolean);
  const categoriasAlteradas = Object.values(estado.alteracoes).map((produto) => produto.category).filter(Boolean);
  const categorias = [...new Set([...categoriasApi, ...categoriasLocais, ...categoriasAlteradas])]
    .sort((a, b) => traduzirCategoria(a, estado.idioma).localeCompare(traduzirCategoria(b, estado.idioma), estado.idioma));
  ui.renderizarCategorias(categorias, estado.idioma);
}

function desenhar() {
  const produtosVisiveis = estado.produtos;
  ui.renderizarProdutos(produtosVisiveis, estado.favoritos, estado.carregando, estado.idioma, estado.moeda, estado.cotacao.rate);
  const resumo = calcularResumo(produtosVisiveis, (produto) => precoNaMoeda(produto, estado.moeda, estado.cotacao.rate));
  ui.renderizarResumo(resumo, estado.idioma, estado.moeda, estado.cotacao.rate);
  const totalPaginas = Math.max(1, Math.ceil(estado.total / POR_PAGINA));
  ui.renderizarPaginacao(estado.pagina, totalPaginas, estado.carregando, estado.idioma);
  ui.atualizarCabecalhoLista(estado.total, estado.origem, estado.idioma);

  if (estado.carregando) ui.mostrarStatus(texto("loading", {}, estado.idioma), "carregando");
  else if (estado.erro) ui.mostrarStatus(estado.erro, "erro");
  else if (!produtosVisiveis.length) ui.mostrarStatus(texto("noMatches", {}, estado.idioma));
  else ui.mostrarStatus(`${estado.total} ${estado.total === 1 ? texto("foundOne", {}, estado.idioma) : texto("foundMany", {}, estado.idioma)}.`);
}

function aplicarFiltrosLocais() {
  const termo = estado.busca.trim().toLocaleLowerCase("pt-BR");
  let filtrados = estado.locais.filter((produto) => {
    const nomeOriginal = String(produto.title ?? "").toLocaleLowerCase("pt-BR");
    const nomeTraduzido = traduzirTitulo(produto.title, estado.idioma).toLocaleLowerCase("pt-BR");
    const combinaNome = nomeOriginal.includes(termo) || nomeTraduzido.includes(termo);
    const combinaCategoria = !estado.categoria || produto.category === estado.categoria;
    const combinaFavorito = !estado.soFavoritos || estado.favoritos.includes(produto.id);
    return combinaNome && combinaCategoria && combinaFavorito;
  });
  filtrados = ordenarProdutos(filtrados, estado.ordem, (produto, campo) => campo === "price"
    ? precoNaMoeda(produto, "USD", estado.cotacao.rate)
    : campo === "title" ? traduzirTitulo(produto.title, estado.idioma) : produto[campo]);
  estado.total = filtrados.length;
  const inicio = (estado.pagina - 1) * POR_PAGINA;
  estado.produtos = filtrados.slice(inicio, inicio + POR_PAGINA);
}

async function carregar() {
  const identificador = ++sequenciaRequisicao;
  controladorAtual?.abort();
  controladorAtual = new AbortController();
  estado.carregando = true;
  estado.erro = "";
  desenhar();

  try {
    if (estado.origem === "local") {
      aplicarFiltrosLocais();
    } else {
      const dados = await api.buscarProdutos({
        limite: POR_PAGINA,
        pular: (estado.pagina - 1) * POR_PAGINA,
        busca: estado.busca,
        categoria: estado.categoria,
        ordem: estado.ordem,
        soFavoritos: estado.soFavoritos,
        favoritos: estado.favoritos,
        idsExcluidos: estado.excluidos,
        alteracoes: estado.alteracoes,
        idioma: estado.idioma,
        signal: controladorAtual.signal,
      });
      if (identificador !== sequenciaRequisicao) return;
      estado.produtos = dados.products;
      estado.total = dados.total;
    }
  } catch (erro) {
    if (erro.name === "AbortError" || identificador !== sequenciaRequisicao) return;
    estado.produtos = [];
    estado.total = 0;
    estado.erro = erro.message || texto("apiError", {}, estado.idioma);
  } finally {
    if (identificador === sequenciaRequisicao) {
      estado.carregando = false;
      const totalPaginas = Math.max(1, Math.ceil(estado.total / POR_PAGINA));
      if (estado.pagina > totalPaginas) {
        estado.pagina = totalPaginas;
        await carregar();
        return;
      }
      desenhar();
    }
  }
}

function mudarFiltro(alteracoes) {
  Object.assign(estado, alteracoes, { pagina: 1 });
  carregar();
}

const buscaAtrasada = debounce(() => mudarFiltro({ busca: $("busca").value.trim() }), 400);
$("form-busca").addEventListener("submit", (evento) => {
  evento.preventDefault();
  buscaAtrasada.cancel();
  mudarFiltro({ busca: $("busca").value.trim() });
});
$("busca").addEventListener("input", buscaAtrasada);
$("categoria").addEventListener("change", (evento) => mudarFiltro({ categoria: evento.target.value }));
$("ordem").addEventListener("change", (evento) => mudarFiltro({ ordem: evento.target.value }));
$("origem").addEventListener("change", (evento) => mudarFiltro({ origem: evento.target.value }));
$("idioma").addEventListener("change", (evento) => {
  estado.idioma = definirIdioma(evento.target.value);
  ui.aplicarIdioma(estado.idioma);
  ui.aplicarMoeda(estado.moeda, estado.idioma);
  atualizarCategoriasDisponiveis();
  ui.renderizarCotacao(estado.cotacao, estado.moeda, estado.idioma);
  carregar();
});
$("moeda").addEventListener("change", (evento) => {
  const moedaAnterior = estado.moeda;
  const proximaMoeda = definirMoeda(evento.target.value);
  const campoPreco = $("p-preco");
  if ($("dlg-form").open && campoPreco.value.trim() !== "") {
    const convertido = converterValor(Number(campoPreco.value), moedaAnterior, proximaMoeda, estado.cotacao.rate);
    if (Number.isFinite(convertido)) campoPreco.value = convertido.toFixed(2);
  }
  estado.moeda = proximaMoeda;
  ui.aplicarMoeda(estado.moeda, estado.idioma);
  ui.renderizarCotacao(estado.cotacao, estado.moeda, estado.idioma);
  desenhar();
});
$("so-favoritos").addEventListener("change", (evento) => mudarFiltro({ soFavoritos: evento.target.checked }));
$("btn-ant").addEventListener("click", () => {
  if (estado.pagina > 1) { estado.pagina -= 1; carregar(); }
});
$("btn-prox").addEventListener("click", () => {
  if (estado.pagina < Math.ceil(estado.total / POR_PAGINA)) { estado.pagina += 1; carregar(); }
});

$("lista").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;
  const cartao = botao.closest(".card");
  const id = Number(cartao?.dataset.id);
  const produto = estado.produtos.find((item) => item.id === id);
  if (!produto) return;

  switch (botao.dataset.acao) {
    case "detalhe": ui.abrirDetalhe(produto, estado.idioma, estado.moeda, estado.cotacao.rate); break;
    case "favorito": alternarFavorito(id); break;
    case "editar": ui.abrirFormulario(produto, estado.idioma, estado.moeda, estado.cotacao.rate); break;
    case "excluir": excluir(produto); break;
    default: break;
  }
});

function alternarFavorito(id) {
  estado.favoritos = estado.favoritos.includes(id)
    ? estado.favoritos.filter((favoritoId) => favoritoId !== id)
    : [...estado.favoritos, id];
  salvarFavoritos(estado.favoritos);
  carregar();
}

const ehLocal = (produto) => Boolean(produto) && estado.locais.some((item) => item.id === produto.id);

async function excluir(produto) {
  const nomeExibido = traduzirTitulo(produto.title, estado.idioma);
  if (!confirm(texto("deleteConfirm", { name: nomeExibido }, estado.idioma))) return;
  const produtoLocal = ehLocal(produto);
  try {
    if (produtoLocal) {
      estado.locais = estado.locais.filter((item) => item.id !== produto.id);
      salvarLocais(estado.locais);
    } else {
      await api.removerProduto(produto.id);
      estado.excluidos = [...new Set([...estado.excluidos, produto.id])];
      salvarExcluidos(estado.excluidos);
    }
    estado.favoritos = estado.favoritos.filter((id) => id !== produto.id);
    salvarFavoritos(estado.favoritos);
    ui.mostrarToast(texto(produtoLocal ? "productDeletedLocal" : "productDeletedApi", {}, estado.idioma));
    carregar();
  } catch (erro) {
    ui.mostrarToast(texto("deleteFailed", { error: erro.message }, estado.idioma), "erro");
  }
}

function abrirNovoProduto() { ui.abrirFormulario(null, estado.idioma, estado.moeda, estado.cotacao.rate); }
$("btn-novo").addEventListener("click", abrirNovoProduto);
$("btn-cancelar").addEventListener("click", () => $("dlg-form").close());
$("btn-cancelar-rodape").addEventListener("click", () => $("dlg-form").close());
$("dlg-form").addEventListener("click", (evento) => {
  if (evento.target === $("dlg-form")) $("dlg-form").close();
});

$("form-produto").addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const formulario = ui.lerFormulario();
  const erros = validarProduto(formulario, estado.idioma);
  if (Object.keys(erros).length) {
    ui.mostrarErrosForm(erros);
    return;
  }

  const dados = {
    title: formulario.titulo.trim(),
    price: Number(formulario.preco),
    priceCurrency: estado.moeda,
    category: categoriaParaSlug(formulario.categoria, estado.idioma),
    stock: Number(formulario.estoque),
    description: formulario.descricao.trim(),
    thumbnail: formulario.imagem.trim(),
  };
  const dadosApi = { ...dados, price: precoParaUSD(dados.price, estado.moeda, estado.cotacao.rate) };
  delete dadosApi.priceCurrency;

  const botaoSalvar = $("btn-salvar");
  botaoSalvar.disabled = true;
  try {
    if (formulario.id) await salvarEdicao(Number(formulario.id), dados, dadosApi);
    else await salvarNovo(dados, dadosApi);
    $("dlg-form").close();
    await carregar();
  } catch (erro) {
    ui.mostrarToast(texto("saveFailed", { error: erro.message }, estado.idioma), "erro");
  } finally {
    botaoSalvar.disabled = false;
  }
});

async function salvarNovo(dados, dadosApi) {
  let retornoApi = null;
  let falhaApi = null;
  try {
    retornoApi = await api.criarProduto(dadosApi);
  } catch (erro) {
    falhaApi = erro;
  }

  const maiorIdLocal = estado.locais.reduce((maior, produto) => Math.max(maior, Number(produto.id) || 0), 0);
  const novoProduto = { ...dados, id: Math.max(Date.now(), maiorIdLocal + 1), rating: 0 };
  estado.locais = [novoProduto, ...estado.locais];
  salvarLocais(estado.locais);
  atualizarCategoriasDisponiveis();
  estado.origem = "local";
  $("origem").value = "local";
  estado.busca = "";
  estado.categoria = "";
  estado.pagina = 1;
  $("busca").value = "";
  $("categoria").value = "";

  if (falhaApi) {
    ui.mostrarToast(texto("savedLocalApiFail", { error: falhaApi.message }, estado.idioma), "erro");
  } else {
    ui.mostrarToast(texto("createdProduct", { id: retornoApi.id }, estado.idioma));
  }
}

async function salvarEdicao(id, dados, dadosApi) {
  const atual = estado.produtos.find((produto) => produto.id === id);
  if (!atual) throw new Error(texto("invalidProduct", {}, estado.idioma));

  if (ehLocal(atual)) {
    estado.locais = estado.locais.map((produto) => produto.id === id ? { ...produto, ...dados } : produto);
    salvarLocais(estado.locais);
  } else {
    await api.atualizarProduto(id, dadosApi);
    estado.alteracoes = { ...estado.alteracoes, [id]: dadosApi };
    salvarAlteracoes(estado.alteracoes);
  }
  atualizarCategoriasDisponiveis();
  ui.mostrarToast(texto(ehLocal(atual) ? "updatedLocal" : "updatedApi", {}, estado.idioma));
}

async function atualizarCotacao() {
  estado.cotacao = await buscarCotacao();
  ui.renderizarCotacao(estado.cotacao, estado.moeda, estado.idioma);
  desenhar();
}

async function iniciar() {
  ui.aplicarIdioma(estado.idioma);
  ui.aplicarMoeda(estado.moeda, estado.idioma);
  ui.renderizarCotacao(estado.cotacao, estado.moeda, estado.idioma);
  atualizarCotacao();
  try {
    categoriasApi = await api.buscarCategorias();
  } catch (erro) {
    ui.mostrarToast(texto("categoriesError", {}, estado.idioma) + ` ${erro.message}`, "erro");
  }
  atualizarCategoriasDisponiveis();
  await carregar();
}

iniciar();
