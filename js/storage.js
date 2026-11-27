const CHAVES = {
  favoritos: "catalogo:favoritos",
  locais: "catalogo:locais",
  excluidos: "catalogo:excluidos",
  alteracoes: "catalogo:alteracoes",
};

function ler(chave, tipoEsperado) {
  try {
    const valor = JSON.parse(localStorage.getItem(chave) || "null");
    if (tipoEsperado === "array") return Array.isArray(valor) ? valor : [];
    if (tipoEsperado === "objeto") return valor && typeof valor === "object" && !Array.isArray(valor) ? valor : {};
    return null;
  } catch (erro) {
    console.warn(`Dados locais inválidos em ${chave}; usando valor vazio.`, erro);
    return tipoEsperado === "array" ? [] : {};
  }
}

function gravar(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch (erro) {
    console.warn(`Não foi possível salvar ${chave} no localStorage.`, erro);
    return false;
  }
}

export const carregarFavoritos = () => ler(CHAVES.favoritos, "array");
export const salvarFavoritos = (ids) => gravar(CHAVES.favoritos, ids);
export const carregarLocais = () => ler(CHAVES.locais, "array");
export const salvarLocais = (lista) => gravar(CHAVES.locais, lista);
export const carregarExcluidos = () => ler(CHAVES.excluidos, "array");
export const salvarExcluidos = (ids) => gravar(CHAVES.excluidos, ids);
export const carregarAlteracoes = () => ler(CHAVES.alteracoes, "objeto");
export const salvarAlteracoes = (alteracoes) => gravar(CHAVES.alteracoes, alteracoes);
