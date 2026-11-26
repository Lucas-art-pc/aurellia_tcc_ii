(function () {
  "use strict";
  let images = [];

  const categorySubcategories = {
    aneis: [
      { value: "solitarios", label: "Solitários" },
      { value: "noivado", label: "Noivado" },
      { value: "prata", label: "Prata" },
      { value: "ouro", label: "Ouro" },
      { value: "aparadores", label: "Aparadores" },
      { value: "pedras", label: "Com pedras" }
    ],
    brincos: [
      { value: "argolas", label: "Argolas" },
      { value: "pontos-de-luz", label: "Pontos de luz" },
      { value: "delicados", label: "Delicados" },
      { value: "pedras", label: "Com pedras" },
      { value: "perolas", label: "Pérolas" }
    ],
    colares: [
      { value: "pingentes", label: "Com pingente" },
      { value: "chokers", label: "Chokers" },
      { value: "delicados", label: "Delicados" },
      { value: "pedras", label: "Com pedras" },
      { value: "perolas", label: "Pérolas" }
    ],
    pulseiras: [
      { value: "delicadas", label: "Delicadas" },
      { value: "pingentes", label: "Com pingentes" },
      { value: "pedras", label: "Com pedras" },
      { value: "materiais", label: "Materiais" }
    ]
  };

  function fillSubcategoryOptions(form) {
    const select = form.elements.subcategory;
    const category = form.elements.category.value || "aneis";
    const selectedValue = select.dataset.selected || "";
    const available = categorySubcategories[category] || [];
    const options = ["<option value=\"\">Nenhuma subcategoria</option>"]
      .concat(available.map(item => `<option value="${item.value}">${item.label}</option>`));
    select.innerHTML = options.join("");
    select.value = available.some(item => item.value === selectedValue) ? selectedValue : "";
  }

  function init(mode) {
    const editing = mode === "edit";
    const params = new URLSearchParams(window.location.search);
    const product = editing ? window.AureliaStorage.getProduct(params.get("id")) : null;
    const productsReturnUrl = window.AureliaUI.productsReturnUrl(params.get("return"));
    document.querySelectorAll('.page-intro a[href="produtos.html"], .form-actions a[href="produtos.html"]').forEach(link => {
      link.href = productsReturnUrl;
    });
    if (editing && !product) {
      window.location.replace("produtos.html");
      window.AureliaUI.toast("Produto não encontrado.");
      return;
    }
    const form = document.getElementById("productForm");
    images = product ? (product.images || []).slice() : [];
    if (product) populate(form, product);
    fillSubcategoryOptions(form);
    form.elements.category.addEventListener("change", () => fillSubcategoryOptions(form));
    renderImages();
    document.getElementById("imageFiles").addEventListener("change", onFiles);
    document.getElementById("imagePreview").addEventListener("click", onImageAction);
    form.addEventListener("submit", event => save(event, form, product));
  }

  function populate(form, product) {
    form.elements.name.value = product.name || "";
    form.elements.model.value = product.model || "";
    form.elements.category.value = product.category || "aneis";
    form.elements.subcategory.dataset.selected = product.subcategory || "";
    form.elements.description.value = product.description || product.shortDescription || "";
    form.elements.specs.value = Object.entries(product.specs || {})
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n");
    form.elements.careInstructions.value = product.careInstructions || "";
    form.elements.price.value = product.price ?? "";
    form.elements.promotionalPrice.value = product.promotionalPrice ?? "";
    form.elements.showPrice.checked = product.showPrice !== false;
    form.elements.consultation.checked = Boolean(product.consultation);
    form.elements.active.checked = Boolean(product.active);
    form.elements.featured.checked = Boolean(product.featured);
    form.elements.newArrival.checked = Boolean(product.newArrival);
  }

  async function optimizeImage(file) {
    if (!file.type.startsWith("image/")) throw new Error(`${file.name} não é uma imagem válida.`);
    if (file.size > 2 * 1024 * 1024) throw new Error(`${file.name} excede o limite de 2 MB por imagem.`);

    let bitmap;
    try {
      bitmap = await createImageBitmap(file);
    } catch (error) {
      throw new Error(`Não foi possível processar a imagem ${file.name}.`, { cause: error });
    }

    try {
      let maxDimension = 1440;
      let quality = 0.82;
      let blob;
      for (let attempt = 0; attempt < 4; attempt += 1) {
        const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        const context = canvas.getContext("2d");
        if (!context) throw new Error(`Não foi possível preparar a imagem ${file.name}.`);
        context.fillStyle = "#fff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        blob = await new Promise((resolve, reject) => {
          canvas.toBlob(result => {
            if (result) resolve(result);
            else reject(new Error(`Não foi possível compactar a imagem ${file.name}.`));
          }, "image/jpeg", quality);
        });
        if (blob.size <= 250 * 1024) break;
        maxDimension = Math.round(maxDimension * 0.8);
        quality = Math.max(0.58, quality - 0.08);
      }

      return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error(`Não foi possível salvar a imagem ${file.name}.`));
        reader.readAsDataURL(blob);
      });
    } finally {
      bitmap.close();
    }
  }

  function onFiles(event) {
    const files = Array.from(event.target.files || []);
    Promise.all(files.map(optimizeImage)).then(filesData => {
      images.push(...filesData);
      renderImages();
      event.target.value = "";
    }).catch(error => {
      event.target.value = "";
      window.AureliaUI.handleError(error);
    });
  }

  function renderImages() {
    const preview = document.getElementById("imagePreview");
    preview.innerHTML = images.map((src, index) => `<div class="image-thumb ${index === 0 ? "main-image" : ""}"><img src="${window.AureliaUI.escapeHTML(window.AureliaUI.productImageUrl(src))}" alt="Imagem ${index + 1}"><div><button type="button" data-image-action="main" data-index="${index}" title="Definir como principal">${index === 0 ? "Principal" : "Definir principal"}</button><button type="button" data-image-action="remove" data-index="${index}" aria-label="Remover imagem">×</button></div></div>`).join("");
    document.getElementById("imageEmpty").hidden = images.length > 0;
  }

  function onImageAction(event) {
    const button = event.target.closest("[data-image-action]");
    if (!button) return;
    const index = Number(button.dataset.index);
    if (button.dataset.imageAction === "remove") images.splice(index, 1);
    else images.unshift(images.splice(index, 1)[0]);
    renderImages();
  }

  function save(event, form, oldProduct) {
    event.preventDefault();
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    let specs = {};
    try {
      for (const line of form.elements.specs.value.split(/\r?\n/).map(value => value.trim()).filter(Boolean)) {
        const separator = line.indexOf(":");
        if (separator < 1 || !line.slice(separator + 1).trim()) {
          throw new Error("Informe cada característica no formato “Nome: informação”.");
        }
        specs[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
      }
      const data = {
      name: form.elements.name.value.trim(), model: form.elements.model.value.trim(), category: form.elements.category.value,
      subcategory: form.elements.subcategory.value.trim(), description: form.elements.description.value.trim(),
      specs, careInstructions: form.elements.careInstructions.value.trim(),
      price: Number(form.elements.price.value), promotionalPrice: form.elements.promotionalPrice.value === "" ? null : Number(form.elements.promotionalPrice.value),
      showPrice: form.elements.showPrice.checked, consultation: form.elements.consultation.checked,
      images: images.slice(), active: form.elements.active.checked, featured: form.elements.featured.checked,
      newArrival: form.elements.newArrival.checked
      };
      if (!data.images.length) throw new Error("Adicione pelo menos uma imagem ao produto.");
      if (data.promotionalPrice !== null && data.promotionalPrice >= data.price) throw new Error("O preço promocional precisa ser menor que o preço original.");
      if (oldProduct) window.AureliaStorage.updateProduct(oldProduct.id, data);
      else window.AureliaStorage.createProduct(data);
      const returnUrl = window.AureliaUI.productsReturnUrl(new URLSearchParams(window.location.search).get("return"));
      const separator = returnUrl.includes("?") ? "&" : "?";
      window.location.assign(`${returnUrl}${separator}status=${oldProduct ? "updated" : "created"}`);
    } catch (error) {
      button.disabled = false;
      window.AureliaUI.handleError(error);
    }
  }

  window.AureliaProductForm = { init };
}());
