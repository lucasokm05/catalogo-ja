import { traduzirTitulo, texto, obterIdioma } from "./i18n.js";

const BASE_URL = "https://dummyjson.com/products";
const JSON_HEADERS = { "Content-Type": "application/json" };

export async function requisitar(url, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(url, opcoes);
  } catch (erro) {
    if (erro.name === "AbortError") throw erro;
    throw new Error(texto("networkError"));
  }

  let dados;
  try {
    dados = await resposta.json();
  } catch {
    throw new Error(texto("invalidJson"));
  }

  if (!resposta.ok) {
    const mensagem = dados?.message || dados?.error || `HTTP ${resposta.status}`;
    const idiomaAtual = obterIdioma();
    const mensagemLocalizada = idiomaAtual === "pt-BR"
      ? (resposta.status === 404 ? "Produto não encontrado na API." : texto("httpError", { status: resposta.status }, idiomaAtual))
      : String(mensagem);
    throw new Error(mensagemLocalizada);
  }
  return dados;
}

function obterOrdenacao(ordem) {
  if (!ordem) return null;
  const [campo, direcao] = ordem.split(":");
  const camposPermitidos = ["price", "title", "rating"];
  if (!camposPermitidos.includes(campo) || !["asc", "desc"].includes(direcao)) return null;
  return { campo, direcao };
}

export async function buscarProdutos({
  limite = 12,
  pular = 0,
  busca = "",
  categoria = "",
  ordem = "",
  soFavoritos = false,
  favoritos = [],
  idsExcluidos = [],
  alteracoes = {},
  idioma = "pt-BR",
  signal,
} = {}) {
  const ordenacao = obterOrdenacao(ordem);
  const temAlteracoes = Object.keys(alteracoes).length > 0;
  const buscaEmPortugues = Boolean(busca) && idioma === "pt-BR";
  const ordenarTituloEmPortugues = idioma === "pt-BR" && ordenacao?.campo === "title";
  const precisaProcessarTudo = soFavoritos || idsExcluidos.length > 0 || temAlteracoes || (busca && categoria) || buscaEmPortugues || ordenarTituloEmPortugues;

  let endpoint = BASE_URL;
  if (!temAlteracoes && busca && !buscaEmPortugues) endpoint = `${BASE_URL}/search`;
  else if (!temAlteracoes && categoria && !busca) endpoint = `${BASE_URL}/category/${encodeURIComponent(categoria)}`;

  const params = new URLSearchParams();
  params.set("limit", String(precisaProcessarTudo ? 0 : limite));
  params.set("skip", String(precisaProcessarTudo ? 0 : pular));
  if (endpoint.endsWith("/search")) params.set("q", busca);
  if (ordenacao && !precisaProcessarTudo) {
    params.set("sortBy", ordenacao.campo);
    params.set("order", ordenacao.direcao);
  }

  const resposta = await requisitar(`${endpoint}?${params.toString()}`, { signal });
  if (!Array.isArray(resposta.products) || !Number.isFinite(Number(resposta.total))) {
    throw new Error(texto("invalidProducts"));
  }

  let produtos = resposta.products.map((produto) => ({
    ...produto,
    ...(alteracoes[produto.id] || {}),
  }));

  if (precisaProcessarTudo) {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");
    if (termo && (buscaEmPortugues || !endpoint.endsWith("/search"))) {
      produtos = produtos.filter((produto) => {
        const tituloOriginal = String(produto.title || "").toLocaleLowerCase("pt-BR");
        const tituloTraduzido = traduzirTitulo(produto.title, idioma).toLocaleLowerCase("pt-BR");
        return tituloOriginal.includes(termo) || tituloTraduzido.includes(termo);
      });
    }
    if (categoria) produtos = produtos.filter((produto) => produto.category === categoria);
    if (idsExcluidos.length) {
      const excluidos = new Set(idsExcluidos);
      produtos = produtos.filter((produto) => !excluidos.has(produto.id));
    }
    if (soFavoritos) {
      const idsFavoritos = new Set(favoritos);
      produtos = produtos.filter((produto) => idsFavoritos.has(produto.id));
    }
    if (ordenacao) {
      const fator = ordenacao.direcao === "asc" ? 1 : -1;
      produtos.sort((a, b) => {
        const valorA = ordenacao.campo === "title" && idioma === "pt-BR" ? traduzirTitulo(a.title, idioma) : a[ordenacao.campo];
        const valorB = ordenacao.campo === "title" && idioma === "pt-BR" ? traduzirTitulo(b.title, idioma) : b[ordenacao.campo];
        if (typeof valorA === "string" && typeof valorB === "string") {
          return valorA.localeCompare(valorB, "pt-BR") * fator;
        }
        return ((Number(valorA) || 0) - (Number(valorB) || 0)) * fator;
      });
    }
    const total = produtos.length;
    produtos = produtos.slice(pular, pular + limite);
    return { products: produtos, total, skip: pular, limit: limite };
  }

  return resposta;
}

export async function buscarCategorias({ signal } = {}) {
  const categorias = await requisitar(`${BASE_URL}/category-list`, { signal });
  if (!Array.isArray(categorias)) throw new Error(texto("invalidCategories"));
  return categorias;
}

export const criarProduto = (dados) => requisitar(`${BASE_URL}/add`, {
  method: "POST",
  headers: JSON_HEADERS,
  body: JSON.stringify(dados),
});

export const atualizarProduto = (id, dados) => requisitar(`${BASE_URL}/${id}`, {
  method: "PUT",
  headers: JSON_HEADERS,
  body: JSON.stringify(dados),
});

export const removerProduto = (id) => requisitar(`${BASE_URL}/${id}`, { method: "DELETE" });
