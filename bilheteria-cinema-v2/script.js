const movieList = document.getElementById("movieList");
const cartBadge = document.getElementById("cartBadge");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("openCartBtn");
const heroCartBtn = document.getElementById("heroCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toast");

const state = {
  layout: "grid",
  columns: 3,
  gap: 16,
  justify: "center",
  align: "stretch",
  direction: "row"
};

let cart = [];

function brl(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function addToCart(movie, price) {
  const existing = cart.find(item => item.movie === movie);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ movie, price, qty: 1 });
  }
  renderCart();
  showToast(`"${movie}" foi adicionado ao carrinho.`);
  openCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartBadge.textContent = count;
  cartTotal.textContent = brl(total);

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <div>🛒</div>
        <strong>Seu carrinho está vazio</strong>
        <p>Escolha um filme e clique em <b>Comprar ingresso</b>.</p>
      </div>`;
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-thumb">🎬</div>
      <div>
        <h4>${item.movie}</h4>
        <p>Ingresso de cinema • R$ ${item.price.toFixed(2).replace(".", ",")}</p>
        <div class="qty-controls">
          <button class="qty-btn" data-index="${index}" data-change="-1">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-index="${index}" data-change="1">+</button>
        </div>
      </div>
      <div class="item-price">
        ${brl(item.price * item.qty)}
        <button class="remove-item" data-index="${index}">remover</button>
      </div>
    </div>
  `).join("");
}

cartItems.addEventListener("click", event => {
  const qtyBtn = event.target.closest(".qty-btn");
  const removeBtn = event.target.closest(".remove-item");

  if (qtyBtn) {
    const index = Number(qtyBtn.dataset.index);
    const change = Number(qtyBtn.dataset.change);
    cart[index].qty += change;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    renderCart();
  }

  if (removeBtn) {
    const index = Number(removeBtn.dataset.index);
    const removed = cart[index].movie;
    cart.splice(index, 1);
    renderCart();
    showToast(`"${removed}" foi removido.`);
  }
});

document.querySelectorAll(".buy-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    addToCart(btn.dataset.movie, Number(btn.dataset.price));
  });
});

openCartBtn.addEventListener("click", openCart);
heroCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

clearCartBtn.addEventListener("click", () => {
  if (!cart.length) {
    showToast("O carrinho já está vazio.");
    return;
  }
  cart = [];
  renderCart();
  showToast("Carrinho limpo.");
});

checkoutBtn.addEventListener("click", () => {
  if (!cart.length) {
    showToast("Adicione um ingresso antes de finalizar.");
    return;
  }
  showToast("Compra simulada com sucesso! 🎟️");
});

const columnsRange = document.getElementById("columnsRange");
const columnsValue = document.getElementById("columnsValue");
const gapRange = document.getElementById("gapRange");
const gapValue = document.getElementById("gapValue");
const justifySelect = document.getElementById("justifySelect");
const alignSelect = document.getElementById("alignSelect");
const directionSelect = document.getElementById("directionSelect");
const directionValue = document.getElementById("directionValue");
const cssCode = document.getElementById("cssCode");
const lessonTitle = document.getElementById("lessonTitle");
const lessonText = document.getElementById("lessonText");
const resetCssBtn = document.getElementById("resetCssBtn");
const copyCssBtn = document.getElementById("copyCssBtn");
const previewLayout = document.getElementById("previewLayout");

const layoutChoices = [...document.querySelectorAll(".layout-choice")];
const previewToggles = [...document.querySelectorAll(".mini-toggle")];

function updateChoiceButtons() {
  layoutChoices.forEach(btn => btn.classList.toggle("active", btn.dataset.layout === state.layout));
  previewToggles.forEach(btn => btn.classList.toggle("active", btn.dataset.previewMode === state.layout));
}

function applyLab() {
  updateChoiceButtons();
  columnsValue.textContent = state.columns;
  gapValue.textContent = `${state.gap}px`;
  directionValue.textContent = state.direction;

  previewLayout.classList.toggle("is-flex", state.layout === "flex");
  previewLayout.style.gap = `${state.gap}px`;
  previewLayout.style.justifyContent = state.justify;
  previewLayout.style.alignItems = state.align;

  if (state.layout === "grid") {
    previewLayout.style.gridTemplateColumns = `repeat(${state.columns}, minmax(0,1fr))`;
    previewLayout.style.flexDirection = "";

    cssCode.textContent =
`.preview-layout {
  display: grid;
  grid-template-columns: repeat(${state.columns}, minmax(0, 1fr));
  gap: ${state.gap}px;
  justify-content: ${state.justify};
  align-items: ${state.align};
}`;

    lessonTitle.textContent = "CSS Grid";
    lessonText.textContent =
      "Grid organiza o espaço em duas dimensões. Você define linhas e colunas, por isso é ótimo para grades de filmes, produtos e dashboards.";
  } else {
    previewLayout.style.gridTemplateColumns = "";
    previewLayout.style.flexDirection = state.direction;

    previewLayout.querySelectorAll("div").forEach(item => {
      item.style.flexBasis = `calc(${100 / state.columns}% - ${state.gap}px)`;
    });

    cssCode.textContent =
`.preview-layout {
  display: flex;
  flex-wrap: wrap;
  flex-direction: ${state.direction};
  gap: ${state.gap}px;
  justify-content: ${state.justify};
  align-items: ${state.align};
}

.preview-layout div {
  flex-basis: calc(${100 / state.columns}% - ${state.gap}px);
}`;

    lessonTitle.textContent = "Flexbox";
    lessonText.textContent =
      "Flexbox trabalha principalmente em um eixo. Experimente trocar row por column e observar a direção dos elementos.";
  }
}

layoutChoices.forEach(btn => {
  btn.addEventListener("click", () => {
    state.layout = btn.dataset.layout;
    applyLab();
  });
});

previewToggles.forEach(btn => {
  btn.addEventListener("click", () => {
    state.layout = btn.dataset.previewMode;
    applyLab();
  });
});

columnsRange.addEventListener("input", () => {
  state.columns = Number(columnsRange.value);
  applyLab();
});

gapRange.addEventListener("input", () => {
  state.gap = Number(gapRange.value);
  applyLab();
});

justifySelect.addEventListener("change", () => {
  state.justify = justifySelect.value;
  applyLab();
});

alignSelect.addEventListener("change", () => {
  state.align = alignSelect.value;
  applyLab();
});

directionSelect.addEventListener("change", () => {
  state.direction = directionSelect.value;
  applyLab();
});

resetCssBtn.addEventListener("click", () => {
  state.layout = "grid";
  state.columns = 3;
  state.gap = 16;
  state.justify = "center";
  state.align = "stretch";
  state.direction = "row";

  columnsRange.value = state.columns;
  gapRange.value = state.gap;
  justifySelect.value = state.justify;
  alignSelect.value = state.align;
  directionSelect.value = state.direction;

  previewLayout.querySelectorAll("div").forEach(item => item.style.flexBasis = "");
  applyLab();
  showToast("Painel CSS restaurado.");
});

copyCssBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cssCode.textContent);
    showToast("CSS copiado!");
  } catch {
    showToast("Não foi possível copiar automaticamente.");
  }
});

renderCart();
applyLab();
