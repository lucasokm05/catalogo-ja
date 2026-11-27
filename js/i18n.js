const CHAVE_IDIOMA = "catalogo:idioma";
const IDIOMAS_VALIDOS = ["pt-BR", "en"];

const TEXTOS = {
  "pt-BR": {
    brandHome: "Catálogo Já - início", languageAria: "Selecionar idioma", summaryAria: "Resumo dos produtos", filtersAria: "Filtros do catálogo", paginationAria: "Navegação entre páginas", closeForm: "Fechar formulário", language: "Idioma", portuguese: "Português (Brasil)", english: "Inglês", currencyAria: "Selecionar moeda", currency: "Moeda", brazilianReal: "Real brasileiro (R$)", usDollar: "Dólar americano (US$)", priceLabelBRL: "Preço (R$)", priceLabelUSD: "Preço (US$)", priceInputHelp: "Informe o valor na moeda selecionada. A conversão é aplicada automaticamente.", brandSubtitle: "CONSULTA DE PRODUTOS",
    newProduct: "Novo produto", catalogEyebrow: "CATÁLOGO INTEGRADO A UMA API",
    headline: "Encontre o produto ideal.", intro: "Explore produtos, refine sua busca e gerencie sua própria lista.",
    apiBadge: "API DummyJSON", searchPlaceholder: "Buscar produto pelo nome...", search: "Buscar",
    source: "Origem", apiCatalog: "Catálogo da API", myProducts: "Meus produtos",
    category: "Categoria", allCategories: "Todas as categorias", sortBy: "Ordenar por",
    relevance: "Relevância", lowestPrice: "Menor preço", highestPrice: "Maior preço",
    nameAZ: "Nome (A–Z)", bestRating: "Melhor avaliação", favoritesOnly: "Somente favoritos",
    products: "Produtos", listSubtitleApi: "Resultados disponíveis no catálogo da API",
    listSubtitleLocal: "Produtos armazenados neste navegador", previous: "← Anterior", next: "Próxima →",
    page: "Página", foundOne: "produto encontrado", foundMany: "produtos encontrados",
    loading: "Carregando produtos...", loadingCatalog: "Carregando catálogo...", queryingApi: "Consultando a API de produtos",
    noProducts: "Nenhum produto encontrado", noMatches: "Nenhum produto corresponde aos filtros selecionados.",
    noProductsHint: "Tente remover um filtro ou alterar sua busca.", searchProducts: "Resultados da busca",
    itemsInPage: "Produtos nesta página", averagePrice: "Preço médio", unitsInStock: "Unidades em estoque", highestPriceCard: "Maior preço",
    lowStock: "Estoque baixo", units: "un.", unitsInStockText: "unidades em estoque", details: "Detalhes",
    addFavorite: "Adicionar aos favoritos", removeFavorite: "Remover dos favoritos", edit: "Editar produto", delete: "Excluir produto",
    noImage: "Sem imagem", imageUnavailable: "Imagem indisponível", noCategory: "Sem categoria",
    detailClose: "Fechar", outOfFive: "/ 5", stockLabel: "em estoque", descriptionUnavailable: "Descrição não disponível.",
    localManagement: "GERENCIAMENTO LOCAL", editProduct: "Editar produto", newProductTitle: "Novo produto",
    saveChanges: "Salvar alterações", saveProduct: "Salvar produto", productName: "Nome do produto", required: "*",
    priceLabel: "Preço (R$)", stock: "Estoque", categoryLabel: "Categoria", imageUrl: "URL da imagem", imageUrlPlaceholder: "https://exemplo.com/imagem.jpg",
    description: "Descrição", imagePlaceholder: "https://exemplo.com/imagem.jpg", requiredFields: "* Campos obrigatórios. Produtos criados ficam salvos neste navegador.",
    cancel: "Cancelar", save: "Salvar", closeForm: "Fechar formulário", footerProject: "Projeto final de JavaScript",
    demoData: "Dados de demonstração:", preparing: "Preparando catálogo...", categoriesError: "Não foi possível carregar as categorias:",
    productDeletedLocal: "Produto removido de Meus produtos.", productDeletedApi: "Exclusão simulada pela API e ocultada neste navegador.",
    deleteConfirm: "Deseja realmente excluir \"{name}\"?", deleteFailed: "Não foi possível excluir: {error}",
    savedLocalApiFail: "Produto salvo localmente; POST indisponível: {error}",
    createdProduct: "Produto criado! A API simulou o POST (id {id}); a cópia persistente está em Meus produtos.",
    updatedLocal: "Produto atualizado em Meus produtos.", updatedApi: "PUT confirmado; alteração simulada e mantida localmente neste navegador.",
    saveFailed: "Falha ao salvar: {error}", invalidProduct: "Produto não encontrado na página atual.",
    noDescriptionTranslation: "Item de demonstração da categoria {category}. Preço, avaliação e estoque são informações ilustrativas fornecidas pela API.",
    networkError: "Falha de conexão com a API. Verifique a internet e tente novamente.", invalidJson: "A API retornou uma resposta que não contém JSON válido.", invalidProducts: "Formato inesperado: a API não retornou uma lista de produtos e um total válido.", invalidCategories: "Formato inesperado na lista de categorias.", httpError: "A API respondeu com erro HTTP {status}.", apiError: "Ocorreu um erro ao carregar o catálogo.", searchApiHint: "A busca considera os nomes em português e no idioma original da API.",
    pageCounter: "Página {page} de {pages}", productsCounterOne: "produto", productsCounterMany: "produtos",
    validationTitleMin: "Informe um nome com pelo menos 3 caracteres.", validationTitleMax: "O nome deve ter no máximo 100 caracteres.",
    validationPrice: "Informe um preço numérico maior que zero.", validationCategory: "Informe a categoria.", validationCategoryMax: "A categoria deve ter no máximo 50 caracteres.",
    validationStock: "O estoque deve ser um número inteiro igual ou maior que zero.", validationDescriptionMin: "A descrição precisa de pelo menos 10 caracteres.",
    validationDescriptionMax: "A descrição deve ter no máximo 500 caracteres.", validationImage: "Informe uma URL válida começando com http:// ou https://.",
  },
  en: {
    brandHome: "Catálogo Já - home", languageAria: "Select language", summaryAria: "Product summary", filtersAria: "Catalog filters", paginationAria: "Page navigation", closeForm: "Close form", language: "Language", portuguese: "Português (Brasil)", english: "English", currencyAria: "Select currency", currency: "Currency", brazilianReal: "Brazilian real (BRL)", usDollar: "US dollar (USD)", priceLabelBRL: "Price (R$)", priceLabelUSD: "Price (US$)", priceInputHelp: "Enter the value in the selected currency. Conversion is applied automatically.", brandSubtitle: "PRODUCT CATALOG",
    newProduct: "New product", catalogEyebrow: "API-INTEGRATED CATALOG", headline: "Find the ideal product.",
    intro: "Explore products, refine your search, and manage your own list.", apiBadge: "DummyJSON API",
    searchPlaceholder: "Search products by name...", search: "Search", source: "Source", apiCatalog: "API catalog",
    myProducts: "My products", category: "Category", allCategories: "All categories", sortBy: "Sort by",
    relevance: "Relevance", lowestPrice: "Lowest price", highestPrice: "Highest price", nameAZ: "Name (A–Z)",
    bestRating: "Best rating", favoritesOnly: "Favorites only", products: "Products", listSubtitleApi: "Results available in the API catalog",
    listSubtitleLocal: "Products stored in this browser", previous: "← Previous", next: "Next →", page: "Page",
    foundOne: "product found", foundMany: "products found", loading: "Loading products...", loadingCatalog: "Loading catalog...",
    queryingApi: "Querying the products API", noProducts: "No products found", noMatches: "No products match the selected filters.",
    noProductsHint: "Try removing a filter or changing your search.", searchProducts: "Search results", itemsInPage: "Products on this page",
    averagePrice: "Average price", unitsInStock: "Units in stock", highestPriceCard: "Highest price", lowStock: "Low stock",
    units: "units", unitsInStockText: "units in stock", details: "Details", addFavorite: "Add to favorites", removeFavorite: "Remove from favorites",
    edit: "Edit product", delete: "Delete product", noImage: "No image", imageUnavailable: "Image unavailable", noCategory: "No category",
    detailClose: "Close", outOfFive: "/ 5", stockLabel: "in stock", descriptionUnavailable: "Description unavailable.",
    localManagement: "LOCAL MANAGEMENT", editProduct: "Edit product", newProductTitle: "New product", saveChanges: "Save changes",
    saveProduct: "Save product", productName: "Product name", required: "*", priceLabel: "Price (R$)", stock: "Stock",
    categoryLabel: "Category", imageUrl: "Image URL", description: "Description", imagePlaceholder: "https://example.com/image.jpg",
    requiredFields: "* Required fields. Created products are saved in this browser.", cancel: "Cancel", save: "Save", closeForm: "Close form",
    footerProject: "JavaScript final project", demoData: "Demo data:", preparing: "Preparing catalog...", categoriesError: "Could not load categories:",
    productDeletedLocal: "Product removed from My products.", productDeletedApi: "API deletion simulated and hidden in this browser.",
    deleteConfirm: "Are you sure you want to delete \"{name}\"?", deleteFailed: "Could not delete: {error}",
    savedLocalApiFail: "Product saved locally; POST unavailable: {error}",
    createdProduct: "Product created! The API simulated the POST (id {id}); the persistent copy is in My products.",
    updatedLocal: "Product updated in My products.", updatedApi: "PUT confirmed; update simulated and stored locally in this browser.",
    saveFailed: "Save failed: {error}", invalidProduct: "Product not found on the current page.",
    noDescriptionTranslation: "Demo item in the {category} category. Price, rating, and stock are illustrative data supplied by the API.",
    networkError: "Could not connect to the API. Check your internet connection and try again.", invalidJson: "The API returned a response that is not valid JSON.", invalidProducts: "Unexpected response: the API did not return a valid product list and total.", invalidCategories: "Unexpected category list format.", httpError: "The API returned HTTP error {status}.", apiError: "An error occurred while loading the catalog.", searchApiHint: "Search includes Portuguese names and the API's original language.",
    pageCounter: "Page {page} of {pages}", productsCounterOne: "product", productsCounterMany: "products",
    validationTitleMin: "Enter a name with at least 3 characters.", validationTitleMax: "The name must be at most 100 characters.",
    validationPrice: "Enter a numeric price greater than zero.", validationCategory: "Enter a category.", validationCategoryMax: "The category must be at most 50 characters.",
    validationStock: "Stock must be a whole number greater than or equal to zero.", validationDescriptionMin: "The description must have at least 10 characters.",
    validationDescriptionMax: "The description must be at most 500 characters.", validationImage: "Enter a valid URL beginning with http:// or https://.",
  },
};

const CATEGORIAS = {
  beauty: "Beleza", fragrances: "Fragrâncias", furniture: "Móveis", groceries: "Mercearia",
  "home-decoration": "Decoração", "kitchen-accessories": "Acessórios de cozinha", laptops: "Notebooks",
  "mens-shirts": "Camisas masculinas", "mens-shoes": "Calçados masculinos", "mens-watches": "Relógios masculinos",
  "mobile-accessories": "Acessórios para celular", motorcycle: "Motocicletas", "skin-care": "Cuidados com a pele",
  smartphones: "Celulares", "sports-accessories": "Acessórios esportivos", sunglasses: "Óculos de sol", tablets: "Tablets",
  tops: "Blusas", vehicle: "Veículos", "womens-bags": "Bolsas femininas", "womens-dresses": "Vestidos femininos",
  "womens-jewellery": "Joias femininas", "womens-shoes": "Calçados femininos", "womens-watches": "Relógios femininos",
};

const NOMES = {
  "essence mascara lash princess": "Máscara de cílios Lash Princess — Essence",
  "eyeshadow palette with mirror": "Paleta de sombras com espelho",
  "powder canister": "Pó compacto",
  "red lipstick": "Batom vermelho",
  "red nail polish": "Esmalte vermelho",
  "calvin klein ck one": "Perfume CK One — Calvin Klein",
  "chanel coco noir eau de": "Perfume Coco Noir — Chanel",
  "dior j'adore": "Perfume J'adore — Dior",
  "dolce shine eau de": "Perfume Dolce Shine — Dolce & Gabbana",
  "gucci bloom eau de": "Perfume Bloom — Gucci",
  "annibale colombo bed": "Cama Annibale Colombo",
  "annibale colombo sofa": "Sofá Annibale Colombo",
  "bedside table african cherry": "Mesa de cabeceira em cerejeira africana",
  "knoll saarinen executive conference chair": "Cadeira executiva para conferência Saarinen — Knoll",
  "wooden bathroom sink with mirror": "Pia de banheiro de madeira com espelho",
  apple: "Maçã", "beef steak": "Bife de carne bovina", "cat food": "Ração para gatos",
  "chicken meat": "Carne de frango", "cooking oil": "Óleo de cozinha", cucumber: "Pepino",
  "dog food": "Ração para cães", eggs: "Ovos", "fish steak": "Filé de peixe", "green bell pepper": "Pimentão verde",
  "ice cream": "Sorvete", juice: "Suco", kiwi: "Kiwi", lemon: "Limão", milk: "Leite",
  "mirchi powder": "Pimenta em pó", mulberry: "Amora", "nescafe coffee": "Café Nescafé",
  orange: "Laranja", potatoes: "Batatas", "protein powder": "Proteína em pó", "red onions": "Cebolas roxas",
  rice: "Arroz", "soft drinks": "Refrigerantes", strawberry: "Morango", "tissue paper box": "Caixa de lenços de papel",
  water: "Água", sugar: "Açúcar", tomato: "Tomate", yogurt: "Iogurte",
  "apple juice": "Suco de maçã", "orange juice": "Suco de laranja", "green tea": "Chá verde",
  "olive oil": "Azeite de oliva", "almond milk": "Leite de amêndoas", "whole wheat bread": "Pão integral",
  "black aluminium cup": "Copo de alumínio preto", "black whisk": "Batedor preto",
  "boxed blender": "Liquidificador com embalagem", "electric stove": "Fogão elétrico",
  "hand blender": "Liquidificador portátil", "ice cube tray": "Forma para gelo",
  "kitchen sieve": "Peneira de cozinha", "lunch box": "Marmita", "microwave oven": "Forno micro-ondas",
  "grater black": "Ralador preto", "spice rack": "Porta-temperos", "wooden rolling pin": "Rolo de madeira para massas",
  "yellow peeler": "Descascador amarelo", "apple airpods": "Fones de ouvido sem fio Apple AirPods",
  "selfie lamp with iphone": "Luminária para selfies compatível com iPhone",
  "tv studio camera pedestal": "Suporte de câmera para estúdio de TV",
  "puma future rider trainers": "Tênis Puma Future Rider", "huawei matebook x pro": "Notebook Huawei MateBook X Pro",
  "vaseline men body and face lotion": "Loção Vaseline para corpo e rosto masculino",
  "classic sun glasses": "Óculos de sol clássicos", "black sun glasses": "Óculos de sol pretos",
  "white faux leather backpack": "Mochila branca de couro sintético", "dress pea": "Vestido com estampa de ervilhas",
  "iwc ingenieur automatic steel": "Relógio IWC Ingenieur automático em aço",
  "blue women's handbag": "Bolsa feminina azul", "watch gold for women": "Relógio feminino dourado",
  "basketball": "Bola de basquete", "cricket ball": "Bola de críquete", "cricket bat": "Taco de críquete",
  "cricket helmet": "Capacete de críquete", "golf ball": "Bola de golfe", "iron golf": "Taco de golfe",
  "metal baseball bat": "Taco de beisebol de metal", "tennis ball": "Bola de tênis",
  "tennis racket": "Raquete de tênis", volleyball: "Bola de vôlei",
  "red tongs": "Pegador de cozinha vermelho", "man plaid shirt": "Camisa xadrez masculina",
  "apple magsafe battery pack": "Bateria externa MagSafe da Apple", "short frock": "Vestido curto",
  "black & brown slipper": "Chinelo preto e marrom", "apple iphone charger": "Carregador Apple para iPhone",
};

const DESCRICOES = {
  "red onions": "Cebolas roxas saborosas e aromáticas, perfeitas para realçar o sabor de pratos salgados.",
  water: "Água mineral engarrafada, pura e refrescante, essencial para manter a hidratação ao longo do dia.",
  rice: "Arroz de alta qualidade, alimento básico em diversas culinárias e acompanhamento versátil para muitas refeições.",
  potatoes: "Batatas versáteis, ideais para assar, preparar purês ou servir como acompanhamento.",
  cucumber: "Pepinos crocantes e refrescantes, ideais para saladas, lanches ou acompanhamentos leves.",
  "cooking oil": "Óleo de cozinha versátil, adequado para frituras, refogados e diferentes preparações culinárias.",
  "green bell pepper": "Pimentão verde fresco, ideal para saladas, refogados e diversas receitas.",
  strawberry: "Morangos doces e suculentos, ótimos para lanches, sobremesas ou vitaminas.",
  mulberry: "Amoras doces e suculentas, perfeitas para consumir frescas ou acrescentar a sobremesas e cereais.",
  "nescafe coffee": "Café Nescafé de qualidade, disponível em diferentes misturas para uma bebida encorpada e saborosa.",
  "protein powder": "Suplemento em pó rico em proteínas, indicado para complementar a alimentação.",
  "soft drinks": "Bebidas gaseificadas de diversos sabores, ideais para servir bem geladas.",
  "tissue paper box": "Caixa de lenços de papel macios e absorventes para o uso cotidiano.",
};

const PALAVRAS = {
  apple: "maçã", beef: "carne bovina", steak: "bife", cat: "gato", chicken: "frango", meat: "carne",
  cooking: "cozinha", oil: "óleo", cucumber: "pepino", dog: "cão", food: "ração", eggs: "ovos", egg: "ovo",
  fish: "peixe", green: "verde", bell: "doce", pepper: "pimentão", ice: "gelado", cream: "creme", juice: "suco",
  kiwi: "kiwi", lemon: "limão", milk: "leite", powder: "pó", mulberry: "amora", coffee: "café", orange: "laranja",
  potatoes: "batatas", potato: "batata", protein: "proteína", red: "vermelho", onions: "cebolas", onion: "cebola",
  rice: "arroz", soft: "refrigerantes", drinks: "bebidas", strawberry: "morango", sugar: "açúcar", tomato: "tomate",
  water: "água", yogurt: "iogurte", tissue: "lenços", paper: "papel", box: "caixa", wooden: "de madeira",
  bathroom: "banheiro", sink: "pia", mirror: "espelho", chair: "cadeira", table: "mesa", bed: "cama", sofa: "sofá",
  shirt: "camisa", shirts: "camisas", dress: "vestido", dresses: "vestidos", shoes: "calçados", shoe: "calçado",
  watch: "relógio", watches: "relógios", bag: "bolsa", bags: "bolsas", wallet: "carteira", sunglasses: "óculos de sol",
  laptop: "notebook", laptops: "notebooks", smartphone: "celular", smartphones: "celulares", phone: "telefone",
  tablet: "tablet", tablets: "tablets", case: "capa", charger: "carregador", wireless: "sem fio", headphones: "fones de ouvido",
  keyboard: "teclado", mouse: "mouse", monitor: "monitor", speaker: "alto-falante", camera: "câmera", black: "preto",
  white: "branco", blue: "azul", pink: "rosa", yellow: "amarelo", brown: "marrom", purple: "roxo", silver: "prata",
  gold: "dourado", leather: "couro", floral: "floral", cotton: "algodão", casual: "casual", classic: "clássico",
  premium: "premium", executive: "executiva", conference: "conferência", bedside: "de cabeceira", african: "africana",
  cherry: "cerejeira", wooden: "de madeira", portable: "portátil", digital: "digital", smart: "inteligente",
  bottle: "garrafa", pack: "pacote", set: "conjunto", assorted: "sortido", fresh: "fresco", organic: "orgânico",
  wall: "parede", art: "arte", decoration: "decoração", vase: "vaso", plant: "planta", candle: "vela", clock: "relógio",
  carpet: "tapete", rug: "tapete", curtain: "cortina", cushion: "almofada", pillow: "travesseiro", blanket: "manta",
  lamp: "luminária", sculpture: "escultura", frame: "moldura", shelf: "prateleira", organizer: "organizador",
  holder: "suporte", tray: "bandeja", basket: "cesta", storage: "armazenamento", collapsible: "dobrável",
  knife: "faca", knives: "facas", cutting: "corte", board: "tábua", utensil: "utensílio", utensils: "utensílios",
  spatula: "espátula", pan: "frigideira", frying: "fritura", pot: "panela", kettle: "chaleira", toaster: "torradeira",
  blender: "liquidificador", mixer: "batedeira", jar: "pote", glass: "copo", mug: "caneca", cup: "xícara", plate: "prato",
  bowl: "tigela", dish: "louça", rack: "escorredor", container: "recipiente", measuring: "medidor", spoon: "colher",
  fork: "garfo", dinner: "jantar", dispenser: "dispenser", grinder: "moedor", peeler: "descascador", grater: "ralador",
  colander: "escorredor", tongs: "pegador", whisk: "batedor", running: "corrida", sport: "esportivo", sports: "esportivos",
  maxi: "longo", mini: "curto", elegant: "elegante", slim: "ajustado", fit: "modelagem", polo: "polo", denim: "jeans",
  formal: "social", printed: "estampado", solid: "liso", striped: "listrado", short: "curto", sleeve: "manga",
  sleeves: "mangas", long: "longo", silk: "seda", mesh: "tela", ribbed: "canelado", knitted: "tricotado",
  cotton: "algodão", casual: "casual", classic: "clássico", lightweight: "leve", durable: "resistente", waterproof: "à prova d'água",
  protective: "protetor", protector: "protetor", charger: "carregador", cable: "cabo", stand: "suporte", screen: "tela",
  protector: "protetor", cover: "capa", case: "capa", "men's": "masculino", womens: "feminino", "women's": "feminino",
  men: "masculino", women: "feminino", baby: "bebê", kids: "infantil", children: "infantil", girl: "menina", boy: "menino",
  gold: "dourado", sterling: "prata de lei", stainless: "inox", steel: "aço", chain: "corrente", pendant: "pingente",
  necklace: "colar", earrings: "brincos", bracelet: "pulseira", ring: "anel", jewelry: "joia", jewellery: "joias",
  gemstone: "pedra preciosa", pearl: "pérola", beaded: "com contas", leather: "couro", suede: "camurça", canvas: "lona",
  high: "alto", low: "baixo", ankle: "tornozelo", heel: "salto", heels: "saltos", sandals: "sandálias", sandal: "sandália",
  boots: "botas", sneakers: "tênis", sneaker: "tênis", loafers: "mocassins", slippers: "chinelos", flip: "chinelo",
  flops: "de dedo", genuine: "legítimo", premium: "premium", deluxe: "luxo", edition: "edição", collection: "coleção",
  classic: "clássico", modern: "moderno", trendy: "moderno", stylish: "estiloso", comfortable: "confortável", soft: "macio",
  round: "redondo", square: "quadrado", rectangular: "retangular", adjustable: "ajustável", ergonomic: "ergonômico",
  rechargeable: "recarregável", portable: "portátil", waterproof: "à prova d'água", wireless: "sem fio",
  boxed: "embalado", electric: "elétrico", stove: "fogão", hand: "manual", cube: "gelo", sieve: "peneira",
  lunch: "almoço", microwave: "micro-ondas", oven: "forno", slotted: "vazada", turner: "espátula",
  spice: "tempero", rack: "suporte", rolling: "de massa", pin: "rolo", peeler: "descascador",
  selfie: "selfie", lamp: "luminária", iphone: "iPhone", pedestal: "suporte", studio: "estúdio", tv: "TV",
  trainer: "tênis", trainers: "tênis", faux: "sintético", backpack: "mochila", basketball: "basquete",
  cricket: "críquete", ball: "bola", bat: "taco", helmet: "capacete", golf: "golfe", iron: "ferro",
  baseball: "beisebol", racket: "raquete", volleyball: "vôlei", handbag: "bolsa", sunglasses: "óculos de sol",
  pea: "ervilha", women: "mulheres", watch: "relógio", watches: "relógios", for: "para", with: "com", and: "e",
  of: "de", body: "corpo", face: "rosto", lotion: "loção", automatic: "automático", steel: "aço",
  tongs: "pegador", plaid: "xadrez", man: "masculino", frock: "vestido", slipper: "chinelo", battery: "bateria",
  grey: "cinza", gray: "cinza", white: "branco", bag: "bolsa", backpack: "mochila", leather: "couro",
  cup: "copo", aluminium: "alumínio", aluminum: "alumínio", whisk: "batedor", blender: "liquidificador",
  appliance: "eletrodoméstico", appliances: "eletrodomésticos", fruit: "fruta", vegetable: "legume", vegetables: "legumes",
  practical: "prático", stylish: "elegante", modern: "moderno", retro: "retrô", design: "design",
  long: "longo", lasting: "duradouro", durable: "resistente", adjustable: "ajustável", high: "alta",
  performance: "desempenho", screen: "tela", plus: "Plus", automatic: "automático", gold: "dourado",
};

const DESCRICAO_PADRAO = "Produto de demonstração da categoria {category}. Os preços, avaliações e níveis de estoque são dados ilustrativos fornecidos pela API.";

function normalizar(valor) {
  return String(valor ?? "").trim().toLocaleLowerCase("en-US").replace(/[’']/g, "'").replace(/\s+/g, " ");
}

let idiomaAtual = (() => {
  try {
    const salvo = globalThis.localStorage?.getItem(CHAVE_IDIOMA);
    return IDIOMAS_VALIDOS.includes(salvo) ? salvo : "pt-BR";
  } catch {
    return "pt-BR";
  }
})();

export function obterIdioma() { return idiomaAtual; }

export function definirIdioma(idioma) {
  idiomaAtual = IDIOMAS_VALIDOS.includes(idioma) ? idioma : "pt-BR";
  try { globalThis.localStorage?.setItem(CHAVE_IDIOMA, idiomaAtual); } catch {  }
  return idiomaAtual;
}

export function texto(chave, variaveis = {}, idioma = idiomaAtual) {
  let frase = TEXTOS[idioma]?.[chave] ?? TEXTOS["pt-BR"][chave] ?? chave;
  Object.entries(variaveis).forEach(([nome, valor]) => { frase = frase.replaceAll(`{${nome}}`, String(valor)); });
  return frase;
}

export function aplicarTextos(idioma = idiomaAtual) {
  document.documentElement.lang = idioma;
  document.title = idioma === "pt-BR" ? "Catálogo Já | Catálogo de produtos" : "Catálogo Já | Product catalog";
  document.querySelectorAll("[data-i18n]").forEach((elemento) => {
    elemento.textContent = texto(elemento.dataset.i18n, {}, idioma);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((elemento) => {
    elemento.placeholder = texto(elemento.dataset.i18nPlaceholder, {}, idioma);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((elemento) => {
    elemento.setAttribute("aria-label", texto(elemento.dataset.i18nAriaLabel, {}, idioma));
  });
}

export function traduzirCategoria(categoria, idioma = idiomaAtual) {
  if (!categoria) return texto("noCategory", {}, idioma);
  if (idioma !== "pt-BR") return String(categoria).replaceAll("-", " ");
  return CATEGORIAS[categoria] ?? String(categoria).replaceAll("-", " ");
}

export function categoriaParaSlug(categoria, idioma = idiomaAtual) {
  const valor = normalizar(categoria).replaceAll(" ", "-");
  if (Object.hasOwn(CATEGORIAS, valor)) return valor;
  if (idioma === "pt-BR") {
    const entrada = Object.entries(CATEGORIAS).find(([, traducao]) => normalizar(traducao) === normalizar(categoria));
    if (entrada) return entrada[0];
  }
  return String(categoria ?? "").trim();
}

export function traduzirTitulo(titulo, idioma = idiomaAtual) {
  const original = String(titulo ?? "");
  if (idioma !== "pt-BR" || !original) return original;
  const chave = normalizar(original);
  if (NOMES[chave]) return NOMES[chave];

  const palavras = original.match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)?|[^\p{L}\p{N}]+/gu) || [original];
  return palavras.map((parte) => {
    const substituta = PALAVRAS[normalizar(parte)];
    if (!substituta) return parte;
    if (/^[A-Z]/.test(parte) && substituta.length) return substituta.charAt(0).toLocaleUpperCase("pt-BR") + substituta.slice(1);
    return substituta;
  }).join("");
}

export function traduzirProduto(produto, idioma = idiomaAtual) {
  if (!produto) return produto;
  if (idioma !== "pt-BR") return { ...produto };
  const titulo = traduzirTitulo(produto.title, idioma);
  const categoria = traduzirCategoria(produto.category, idioma);
  const descricaoOriginal = String(produto.description ?? "");
  const chave = normalizar(produto.title);
  const ehProdutoLocal = Number(produto.id) > 1_000_000_000_000;
  const descricao = DESCRICOES[chave]
    || (ehProdutoLocal ? descricaoOriginal : DESCRICAO_PADRAO.replace("{category}", categoria.toLocaleLowerCase("pt-BR")));
  return { ...produto, title: titulo, category: categoria, description: descricao };
}
