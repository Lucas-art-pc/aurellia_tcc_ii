(function () {
  "use strict";

  const STORAGE_KEY = "aureliaProducts";
  const ACTIVITY_KEY = "aureliaProductActivity";
  const DELETED_SEEDS_KEY = "aureliaDeletedSeedProducts";
  const RETIRED_SEED_PRODUCT_IDS = new Set(["ane-3"]);
  const ARCHIVED_ALLIANCE_PRODUCTS_KEY = "aureliaArchivedAllianceProducts";
  const STOREFRONT_CONTENT_VERSION_KEY = "aureliaStorefrontContentVersion";
  const STOREFRONT_CONTENT_VERSION = "local-images-featured-arrivals-v2";

  const initialProducts = [
    { id: "ane-1", category: "aneis", subcategory: "solitarios", name: "Anel Solitário Êterea", price: 389, promotionalPrice: 289, tag: "", images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80"], active: true, featured: true, model: "Êterea", shortDescription: "Solitário com brilho discreto para uso diário.", description: "Premium em design com acabamento delicado.", material: "Ouro 18k", color: "Champagne", stone: "Diamante", size: "17", specs: { Material: "Ouro 18k", Cor: "Champagne", Pedra: "Diamante", Tamanho: "17" }, createdAt: "2026-01-01T12:00:00.000Z", updatedAt: "2026-01-01T12:00:00.000Z" },
    { id: "ane-2", category: "aneis", subcategory: "noivado", name: "Anel Maxi Champagne", price: 319, promotionalPrice: null, tag: "", images: ["https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80"], active: true, featured: false, model: "Maxi Champagne", shortDescription: "Modelo moderno para quem gosta de presença e elegância.", description: "Aparência sofisticada e construído para durar.", material: "Prata 925", color: "Champagne", stone: "Zircônia", size: "18", specs: { Material: "Prata 925", Cor: "Champagne", Pedra: "Zircônia", Tamanho: "18" }, createdAt: "2026-01-05T12:00:00.000Z", updatedAt: "2026-01-05T12:00:00.000Z" },
    { id: "ane-3", category: "aneis", subcategory: "prata", name: "Anel Nobre Prata", price: 259, promotionalPrice: 219, tag: "", images: ["https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80"], active: true, featured: false, model: "Nobre", shortDescription: "Anel com visual clean e sofisticado.", description: "Peça ideal para compor com outros acessórios.", material: "Prata 925", color: "Prata", stone: "Zircônia", size: "16", specs: { Material: "Prata 925", Cor: "Prata", Pedra: "Zircônia", Tamanho: "16" }, createdAt: "2026-01-12T12:00:00.000Z", updatedAt: "2026-01-12T12:00:00.000Z" },
    { id: "brin-1", category: "brincos", subcategory: "delicados", name: "Brinco Gota d'Ouro", price: 259, promotionalPrice: 199, tag: "", images: ["https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=900&q=80"], active: true, featured: true, model: "Gota d'Ouro", shortDescription: "Brinco delicado para compor com o look do dia.", description: "Elegância leve com acabamento clássico.", material: "Ouro 18k", color: "Dourado", stone: "Zircônia", size: "Único", specs: { Material: "Ouro 18k", Cor: "Dourado", Pedra: "Zircônia", Tamanho: "Único" }, createdAt: "2026-01-02T12:00:00.000Z", updatedAt: "2026-01-02T12:00:00.000Z" },
    { id: "brin-2", category: "brincos", subcategory: "argolas", name: "Argola Lumière", price: 289, promotionalPrice: 229, tag: "", images: ["https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=80"], active: true, featured: false, model: "Lumière", shortDescription: "Argola moderna com brilho diferenciado.", description: "Peça versátil com visual sofisticado.", material: "Prata 925", color: "Prata", stone: "Zircônia", size: "Único", specs: { Material: "Prata 925", Cor: "Prata", Pedra: "Zircônia", Tamanho: "Único" }, createdAt: "2026-01-06T12:00:00.000Z", updatedAt: "2026-01-06T12:00:00.000Z" },
    { id: "brin-3", category: "brincos", subcategory: "pedras", name: "Brinco Sol Nascente", price: 299, promotionalPrice: null, tag: "", images: ["https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80"], active: true, featured: false, model: "Sol Nascente", shortDescription: "Brinco com pedra central e acabamento moderno.", description: "Visual com presença para ocasiões especiais.", material: "Ouro 18k", color: "Dourado", stone: "Cristal", size: "Único", specs: { Material: "Ouro 18k", Cor: "Dourado", Pedra: "Cristal", Tamanho: "Único" }, createdAt: "2026-01-20T12:00:00.000Z", updatedAt: "2026-01-20T12:00:00.000Z" },
    { id: "col-1", category: "colares", subcategory: "pingentes", name: "Colar Constelação", price: 349, promotionalPrice: null, tag: "", images: ["https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80"], active: true, featured: true, model: "Constelação", shortDescription: "Pingente leve com visual premium.", description: "Peça forjada para valorizar o visual do dia a dia.", material: "Ouro 18k", color: "Dourado", stone: "Diamante", size: "40 cm", specs: { Material: "Ouro 18k", Cor: "Dourado", Pedra: "Diamante", Tamanho: "40 cm" }, createdAt: "2026-01-03T12:00:00.000Z", updatedAt: "2026-01-03T12:00:00.000Z" },
    { id: "col-2", category: "colares", subcategory: "chokers", name: "Choker Glow", price: 259, promotionalPrice: null, tag: "", images: ["https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80"], active: true, featured: false, model: "Glow", shortDescription: "Modelo contemporâneo para looks elegantes.", description: "Uma escolha refinada para compor com tecidos e cortes bem elaborados.", material: "Prata 925", color: "Prata", stone: "Zircônia", size: "42 cm", specs: { Material: "Prata 925", Cor: "Prata", Pedra: "Zircônia", Tamanho: "42 cm" }, createdAt: "2026-01-07T12:00:00.000Z", updatedAt: "2026-01-07T12:00:00.000Z" },
    { id: "pul-1", category: "pulseiras", subcategory: "delicadas", name: "Pulseira Riviera", price: 329, promotionalPrice: 269, tag: "", images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80"], active: true, featured: true, model: "Riviera", shortDescription: "Pulseira delicada para uso casual e sofisticado.", description: "Ajuste leve e visual elegante para todos os dias.", material: "Prata 925", color: "Prata", stone: "Zircônia", size: "16 cm", specs: { Material: "Prata 925", Cor: "Prata", Pedra: "Zircônia", Tamanho: "16 cm" }, createdAt: "2026-01-04T12:00:00.000Z", updatedAt: "2026-01-04T12:00:00.000Z" },
    { id: "pul-2", category: "pulseiras", subcategory: "materiais", name: "Bracelete Reine", price: 449, promotionalPrice: 379, tag: "", images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80"], active: true, featured: false, model: "Reine", shortDescription: "Bracelete em peça marcante para compor com looks de noite.", description: "Construído para quem busca presença e sofisticação.", material: "Ouro 18k", color: "Dourado", stone: "Cristal", size: "18 cm", specs: { Material: "Ouro 18k", Cor: "Dourado", Pedra: "Cristal", Tamanho: "18 cm" }, createdAt: "2026-01-08T12:00:00.000Z", updatedAt: "2026-01-08T12:00:00.000Z" },
    { id: "pul-3", category: "pulseiras", subcategory: "pedras", name: "Pulseira Aster", price: 318, promotionalPrice: null, tag: "", images: ["https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80"], active: true, featured: false, model: "Aster", shortDescription: "Pulseira com brilho marcante e visual clean.", description: "Um acessório ideal para uso do dia a dia com toque premium.", material: "Prata 925", color: "Rosa", stone: "Cristal", size: "17 cm", specs: { Material: "Prata 925", Cor: "Rosa", Pedra: "Cristal", Tamanho: "17 cm" }, createdAt: "2026-01-24T12:00:00.000Z", updatedAt: "2026-01-24T12:00:00.000Z" }
  ];

  function createSampleProduct(id, category, subcategory, name, price, promotionalPrice, image, shortDescription, material, color, stone, size, date) {
    return {
      id, category, subcategory, name, model: name, price, promotionalPrice, tag: "",
      images: [image], active: true, featured: false, newArrival: false,
      shortDescription, description: shortDescription,
      material, color, stone, size,
      specs: { Material: material, Cor: color, Pedra: stone, Tamanho: size },
      createdAt: date, updatedAt: date
    };
  }

  initialProducts.push(
    createSampleProduct("ane-4", "aneis", "ouro", "Anel Aurora Dourada", 349, 299, "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80", "Anel dourado de linhas suaves e brilho discreto.", "Ouro 18k", "Dourado", "Cristal", "16", "2026-02-02T12:00:00.000Z"),
    createSampleProduct("ane-5", "aneis", "pedras", "Anel Coração", 429, null, "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80", "Uma composição delicada para usar sozinha ou em conjunto.", "Ouro 18k", "Champagne", "Zircônia", "17", "2026-02-04T12:00:00.000Z"),
    createSampleProduct("ane-6", "aneis", "pedras", "Anel Prisma", 319, 279, "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80", "Pedra em destaque em um design contemporâneo.", "Prata 925", "Prata", "Cristal", "19", "2026-02-06T12:00:00.000Z"),
    createSampleProduct("ane-7", "aneis", "ouro", "Anel Linhas", 250, null, "images/anel linhas.jpg", "Anel dourado de linhas cruzadas com detalhes delicados.", "Ouro 18k", "Dourado", "Zircônia", "16", "2026-11-06T12:00:00.000Z"),
    createSampleProduct("ane-8", "aneis", "prata", "Anel Maçã", 250, null, "images/anel maca.jpg", "Anel de prata com detalhe escultural e acabamento polido.", "Prata 925", "Prata", "Sem pedra", "16", "2026-11-06T12:00:00.000Z"),

    createSampleProduct("brin-4", "brincos", "argolas", "Argola Celeste", 279, null, "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=80", "Argola versátil com acabamento dourado polido.", "Ouro 18k", "Dourado", "Sem pedra", "Único", "2026-02-01T12:00:00.000Z"),
    createSampleProduct("brin-5", "brincos", "pontos-de-luz", "Ponto de Luz Íris", 219, 189, "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=900&q=80", "Brinco pequeno com brilho delicado para qualquer ocasião.", "Prata 925", "Prata", "Zircônia", "Único", "2026-02-03T12:00:00.000Z"),
    createSampleProduct("brin-6", "brincos", "perolas", "Brinco Pérola Serena", 299, null, "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80", "Pérolas em uma composição clássica e atemporal.", "Ouro 18k", "Champagne", "Pérola", "Único", "2026-02-05T12:00:00.000Z"),
    createSampleProduct("brin-7", "brincos", "pedras", "Brinco Virginia", 60, null, "images/brinco inspiração virginia.jpg", "Brinco delicado com duas pedras brilhantes em composição elegante.", "Não informado", "Dourado", "Não informado", "Único", "2026-11-06T12:00:00.000Z"),

    createSampleProduct("col-3", "colares", "delicados", "Colar Lua Dourada", 319, 279, "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80", "Colar delicado com um ponto de luz central.", "Ouro 18k", "Dourado", "Cristal", "45 cm", "2026-02-02T12:00:00.000Z"),
    createSampleProduct("col-4", "colares", "chokers", "Choker Aurora", 289, null, "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80", "Modelo curto e moderno para compor diferentes camadas.", "Prata 925", "Prata", "Zircônia", "40 cm", "2026-02-04T12:00:00.000Z"),
    createSampleProduct("col-5", "colares", "perolas", "Colar Pérola Maré", 369, null, "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80", "Pérola delicada em uma peça elegante para presentear.", "Ouro 18k", "Champagne", "Pérola", "50 cm", "2026-02-06T12:00:00.000Z"),
    createSampleProduct("col-6", "colares", "pedras", "Colar Estrela do Norte", 399, 349, "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80", "Pedra colorida em um pingente de inspiração celestial.", "Prata 925", "Prata", "Cristal", "45 cm", "2026-02-08T12:00:00.000Z"),
    createSampleProduct("col-7", "colares", "pingentes", "Colar Nossa Senhora", 40, null, "images/colar nossa senhora.jpg", "Colar dourado com pingente de Nossa Senhora.", "Dourado", "Dourado", "Zircônia", "Único", "2026-11-06T12:00:00.000Z"),

    createSampleProduct("pul-4", "pulseiras", "materiais", "Pulseira Elos de Luz", 359, 319, "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80", "Elos delicados com acabamento dourado para combinar com tudo.", "Ouro 18k", "Dourado", "Zircônia", "18 cm", "2026-02-01T12:00:00.000Z"),
    createSampleProduct("pul-5", "pulseiras", "pingentes", "Pulseira Pérola Maré", 339, null, "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80", "Pulseira com pérolas para um toque clássico e leve.", "Prata 925", "Prata", "Pérola", "17 cm", "2026-02-03T12:00:00.000Z"),
    createSampleProduct("pul-6", "pulseiras", "delicadas", "Bracelete Brisa", 389, null, "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80", "Bracelete minimalista com linhas delicadas.", "Prata 925", "Rosé", "Sem pedra", "18 cm", "2026-02-05T12:00:00.000Z"),
    createSampleProduct("pul-7", "pulseiras", "delicadas", "Pulseira Riveira", 40, null, "images/pulseira riveira.jpg", "Pulseira delicada com pedras brilhantes e acabamento prateado.", "Prata", "Prata", "Zircônia", "Único", "2026-11-06T12:00:00.000Z")
  );

  const seedProductImages = {
    "ane-1": "images/anel cravejado.jpg",
    "ane-2": "images/anel organico.jpg",
    "ane-4": "images/anel fenda.jpg",
    "ane-5": "images/anel coracao.jpg",
    "ane-7": "images/anel linhas.jpg",
    "ane-8": "images/anel maca.jpg",
    "brin-1": "images/brinco gota.jpg",
    "brin-2": "images/brinco argola.jpg",
    "brin-3": "images/brinco retangular.jpg",
    "brin-4": "images/brinco perola.jpg",
    "brin-5": "images/brinco gota2.jpg",
    "brin-7": "images/brinco inspiração virginia.jpg",
    "col-1": "images/colar coracao.jpg",
    "col-2": "images/colar love.jpg",
    "col-3": "images/colar coracao luxo.jpg",
    "col-4": "images/colar arvore.jpg",
    "col-5": "images/colar mae.jpg",
    "col-7": "images/colar nossa senhora.jpg",
    "pul-1": "images/pulseira infinito.jpg",
    "pul-2": "images/pulseira elos.jpg",
    "pul-3": "images/pulseira coração.jpg",
    "pul-4": "images/pulseira flor.jpg",
    "pul-5": "images/pulseira anjinho.jpg",
    "pul-7": "images/pulseira riveira.jpg",
  };
  initialProducts.splice(0, initialProducts.length, ...initialProducts.filter(product =>
    Boolean(seedProductImages[String(product.id)]) && !RETIRED_SEED_PRODUCT_IDS.has(String(product.id))
  ));
  const localProductImagePaths = new Set(
    Object.values(seedProductImages).map(path => path.replace(/\\/g, "/").toLowerCase())
  );
  const seedProductNames = {
    "ane-1": "Anel Cravejado",
    "ane-2": "Anel Orgânico",
    "ane-3": "Anel Cravejado 2",
    "ane-4": "Anel Fenda",
    "ane-5": "Anel Coração",
    "ane-7": "Anel Linhas",
    "ane-8": "Anel Maçã",
    "brin-1": "Brinco Gota",
    "brin-2": "Brinco Argola",
    "brin-3": "Brinco Retangular",
    "brin-4": "Brinco Pérola",
    "brin-5": "Brinco Gota 2",
    "brin-7": "Brinco Virginia",
    "col-1": "Colar Coração",
    "col-2": "Colar Love",
    "col-3": "Colar Coração Luxo",
    "col-4": "Colar Árvore",
    "col-5": "Colar Mãe",
    "col-7": "Colar Nossa Senhora",
    "pul-1": "Pulseira Infinito",
    "pul-2": "Pulseira Elos",
    "pul-3": "Pulseira Coração",
    "pul-4": "Pulseira Flor",
    "pul-5": "Pulseira Anjinho",
    "pul-7": "Pulseira Riveira"
  };
  const seedFeaturedProducts = new Set(["ane-1", "brin-1", "col-1", "pul-1"]);
  const seedNewArrivalProducts = new Set(["ane-5", "brin-5", "col-5", "pul-5"]);
  const legacySeedNames = Object.fromEntries(initialProducts.map(product => [
    String(product.id),
    product.name
  ]));
  const legacySeedModels = Object.fromEntries(initialProducts.map(product => [
    String(product.id),
    product.model
  ]));
  const legacySeedImages = Object.fromEntries(initialProducts.map(product => [
    String(product.id),
    product.images && product.images[0]
  ]));
  initialProducts.forEach(product => {
    const id = String(product.id);
    const image = seedProductImages[id];
    if (image) product.images = [image];
    if (seedProductNames[id]) {
      product.name = seedProductNames[id];
      product.model = seedProductNames[id];
    }
    if (seedFeaturedProducts.has(id)) product.featured = true;
    if (seedNewArrivalProducts.has(id)) product.newArrival = true;
  });

  function read(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.error("Não foi possível ler os dados locais.", error);
      throw new Error("Não foi possível acessar os dados salvos neste navegador.");
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Não foi possível salvar os dados locais.", error);
      throw new Error("Não foi possível salvar. Verifique o espaço disponível no navegador e o tamanho das imagens.");
    }
  }

  function hasLocalImagesProduct(product) {
    return Boolean(product)
      && Array.isArray(product.images)
      && product.images.some(isPersistableProductImage);
  }

  function isPersistableProductImage(image) {
    if (typeof image !== "string") return false;
    const localPath = image.replace(/\\/g, "/").replace(/^\.\//, "").toLowerCase();
    return localProductImagePaths.has(localPath)
      || /^data:image\/[a-z0-9.+-]+;base64,/i.test(image);
  }

  function migrateProductsWithoutLocalImages(products) {
    let changed = false;
    const migrated = products.flatMap(product => {
      if (!hasLocalImagesProduct(product)) {
        changed = true;
        return [];
      }
      const images = product.images.filter(image =>
        isPersistableProductImage(image)
      );
      if (images.length !== product.images.length) changed = true;
      return [{ ...product, images }];
    });
    return { products: migrated, changed };
  }

  function ensureSeedProducts(products) {
    const merged = [...products];
    const seen = new Set(merged.map(product => String(product.name).trim().toLowerCase()));
    const existingIds = new Set(merged.map(product => String(product.id)));
    const deletedSeedIds = new Set(read(DELETED_SEEDS_KEY, []));
    const missing = initialProducts.filter(product =>
      !seen.has(String(product.name).trim().toLowerCase())
      && !existingIds.has(String(product.id))
      && !deletedSeedIds.has(String(product.id)));

    if (!missing.length) return merged;

    const usedIds = new Set(merged.map(product => String(product.id)));
    missing.forEach(product => {
      let id = String(product.id);
      while (usedIds.has(id)) id = `${product.category}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      usedIds.add(id);
      merged.push({ ...product, id });
    });
    write(STORAGE_KEY, merged);
    return merged;
  }

  function retireSeedProducts(products) {
    const deletedSeedIds = new Set(read(DELETED_SEEDS_KEY, []));
    let changed = false;
    RETIRED_SEED_PRODUCT_IDS.forEach(id => {
      if (deletedSeedIds.has(id)) return;
      deletedSeedIds.add(id);
      changed = true;
    });

    const retained = products.filter(product => !RETIRED_SEED_PRODUCT_IDS.has(String(product.id)));
    if (retained.length !== products.length) changed = true;
    if (changed) write(DELETED_SEEDS_KEY, [...deletedSeedIds]);
    return { products: retained, changed };
  }

  function migrateSeedProductImages(products) {
    let changed = false;
    const migrated = products.map(product => {
      const id = String(product.id);
      const image = seedProductImages[id];
      if (!image || !Array.isArray(product.images) || product.images[0] !== legacySeedImages[id]) return product;
      changed = true;
      return { ...product, images: [image, ...product.images.slice(1)] };
    });
    return { products: migrated, changed };
  }

  function migrateStorefrontContent(products) {
    if (localStorage.getItem(STOREFRONT_CONTENT_VERSION_KEY) === JSON.stringify(STOREFRONT_CONTENT_VERSION)) {
      return { products, changed: false };
    }

    let changed = false;
    const migrated = products.map(product => {
      const id = String(product.id);
      if (!seedProductImages[id]) return product;

      const image = seedProductImages[id];
      const updated = { ...product };
      let productChanged = false;
      if (image && (!Array.isArray(product.images) || product.images[0] !== image)) {
        updated.images = [image];
        productChanged = true;
      }
      if (seedFeaturedProducts.has(id) && product.featured !== true) {
        updated.featured = true;
        productChanged = true;
      }
      if (seedNewArrivalProducts.has(id) && product.newArrival !== true) {
        updated.newArrival = true;
        productChanged = true;
      }
      changed = changed || productChanged;
      return productChanged ? updated : product;
    });

    return { products: migrated, changed: true };
  }

  function migrateSeedProductNames(products) {
    let changed = false;
    const migrated = products.map(product => {
      const id = String(product.id);
      const name = seedProductNames[id];
      const updateName = name && product.name === legacySeedNames[id];
      if (!updateName) return product;
      changed = true;
      const updated = { ...product };
      if (updateName) {
        updated.name = name;
        if (product.model === legacySeedModels[id]) updated.model = name;
      }
      return updated;
    });
    return { products: migrated, changed };
  }

  function archiveAllianceProducts(products) {
    let changed = false;
    if (localStorage.getItem(ARCHIVED_ALLIANCE_PRODUCTS_KEY) !== null) {
      localStorage.removeItem(ARCHIVED_ALLIANCE_PRODUCTS_KEY);
      changed = true;
    }

    const removed = products.filter(product => product && product.category === "aliancas");
    if (!removed.length) return { products, changed };

    return {
      products: products.filter(product => !product || product.category !== "aliancas"),
      changed: true
    };
  }

  function migrateNewArrivalFlags(products) {
    let changed = false;
    const migrated = products.map(product => {
      if (Object.prototype.hasOwnProperty.call(product, "newArrival")) return product;
      changed = true;
      return { ...product, newArrival: Boolean(product.featured) };
    });
    return { products: migrated, changed };
  }

  function getProducts() {
    const current = read(STORAGE_KEY, null);
    if (!current) {
      const deletedSeedIds = new Set(read(DELETED_SEEDS_KEY, []));
      const products = migrateProductsWithoutLocalImages(migrateNewArrivalFlags(
        initialProducts.filter(product => !deletedSeedIds.has(String(product.id)))
      ).products).products;
      write(STORAGE_KEY, products);
      write(STOREFRONT_CONTENT_VERSION_KEY, STOREFRONT_CONTENT_VERSION);
      return products.slice();
    }

    const retiredSeeds = retireSeedProducts(current);
    const allianceMigration = archiveAllianceProducts(retiredSeeds.products);
    const nameMigration = migrateSeedProductNames(allianceMigration.products);
    const ensured = ensureSeedProducts(nameMigration.products);
    const imageMigration = migrateSeedProductImages(ensured);
    const storefrontContent = migrateStorefrontContent(imageMigration.products);
    const migrated = migrateNewArrivalFlags(storefrontContent.products);
    const localImageMigration = migrateProductsWithoutLocalImages(migrated.products);
    if (retiredSeeds.changed || allianceMigration.changed || nameMigration.changed || imageMigration.changed || storefrontContent.changed || migrated.changed || localImageMigration.changed) write(STORAGE_KEY, localImageMigration.products);
    if (localStorage.getItem(STOREFRONT_CONTENT_VERSION_KEY) !== JSON.stringify(STOREFRONT_CONTENT_VERSION)) {
      write(STOREFRONT_CONTENT_VERSION_KEY, STOREFRONT_CONTENT_VERSION);
    }
    return localImageMigration.products;
  }

  function getProduct(id) {
    return getProducts().find(product => String(product.id) === String(id)) || null;
  }

  function addActivity(message) {
    const activities = read(ACTIVITY_KEY, []);
    activities.unshift({ message, date: new Date().toISOString() });
    write(ACTIVITY_KEY, activities.slice(0, 20));
  }

  function createProduct(data) {
    const products = getProducts();
    const product = { ...data, id: `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    products.unshift(product);
    write(STORAGE_KEY, products);
    addActivity(`${product.name} foi cadastrado`);
    return product;
  }

  function updateProduct(id, data) {
    const products = getProducts();
    const index = products.findIndex(product => String(product.id) === String(id));
    if (index < 0) throw new Error("Produto não encontrado.");
    products[index] = { ...products[index], ...data, id: products[index].id, updatedAt: new Date().toISOString() };
    if (Object.prototype.hasOwnProperty.call(data, "description")) delete products[index].shortDescription;
    write(STORAGE_KEY, products);
    addActivity(`${products[index].name} foi atualizado`);
    return products[index];
  }

  function deleteProduct(id) {
    const products = getProducts();
    const product = products.find(item => String(item.id) === String(id));
    if (!product) throw new Error("Produto não encontrado.");
    const seed = initialProducts.find(item =>
      String(item.name).trim().toLowerCase() === String(product.name).trim().toLowerCase());
    if (seed) {
      const deletedSeedIds = new Set(read(DELETED_SEEDS_KEY, []));
      deletedSeedIds.add(String(seed.id));
      write(DELETED_SEEDS_KEY, [...deletedSeedIds]);
    }
    write(STORAGE_KEY, products.filter(item => String(item.id) !== String(id)));
    addActivity(`${product.name} foi excluído`);
  }

  function toggleProductStatus(id) {
    const product = getProduct(id);
    if (!product) throw new Error("Produto não encontrado.");
    return updateProduct(id, { active: !product.active });
  }

  function updateProductPrice(id, price) {
    return updateProduct(id, { price });
  }

  window.AureliaStorage = { getProducts, getProduct, hasLocalImagesProduct, createProduct, updateProduct, deleteProduct, toggleProductStatus, updateProductPrice, getActivities: () => read(ACTIVITY_KEY, []), saveValue: write, readValue: read };
}());
