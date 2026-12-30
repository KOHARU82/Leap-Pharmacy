// ========== 1. Product Data ==========
const products = [
  { id: 1, name: "Paracetamol", category: "Healthcare", price: 1, oldPrice: null, tag: "best", image: "para.jpg" },
  { id: 2, name: "Panadol Extra", category: "Healthcare", price: 1.5, oldPrice: null, tag: "best", image: "panadol.jpg" },
  { id: 3, name: "Clear Men 2 in 1 Shampoo & Conditioner", category: "Soap", price: 3, oldPrice: null, tag: "new", image: "clearman.png" },
  { id: 4, name: "Dove Beauty Nourishing Body Wash 1L", category: "Soap", price: 3.5, oldPrice: 4, tag: "discount", image: "dove.png" },
  { id: 5, name: "Dumex Dupro 1 Infant Formula Milk 800gr", category: "Babycare", price: 15, oldPrice: null, tag: "new", image: "dupro.png" },
  { id: 6, name: "Acnes Creamy Wash For Anti Acne 100G", category: "Skincare", price: 2.5, oldPrice: 3, tag: "discount", image: "acnes.png" },
  { id: 7, name: "Celebon Essence Sebum Off Bubble Mask 1 Piece", category: "Skincare", price: 0.75, oldPrice: null, tag: "best", image: "mask.png" },
  { id: 8, name: "Bippi Baby Wet Wipes 80S", category: "Babycare", price: 2, oldPrice: 2.5, tag: "discount", image: "bippi.jpg" },
  { id: 9, name: "Spasfon", category: "Healthcare", price: 2, oldPrice: null, tag: "best", image: "spasfon.webp" },
  { id: 10, name: "Doliprane", category: "Healthcare", price: 2, oldPrice: null, tag: "best", image: "doliprane.webp" },
  { id: 11, name: "Smecta", category: "Healthcare", price: 0.25/1, oldPrice: null, tag: "best", image: "smecta.webp" },
  { id: 12, name: "cetaphil", category: "Soap", price: 4, oldPrice: 4.5, tag: "discount", image: "cpsaop.webp" },
  { id: 13, name: "Cerave Cleanser", category: "Soap", price: 7.99, oldPrice: null, tag: "new", image: "ceravesoap.webp" },
  { id: 14, name: "Cetaphil Serum", category: "Skincare", price: 19.99, oldPrice: 20, tag: "discount", image: "ctpserum.webp" },
  { id: 15, name: "Cetaphil Baby lotion", category: "Babycare", price: 10, oldPrice: null, tag: "new", image: "ctpbby.webp" },
  { id: 16, name: "Lansinoh Baby bottle", category: "Babycare", price: 10, oldPrice: null, tag: "new", image: "babybtt.webp" },
  { id: 17, name: "Torriden Moisturizer", category: "Skincare", price: 27, oldPrice: 28, tag: "discount", image: "trdmois.webp" },
];

let cart = [];
let currentLang = "EN";
let appliedDiscount = 0;
let currentSlide = 0;
let currentTrackStep = 0;

const trackStages = [
  "Receive order",
  "Confirm payment",
  "Package",
  "To ship",
  "On the way",
  "Receive products"
];

// ========== 2. Bilingual Dictionary (EN / KH) ==========
const translations = {
  EN: {
    reg_title: "Register",
    reg_subtitle: "Create your account to start shopping",
    login_title: "Login",
    login_subtitle: "Welcome back! Sign in with your phone",
    label_name: "Name",
    label_phone: "Phone Number or Telegram",
    label_phone_only: "Phone Number",
    label_otc: "OTC (One-Time Code)",
    label_location: "Location",
    btn_send_otc: "Send OTC",
    btn_register: "Register & Continue",
    btn_login: "Login",
    have_account: "Already have an account?",
    no_account: "Don't have an account?",
    link_login: "Login here",
    link_register: "Register here",
    cart: "Cart",
    cat_heading: "All Categories",
    cat_all: "All",
    cat_Healthcare: "Health Care",
    cat_Soap: "Soap",
    cat_Skincare: "Skin care",
    cat_Babycare: "Baby care",
    best_seller: "Best Seller",
    new_arrival: "New Arrival",
    discount_section: "Discount Deals",
    checkout_title: "Check Out",
    cart_items: "List Item of Products",
    order_summary: "Order Summary",
    label_discount: "Discount (Cash / Coupon / Percentage)",
    sub_total: "Sub Total",
    discount_val: "Discount",
    grand_total: "Grand Total",
    payment_method: "Select Payment Method",
    delivery_option: "Select Delivery Option",
    btn_checkout: "Check Out",
    track_title: "Track Products",
    btn_advance: "Advance Stage (Simulate)",
    btn_back_home: "Back to Home",
    footer_social: "Social Media",
    footer_quick: "Quick Links",
    footer_location: "Location",
    nav_home: "Home Page",
    nav_checkout: "Check Out",
    nav_track: "Track Products"
  },
  KH: {
    reg_title: "ចុះឈ្មោះ",
    reg_subtitle: "បង្កើតគណនីរបស់អ្នកដើម្បីចាប់ផ្តើមទិញទំនិញ",
    login_title: "ចូលគណនី",
    login_subtitle: "សូមស្វាគមន៍មកវិញ!",
    label_name: "ឈ្មោះ",
    label_phone: "លេខទូរស័ព្ទ ឬ Telegram",
    label_phone_only: "លេខទូរស័ព្ទ",
    label_otc: "លេខកូដ OTC",
    label_location: "ទីតាំង",
    btn_send_otc: "ផ្ញើកូដ OTC",
    btn_register: "ចុះឈ្មោះ និងបន្ត",
    btn_login: "ចូល",
    have_account: "មានគណនីរួចហើយ?",
    no_account: "មិនទាន់មានគណនី?",
    link_login: "ចូលទីនេះ",
    link_register: "ចុះឈ្មោះទីនេះ",
    cart: "កន្ត្រក",
    cat_heading: "ប្រភេទទំនិញទាំងអស់",
    cat_all: "ទាំងអស់",
    cat_Healthcare: "ថែសុខភាព",
    cat_Saop: "សាប៊ូ",
    cat_Skincare: "ថែសម្ផស្ស",
    cat_Babycare: "ទារក",
    best_seller: "លក់ដាច់បំផុត",
    new_arrival: "ទំនិញមកដល់ថ្មី",
    discount_section: "បញ្ចុះតម្លៃពិសេស",
    checkout_title: "ទូទាត់ប្រាក់",
    cart_items: "បញ្ជីទំនិញ",
    order_summary: "សង្ខេបការបញ្ជាទិញ",
    label_discount: "បញ្ចុះតម្លៃ (សាច់ប្រាក់ / គូប៉ុង / ភាគរយ)",
    sub_total: "តម្លៃសរុប",
    discount_val: "បញ្ចុះតម្លៃ",
    grand_total: "តម្លៃត្រូវបង់សរុប",
    payment_method: "ជ្រើសរើសវិធីទូទាត់",
    delivery_option: "ជ្រើសរើសការដឹកជញ្ជូន",
    btn_checkout: "ទូទាត់ប្រាក់",
    track_title: "តាមដានទំនិញ",
    btn_advance: "ប្តូរដំណាក់កាល (សាកល្បង)",
    btn_back_home: "ត្រឡប់ទៅទំព័រដើម",
    footer_social: "បណ្តាញសង្គម",
    footer_quick: "តំណភ្ជាប់រហ័ស",
    footer_location: "ទីតាំង",
    nav_home: "ទំព័រដើម",
    nav_checkout: "ទូទាត់ប្រាក់",
    nav_track: "តាមដានទំនិញ"
  }
};

// ========== 3. Navigation & Toast ==========
function showView(viewId) {
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");

  document.querySelectorAll(".flow-btn").forEach(btn => {
    btn.className = "flow-btn";
    if (btn.dataset.target === viewId) {
      if (viewId === "register-view" || viewId === "login-view") btn.classList.add("active-purple");
      else if (viewId === "home-view" || viewId === "checkout-view") btn.classList.add("active-green");
      else if (viewId === "track-view") btn.classList.add("active-blue");
    }
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-msg").textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelectorAll("[data-target]").forEach(el => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showView(el.dataset.target);
  });
});

// ========== 4. Register & Login ==========
document.getElementById("reg-send-otc").addEventListener("click", () => {
  document.getElementById("reg-otc").value = "1234";
  document.getElementById("reg-otc-hint").textContent = "Simulated OTC sent: 1234";
});

document.getElementById("login-send-otc").addEventListener("click", () => {
  document.getElementById("login-otc").value = "1234";
  document.getElementById("login-otc-hint").textContent = "Simulated OTC sent: 1234";
});

document.getElementById("register-form").addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("Registered successfully! Please login.");
  showView("login-view");
});

document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("Login successful! Welcome to Leap Pharmacy.");
  showView("home-view");
});

// ========== 5. Slideshow with Dots ==========
const slides = document.querySelectorAll(".slide");
const dotsWrap = document.getElementById("slide-dots");
slides.forEach((_, idx) => {
  const dot = document.createElement("button");
  dot.className = "slide-dot" + (idx === 0 ? " active" : "");
  dot.addEventListener("click", () => showSlide(idx));
  dotsWrap.appendChild(dot);
});

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
  document.querySelectorAll(".slide-dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
}
document.getElementById("prev-slide").addEventListener("click", () => showSlide(currentSlide - 1));
document.getElementById("next-slide").addEventListener("click", () => showSlide(currentSlide + 1));
setInterval(() => showSlide(currentSlide + 1), 4500);

// ========== 6. Render Products & Filtering ==========
function createProductCard(p) {
  const badgeHTML =
    p.tag === "discount" ? `<span class="product-badge sale">Sale</span>` :
    p.tag === "new" ? `<span class="product-badge new">New</span>` :
    `<span class="product-badge">Best</span>`;

  const oldPriceHTML = p.oldPrice ? `<span class="old-price">$${p.oldPrice.toFixed(2)}</span>` : "";

  return `
    <div class="product-card">
      <div>
        <div class="product-visual">
          ${badgeHTML}
          <img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy" />
        </div>
        <span class="product-cat">${p.category}</span>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-price-row">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          ${oldPriceHTML}
        </div>
      </div>
      <button class="add-cart-btn" onclick="addToCart(${p.id})">
        <i class="fa-solid fa-cart-plus"></i> Add to Cart
      </button>
    </div>
  `;
}

function renderProducts(filterCat = "All", searchTerm = "") {
  const filtered = products.filter(p => {
    const normalizedCat = filterCat === "Saop" ? "Soap" : filterCat;
    const matchCat = filterCat === "All" || p.category === normalizedCat;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  document.getElementById("best-seller-grid").innerHTML =
    filtered.filter(p => p.tag === "best").map(createProductCard).join("") || "<p>No products found.</p>";
  document.getElementById("new-arrival-grid").innerHTML =
    filtered.filter(p => p.tag === "new").map(createProductCard).join("") || "<p>No products found.</p>";
  document.getElementById("discount-grid").innerHTML =
    filtered.filter(p => p.tag === "discount").map(createProductCard).join("") || "<p>No products found.</p>";
}

document.querySelectorAll(".cat-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.cat, document.getElementById("search-input").value);
  });
});

document.getElementById("search-input").addEventListener("input", (e) => {
  const activeCat = document.querySelector(".cat-pill.active").dataset.cat;
  renderProducts(activeCat, e.target.value);
});

// ========== 7. Language Toggle (EN / KH) ==========
document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "EN" ? "KH" : "EN";
  document.getElementById("lang-label").textContent = currentLang === "EN" ? "KH" : "EN";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });
});

// ========== 8. Cart & Checkout ==========
window.addToCart = function(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  updateCartUI();
  showToast(`${product.name} added to cart`);
};

window.changeQty = function(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== productId);
  updateCartUI();
};

window.removeItem = function(productId) {
  cart = cart.filter(i => i.id !== productId);
  updateCartUI();
};

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("nav-cart-count").textContent = totalCount;
  document.getElementById("header-cart-badge").textContent = totalCount;

  const container = document.getElementById("cart-items-container");
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-cart-arrow-down"></i>
        <p>Your cart is empty. Add products from the Home Page!</p>
      </div>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-thumb">
          <img src="${item.image}" alt="${item.name}" class="cart-thumb-img" loading="lazy" />
        </div>
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>$${item.price.toFixed(2)} each</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <strong>$${(item.price * item.qty).toFixed(2)}</strong>
        <button class="remove-btn" onclick="removeItem(${item.id})" title="Remove">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `).join("");
  }
  calculateTotals();
}

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = parseFloat(document.getElementById("delivery-option").value) || 0;
  const grandTotal = Math.max(0, subtotal - appliedDiscount + delivery);

  document.getElementById("subtotal-val").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("discount-val").textContent = `-$${appliedDiscount.toFixed(2)}`;
  document.getElementById("delivery-val").textContent = `$${delivery.toFixed(2)}`;
  document.getElementById("grandtotal-val").textContent = `$${grandTotal.toFixed(2)}`;
  return grandTotal;
  }


document.getElementById("delivery-option").addEventListener("change", calculateTotals);

document.getElementById("apply-discount-btn").addEventListener("click", () => {
  const type = document.getElementById("discount-type").value;
  const val = document.getElementById("discount-input").value.trim().toUpperCase();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const msgEl = document.getElementById("discount-msg");

  if (type === "coupon") {
    if (val === "LEAPAMKHOP") {
      appliedDiscount = subtotal * 0.1;
      msgEl.textContent = "Coupon LeapAmKhop applied (10% off)!";
    } else if (val === "LEAPAMNAS") {
      appliedDiscount = 5;
      msgEl.textContent = "Coupon LeapAmnas applied (\$5 off)!";
    } else {
      appliedDiscount = 0;
      msgEl.textContent = "Invalid coupon. Try LeapAmKhop or LeapAmnas.";
    }
  } else if (type === "cash") {
    appliedDiscount = parseFloat(val) || 0;
    msgEl.textContent = `$${appliedDiscount.toFixed(2)} cash discount applied.`;
  } else if (type === "percent") {
    const pct = parseFloat(val) || 0;
    appliedDiscount = subtotal * (pct / 100);
    msgEl.textContent = `${pct}% discount applied.`;
  }
  calculateTotals();
});

document.getElementById("place-order-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }
  const total = calculateTotals();
  const payment = document.getElementById("payment-method").value;
  document.getElementById("track-total-val").textContent = `$${total.toFixed(2)}`;
  document.getElementById("track-payment-val").textContent = payment;
  document.getElementById("track-order-id").textContent = `#LP-2026-${Math.floor(100 + Math.random() * 900)}`;

  currentTrackStep = 0;
  updateTrackUI();
  cart = [];
  appliedDiscount = 0;
  updateCartUI();
  showToast("Order placed successfully!");
  showView("track-view");
});

// ========== 9. Track Products Stepper ==========
function updateTrackUI() {
  document.querySelectorAll("#tracking-stepper .step").forEach((step, i) => {
    step.classList.remove("active", "completed");
    if (i < currentTrackStep) step.classList.add("completed");
    else if (i === currentTrackStep) step.classList.add("active");
  });
  const pct = (currentTrackStep / (trackStages.length - 1)) * 100;
  document.getElementById("step-line-fill").style.width = `${pct}%`;
  document.getElementById("current-status-text").textContent = trackStages[currentTrackStep];
}

document.getElementById("advance-stage-btn").addEventListener("click", () => {
  if (currentTrackStep < trackStages.length - 1) {
    currentTrackStep++;
    updateTrackUI();
    showToast(`Order status: ${trackStages[currentTrackStep]}`);
  } else {
    showToast("Order has already been received!");
  }
});

// ========== Initial Load ==========
renderProducts();
updateCartUI();
updateTrackUI();

const paymentSelect = document.getElementById("payment-method");
const abaQrPanel = document.getElementById("aba-qr-panel");


function toggleAbaQrPanel() {
  const isAbaPay = paymentSelect.value === "ABA Pay";
  abaQrPanel.hidden = !isAbaPay;
  }

paymentSelect.addEventListener("change", toggleAbaQrPanel);