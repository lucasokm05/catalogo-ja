export function escapar(texto) {
  const mapa = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(texto ?? "").replace(/[&<>"']/g, (caractere) => mapa[caractere]);
}

export function debounce(funcao, atraso = 350) {
  let temporizador;
  const atrasada = (...argumentos) => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => funcao(...argumentos), atraso);
  };
  atrasada.cancel = () => clearTimeout(temporizador);
  return atrasada;
}

export function validarProduto({ titulo = "", preco = "", categoria = "", estoque = "", descricao = "", imagem = "" }, idioma = "pt-BR") {
  const mensagens = idioma === "pt-BR" ? {
    tituloMin: "Informe um nome com pelo menos 3 caracteres.", tituloMax: "O nome deve ter no máximo 100 caracteres.",
    preco: "Informe um preço numérico maior que zero.", categoria: "Informe a categoria.", categoriaMax: "A categoria deve ter no máximo 50 caracteres.",
    estoque: "O estoque deve ser um número inteiro igual ou maior que zero.", descricaoMin: "A descrição precisa de pelo menos 10 caracteres.",
    descricaoMax: "A descrição deve ter no máximo 500 caracteres.", imagem: "Informe uma URL válida começando com http:// ou https://.",
  } : {
    tituloMin: "Enter a name with at least 3 characters.", tituloMax: "The name must be at most 100 characters.",
    preco: "Enter a numeric price greater than zero.", categoria: "Enter a category.", categoriaMax: "The category must be at most 50 characters.",
    estoque: "Stock must be a whole number greater than or equal to zero.", descricaoMin: "The description must have at least 10 characters.",
    descricaoMax: "The description must be at most 500 characters.", imagem: "Enter a valid URL beginning with http:// or https://.",
  };
  const erros = {};
  const nome = String(titulo).trim();
  const grupo = String(categoria).trim();
  const texto = String(descricao).trim();
  const precoNumero = Number(preco);
  const estoqueNumero = Number(estoque);

  if (nome.length < 3) erros.titulo = mensagens.tituloMin;
  else if (nome.length > 100) erros.titulo = mensagens.tituloMax;

  if (preco === "" || !Number.isFinite(precoNumero) || precoNumero <= 0) {
    erros.preco = mensagens.preco;
  }

  if (!grupo) erros.categoria = mensagens.categoria;
  else if (grupo.length > 50) erros.categoria = mensagens.categoriaMax;

  if (estoque === "" || !Number.isInteger(estoqueNumero) || estoqueNumero < 0) {
    erros.estoque = mensagens.estoque;
  }

  if (texto.length < 10) erros.descricao = mensagens.descricaoMin;
  else if (texto.length > 500) erros.descricao = mensagens.descricaoMax;

  const url = String(imagem).trim();
  if (url) {
    try {
      const endereco = new URL(url);
      if (!["http:", "https:"].includes(endereco.protocol) || !endereco.hostname) throw new Error("URL inválida");
    } catch {
      erros.imagem = mensagens.imagem;
    }
  }
  return erros;
}

export function ordenarProdutos(produtos, ordem, obterValor = null) {
  if (!ordem) return [...produtos];
  const [campo, direcao] = ordem.split(":");
  const fator = direcao === "desc" ? -1 : 1;
  return [...produtos].sort((a, b) => {
    const valorA = obterValor ? obterValor(a, campo) : a[campo];
    const valorB = obterValor ? obterValor(b, campo) : b[campo];
    if (typeof valorA === "string" && typeof valorB === "string") {
      return valorA.localeCompare(valorB, "pt-BR") * fator;
    }
    return ((Number(valorA) || 0) - (Number(valorB) || 0)) * fator;
  });
}

export function calcularResumo(produtos, obterPreco = (produto) => Number(produto.price) || 0) {
  if (!produtos.length) return { quantidade: 0, media: 0, estoque: 0, maisCaro: null };
  const totalizador = produtos.reduce((acumulador, produto) => ({
    soma: acumulador.soma + (Number(obterPreco(produto)) || 0),
    estoque: acumulador.estoque + (Number(produto.stock) || 0),
    maisCaro: !acumulador.maisCaro || Number(obterPreco(produto)) > Number(obterPreco(acumulador.maisCaro))
      ? produto
      : acumulador.maisCaro,
  }), { soma: 0, estoque: 0, maisCaro: null });
  return {
    quantidade: produtos.length,
    media: totalizador.soma / produtos.length,
    estoque: totalizador.estoque,
    maisCaro: totalizador.maisCaro,
  };
}
