import { escapar } from "./utils.js";
import { converterValor, formatarPrecoProduto, formatarValorMonetario } from "./currency.js";
import {
  aplicarTextos, obterIdioma, texto, traduzirCategoria, traduzirProduto,
} from "./i18n.js";

const $ = (id) => document.getElementById(id);

export function aplicarIdioma(idioma) {
  aplicarTextos(idioma);
  aplicarMoeda($("moeda")?.value || "BRL", idioma);
  const seletor = $("idioma");
  if (seletor) seletor.value = idioma;
  const dialogoForm = $("dlg-form");
  if (dialogoForm?.open) {
    const editando = Boolean($("p-id").value);
    $("form-titulo").textContent = texto(editando ? "editProduct" : "newProductTitle", {}, idioma);
    $("btn-salvar").textContent = texto(editando ? "saveChanges" : "saveProduct", {}, idioma);
  }
}

export function aplicarMoeda(moeda = "BRL", idioma = obterIdioma()) {
  const seletor = $("moeda");
  if (seletor) seletor.value = moeda;
  const rotulo = $("rotulo-preco");
  if (rotulo) rotulo.textContent = texto(moeda === "USD" ? "priceLabelUSD" : "priceLabelBRL", {}, idioma);
  const campoPreco = $("p-preco");
  if (campoPreco) campoPreco.title = rotulo?.textContent || "";
  const ajuda = $("preco-ajuda");
  if (ajuda) ajuda.textContent = texto("priceInputHelp", {}, idioma);
}

export function renderizarCotacao() {}

export function mostrarStatus(mensagem, tipo = "info") {
  const elemento = $("status");
  elemento.textContent = mensagem;
  elemento.classList.toggle("status--erro", tipo === "erro");
  elemento.classList.toggle("status--sucesso", tipo === "sucesso");
  elemento.classList.toggle("status--carregando", tipo === "carregando");
}

let temporizadorToast;
export function mostrarToast(mensagem, tipo = "sucesso") {
  const elemento = $("toast");
  elemento.textContent = mensagem;
  elemento.classList.toggle("toast--erro", tipo === "erro");
  elemento.classList.add("toast--visivel");
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => elemento.classList.remove("toast--visivel"), 3600);
}

export function renderizarCategorias(categorias, idioma = obterIdioma()) {
  const select = $("categoria");
  const valorAtual = select.value;
  select.innerHTML = `<option value="">${escapar(texto("allCategories", {}, idioma))}</option>` + categorias
    .map((categoria) => `<option value="${escapar(categoria)}">${escapar(traduzirCategoria(categoria, idioma))}</option>`)
    .join("");
  if (categorias.includes(valorAtual)) select.value = valorAtual;
  $("lista-cats").innerHTML = categorias
    .map((categoria) => `<option value="${escapar(traduzirCategoria(categoria, idioma))}"></option>`).join("");
}

export function renderizarProdutos(produtos, favoritos, carregando = false, idioma = obterIdioma(), moeda = "BRL", cotacao = 5.9491) {
  const lista = $("lista");
  if (carregando) {
    lista.innerHTML = `<div class="estado-vazio estado-vazio--carregando"><span class="spinner" aria-hidden="true"></span><strong>${escapar(texto("loadingCatalog", {}, idioma))}</strong><span>${escapar(texto("queryingApi", {}, idioma))}</span></div>`;
    return;
  }
  if (!produtos.length) {
    lista.innerHTML = `<div class="estado-vazio"><span class="estado-vazio__icone" aria-hidden="true">⌕</span><strong>${escapar(texto("noProducts", {}, idioma))}</strong><span>${escapar(texto("noProductsHint", {}, idioma))}</span></div>`;
    return;
  }

  lista.innerHTML = produtos.map((produtoOriginal) => {
    const produto = traduzirProduto(produtoOriginal, idioma);
    const favorito = favoritos.includes(produto.id);
    const estoque = Number(produto.stock) || 0;
    const baixo = estoque <= 5;
    const imagem = produto.thumbnail || produto.images?.[0] || "";
    const imagemHtml = imagem
      ? `<img class="card__imagem" src="${escapar(imagem)}" alt="${escapar(produto.title)}" loading="lazy">`
      : `<div class="card__imagem card__imagem--vazia" aria-label="${escapar(texto("imageUnavailable", {}, idioma))}">${escapar(texto("noImage", {}, idioma))}</div>`;
    const estoqueTexto = baixo
      ? `${texto("lowStock", {}, idioma)} · ${estoque} ${texto("units", {}, idioma)}`
      : `${estoque} ${texto("unitsInStockText", {}, idioma)}`;
    return `
      <article class="card" data-id="${Number(produto.id)}">
        <div class="card__visual">${imagemHtml}<span class="card__categoria">${escapar(produto.category || texto("noCategory", {}, idioma))}</span></div>
        <div class="card__corpo">
          <h3>${escapar(produto.title)}</h3>
          <div class="card__meta"><span class="preco">${formatarPrecoProduto(produto, moeda, idioma, cotacao)}</span><span class="avaliacao">★ ${Number(produto.rating || 0).toFixed(1)}</span></div>
          <span class="estoque ${baixo ? "estoque--baixo" : ""}"><span aria-hidden="true">●</span> ${escapar(estoqueTexto)}</span>
          <div class="card__acoes">
            <button class="btn btn--detalhe" type="button" data-acao="detalhe">${escapar(texto("details", {}, idioma))}</button>
            <button class="btn-icone ${favorito ? "btn-icone--favorito" : ""}" type="button" data-acao="favorito" aria-label="${escapar(texto(favorito ? "removeFavorite" : "addFavorite", {}, idioma))}" aria-pressed="${favorito}">${favorito ? "♥" : "♡"}</button>
            <button class="btn-icone" type="button" data-acao="editar" aria-label="${escapar(texto("edit", {}, idioma))}">✎</button>
            <button class="btn-icone btn-icone--perigo" type="button" data-acao="excluir" aria-label="${escapar(texto("delete", {}, idioma))}">×</button>
          </div>
        </div>
      </article>`;
  }).join("");

  lista.querySelectorAll("img.card__imagem").forEach((imagem) => {
    imagem.addEventListener("error", () => {
      const substituto = document.createElement("div");
      substituto.className = "card__imagem card__imagem--vazia";
      substituto.textContent = texto("imageUnavailable", {}, idioma);
      imagem.replaceWith(substituto);
    }, { once: true });
  });
}

export function renderizarResumo(resumo, idioma = obterIdioma(), moeda = "BRL", cotacao = 5.9491) {
  const elemento = $("resumo");
  if (!resumo.quantidade) {
    elemento.innerHTML = "";
    return;
  }
  const maisCaro = traduzirProduto(resumo.maisCaro, idioma);
  elemento.innerHTML = `
    <article class="resumo__item"><span class="resumo__rotulo">${escapar(texto("itemsInPage", {}, idioma))}</span><strong>${resumo.quantidade}</strong><span class="resumo__icone" aria-hidden="true">▦</span></article>
    <article class="resumo__item"><span class="resumo__rotulo">${escapar(texto("averagePrice", {}, idioma))}</span><strong>${formatarValorMonetario(resumo.media, moeda, idioma)}</strong><span class="resumo__icone" aria-hidden="true">${moeda === "BRL" ? "R$" : "$"}</span></article>
    <article class="resumo__item"><span class="resumo__rotulo">${escapar(texto("unitsInStock", {}, idioma))}</span><strong>${resumo.estoque.toLocaleString(idioma)}</strong><span class="resumo__icone" aria-hidden="true">◫</span></article>
    <article class="resumo__item"><span class="resumo__rotulo">${escapar(texto("highestPriceCard", {}, idioma))}</span><strong>${formatarPrecoProduto(resumo.maisCaro, moeda, idioma, cotacao)}</strong><span class="resumo__descricao">${escapar(maisCaro.title)}</span></article>`;
}

export function renderizarPaginacao(pagina, totalPaginas, carregando = false, idioma = obterIdioma()) {
  $("pagina-info").textContent = texto("pageCounter", { page: pagina, pages: totalPaginas }, idioma);
  $("btn-ant").disabled = carregando || pagina <= 1;
  $("btn-prox").disabled = carregando || pagina >= totalPaginas;
}

export function atualizarCabecalhoLista(total, origem, idioma = obterIdioma()) {
  const singular = idioma === "pt-BR" ? "produto" : "product";
  const plural = idioma === "pt-BR" ? "produtos" : "products";
  $("contador-produtos").textContent = `${total} ${total === 1 ? singular : plural}`;
  $("subtitulo-lista").textContent = texto(origem === "local" ? "listSubtitleLocal" : "listSubtitleApi", {}, idioma);
}

export function abrirDetalhe(produtoOriginal, idioma = obterIdioma(), moeda = "BRL", cotacao = 5.9491) {
  const produto = traduzirProduto(produtoOriginal, idioma);
  const dialogo = $("dlg-detalhe");
  const imagem = produto.thumbnail || produto.images?.[0];
  dialogo.innerHTML = `
    <div class="detalhe__topo"><span class="card__categoria">${escapar(produto.category || texto("noCategory", {}, idioma))}</span><button type="button" class="btn-fechar" id="fechar-detalhe" aria-label="${escapar(texto("detailClose", {}, idioma))}">×</button></div>
    ${imagem ? `<img class="detalhe__imagem" src="${escapar(imagem)}" alt="${escapar(produto.title)}">` : ""}
    <h2 id="detalhe-titulo">${escapar(produto.title)}</h2>
    <p class="detalhe__descricao">${escapar(produto.description || texto("descriptionUnavailable", {}, idioma))}</p>
    <div class="detalhe__dados"><strong>${formatarPrecoProduto(produto, moeda, idioma, cotacao)}</strong><span>★ ${Number(produto.rating || 0).toFixed(1)} ${texto("outOfFive", {}, idioma)}</span><span>${Number(produto.stock) || 0} ${texto("stockLabel", {}, idioma)}</span></div>
    <div class="modal__acoes"><button type="button" class="btn btn--primario" id="fechar-detalhe-rodape">${escapar(texto("detailClose", {}, idioma))}</button></div>`;
  dialogo.showModal();
  $("fechar-detalhe").addEventListener("click", () => dialogo.close());
  $("fechar-detalhe-rodape").addEventListener("click", () => dialogo.close());
}

const CAMPOS = {
  titulo: "p-titulo", preco: "p-preco", categoria: "p-categoria", estoque: "p-estoque", imagem: "p-imagem", descricao: "p-descricao",
};

export function limparErros() {
  document.querySelectorAll(".erro[data-erro]").forEach((elemento) => { elemento.textContent = ""; });
  Object.values(CAMPOS).forEach((id) => $(id).classList.remove("invalido"));
}

export function mostrarErrosForm(erros) {
  limparErros();
  Object.entries(erros).forEach(([campo, mensagem]) => {
    const campoId = CAMPOS[campo];
    if (!campoId) return;
    document.querySelector(`[data-erro="${campo}"]`).textContent = mensagem;
    $(campoId).classList.add("invalido");
  });
  const primeiro = Object.keys(erros).find((campo) => CAMPOS[campo]);
  if (primeiro) $(CAMPOS[primeiro]).focus();
}

export function abrirFormulario(produtoOriginal = null, idioma = obterIdioma(), moeda = "BRL", cotacao = 5.9491) {
  limparErros();
  const produto = produtoOriginal ? traduzirProduto(produtoOriginal, idioma) : null;
  $("form-titulo").textContent = produto ? texto("editProduct", {}, idioma) : texto("newProductTitle", {}, idioma);
  $("btn-salvar").textContent = produto ? texto("saveChanges", {}, idioma) : texto("saveProduct", {}, idioma);
  $("p-id").value = produto?.id ?? "";
  $("p-titulo").value = produto?.title ?? "";
  const moedaOrigem = produto?.priceCurrency === "BRL" ? "BRL" : "USD";
  const precoConvertido = produto ? converterValor(produto.price, moedaOrigem, moeda, cotacao) : "";
  $("p-preco").value = produto ? Number(precoConvertido).toFixed(2) : "";
  aplicarMoeda(moeda, idioma);
  $("p-categoria").value = produto?.category ?? "";
  $("p-estoque").value = produto?.stock ?? "";
  $("p-imagem").value = produto?.thumbnail ?? "";
  $("p-descricao").value = produto?.description ?? "";
  $("dlg-form").showModal();
  $("p-titulo").focus();
}

export function lerFormulario() {
  return {
    id: $("p-id").value, titulo: $("p-titulo").value, preco: $("p-preco").value,
    categoria: $("p-categoria").value, estoque: $("p-estoque").value,
    imagem: $("p-imagem").value, descricao: $("p-descricao").value,
  };
}
