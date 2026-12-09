
// ==========================================
// LUXORA - PREMIUM FURNITURE STORE
// ==========================================

const products = [
  // DIVANLAR
  {id:1,name:"Royal Luxury Sofa",category:"Divanlar",price:12500000,image:"photo-1555041469-a586c61ea9bc",tag:"BESTSELLER",desc:"Premium yumshoq oilaviy divan"},
  {id:2,name:"Modern Beige Sofa",category:"Divanlar",price:9800000,image:"photo-1550254478-ead40cc54513",tag:"YANGI",desc:"Minimalistik zamonaviy divan"},
  {id:3,name:"Luxury Corner Sofa",category:"Divanlar",price:15800000,image:"photo-1555041469-a586c61ea9bc",tag:"PREMIUM",desc:"Keng burchakli divan"},
  {id:4,name:"Classic Velvet Sofa",category:"Divanlar",price:11200000,image:"photo-1540574163026-643ea20ade25",tag:"TOP",desc:"Yumshoq baxmal divan"},

  // STOLLAR
  {id:5,name:"Marble Dining Table",category:"Stollar",price:7500000,image:"photo-1533090481720-856c6e3c1fdc",tag:"PREMIUM",desc:"Marmar dizaynli ovqatlanish stoli"},
  {id:6,name:"Modern Coffee Table",category:"Stollar",price:3200000,image:"photo-1499933374294-4584851497cc",tag:"YANGI",desc:"Zamonaviy jurnal stoli"},
  {id:7,name:"Wooden Office Table",category:"Stollar",price:4800000,image:"photo-1497366754035-f200968a6e72",tag:"TOP",desc:"Ish xonasi uchun yog‘och stol"},
  {id:8,name:"Luxury Round Table",category:"Stollar",price:6100000,image:"photo-1600210492486-724fe5c67fb0",tag:"DESIGN",desc:"Dumaloq zamonaviy stol"},

  // KRESLOLAR
  {id:9,name:"Royal Lounge Chair",category:"Kreslolar",price:4200000,image:"photo-1567538096630-e0c55bd6374c",tag:"PREMIUM",desc:"Hashamatli dam olish kreslosi"},
  {id:10,name:"Modern Accent Chair",category:"Kreslolar",price:3500000,image:"photo-1598300053653-3c8c6d5d5e9d",tag:"YANGI",desc:"Dizaynerlik yumshoq kreslosi"},
  {id:11,name:"Comfort Office Chair",category:"Kreslolar",price:2900000,image:"photo-1505843490538-5133c6c7d0e1",tag:"TOP",desc:"Qulay ofis kreslosi"},
  {id:12,name:"Elegant Armchair",category:"Kreslolar",price:3900000,image:"photo-1503602642458-232111445657",tag:"TREND",desc:"Elegant zamonaviy kreslo"},

  // YOTOQXONA
  {id:13,name:"Royal King Bed",category:"Yotoqxona",price:14500000,image:"photo-1505693416388-ac5ce068fe85",tag:"PREMIUM",desc:"Katta ikki kishilik karavot"},
  {id:14,name:"Minimal Bed Frame",category:"Yotoqxona",price:8900000,image:"photo-1505693314120-0d443867891c",tag:"YANGI",desc:"Minimalistik yotoq karavoti"},
  {id:15,name:"Luxury Nightstand",category:"Yotoqxona",price:2200000,image:"photo-1616486338812-3dadae4b4ace",tag:"TOP",desc:"Zamonaviy yotoqxona tumbochkasi"},
  {id:16,name:"Bedroom Dresser",category:"Yotoqxona",price:5400000,image:"photo-1616486029423-aaa4789e8c9a",tag:"DESIGN",desc:"Kiyimlar uchun komod"},

  // SHKAFLAR
  {id:17,name:"Modern Wardrobe",category:"Shkaflar",price:8900000,image:"photo-1595428774223-ef52624120d2",tag:"PREMIUM",desc:"Keng zamonaviy kiyim shkafi"},
  {id:18,name:"Luxury Display Cabinet",category:"Shkaflar",price:6500000,image:"photo-1600210492486-724fe5c67fb0",tag:"YANGI",desc:"Shisha eshikli vitrina shkaf"},
  {id:19,name:"Minimal Bookshelf",category:"Shkaflar",price:3700000,image:"photo-1594620302200-9a762244a156",tag:"TOP",desc:"Kitoblar uchun javon"},
  {id:20,name:"Modern Shoe Cabinet",category:"Shkaflar",price:2800000,image:"photo-1618220179428-22790b461013",tag:"TREND",desc:"Zamonaviy poyabzal shkafi"},

  // OSHXONA
  {id:21,name:"Luxury Kitchen Set",category:"Oshxona",price:22500000,image:"photo-1600607687939-ce8a6c25118c",tag:"PREMIUM",desc:"Zamonaviy oshxona garnituri"},
  {id:22,name:"Kitchen Dining Chairs",category:"Oshxona",price:1800000,image:"photo-1503602642458-232111445657",tag:"YANGI",desc:"Oshxona uchun stullar"},
  {id:23,name:"Kitchen Island",category:"Oshxona",price:9200000,image:"photo-1600566753086-00f18fb6b3ea",tag:"DESIGN",desc:"Oshxona orol stoli"},
  {id:24,name:"Modern Bar Stool",category:"Oshxona",price:1500000,image:"photo-1598300053653-3c8c6d5d5e9d",tag:"TOP",desc:"Bar uchun baland stul"},

  // BOSHQA MEBELLAR
  {id:25,name:"Luxury TV Stand",category:"Boshqa",price:3900000,image:"photo-1600607687920-4e2a09cf159d",tag:"PREMIUM",desc:"Televizor uchun zamonaviy tumba"},
  {id:26,name:"Designer Console",category:"Boshqa",price:3100000,image:"photo-1616486338812-3dadae4b4ace",tag:"YANGI",desc:"Interyer uchun dekorativ konsol"},
  {id:27,name:"Modern Office Desk",category:"Boshqa",price:4500000,image:"photo-1497366754035-f200968a6e72",tag:"TOP",desc:"Professional ish stoli"},
  {id:28,name:"Luxury Side Table",category:"Boshqa",price:1900000,image:"photo-1499933374294-4584851497cc",tag:"DESIGN",desc:"Kichik yordamchi stol"},
  {id:29,name:"Designer Shoe Bench",category:"Boshqa",price:2100000,image:"photo-1600210492486-724fe5c67fb0",tag:"TREND",desc:"Yo‘lak uchun yumshoq skameyka"},
  {id:30,name:"Modern Room Divider",category:"Boshqa",price:3300000,image:"photo-1600566753086-00f18fb6b3ea",tag:"NEW",desc:"Xonalarni ajratish uchun dekor"}
];

// ==========================================
// ELEMENTLAR
// ==========================================

const $ = selector => document.querySelector(selector);

const productGrid = $("#productGrid");
const cartItems = $("#cartItems");
const cartCount = $("#cartCount");
const cartTotal = $("#cartTotal");
const toast = $("#toast");

let activeCategory = "Barchasi";
let searchTerm = "";
let cart = JSON.parse(localStorage.getItem("luxoraCart") || "[]");

function formatPrice(price) {
  return new Intl.NumberFormat("uz-UZ").format(price) + " so‘m";
}

function imageUrl(photo) {
  return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=700&q=85`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ==========================================
// MAHSULOTLARNI CHIQARISH
// ==========================================

function renderProducts() {
  let filtered = products.filter(product => {
    const categoryMatch =
      activeCategory === "Barchasi" ||
      product.category === activeCategory;

    const searchMatch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.desc.toLowerCase().includes(searchTerm);

    return categoryMatch && searchMatch;
  });

  const sort = $("#sortSelect").value;

  if (sort === "low") filtered.sort((a,b) => a.price - b.price);
  if (sort === "high") filtered.sort((a,b) => b.price - a.price);
  if (sort === "name") filtered.sort((a,b) => a.name.localeCompare(b.name));

  $("#emptyState").hidden = filtered.length !== 0;

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${imageUrl(product.image)}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80'">
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.desc}</p>
        <div class="product-rating">★★★★★ <span>5.0</span></div>
        <div class="product-bottom">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="buy-btn" data-buy="${product.id}">
            Xarid qilish ↗
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

renderProducts();

// ==========================================
// KATEGORIYA FILTER
// ==========================================

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn")
      .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    activeCategory = button.dataset.filter;
    renderProducts();
  });
});

// KATEGORIYA KARTALARINI BOSISH

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    activeCategory = card.dataset.category;

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.dataset.filter === activeCategory
      );
    });

    renderProducts();
    $("#products").scrollIntoView({ behavior: "smooth" });
  });
});

// ==========================================
// QIDIRUV
// ==========================================

$("#searchToggle").addEventListener("click", () => {
  $("#searchBar").classList.toggle("show");
  $("#searchInput").focus();
});

$("#searchClose").addEventListener("click", () => {
  $("#searchBar").classList.remove("show");
  $("#searchInput").value = "";
  searchTerm = "";
  renderProducts();
});

$("#searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.toLowerCase().trim();
  renderProducts();
  $("#products").scrollIntoView({ behavior: "smooth" });
});

$("#sortSelect").addEventListener("change", renderProducts);

// ==========================================
// SAVATCHA
// ==========================================

function saveCart() {
  localStorage.setItem("luxoraCart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id: product.id, quantity: 1 });
  }

  saveCart();
  showToast(`${product.name} savatchaga qo‘shildi!`);
}

function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);

  cartCount.textContent = count;

  const total = cart.reduce((sum,item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  cartTotal.textContent = formatPrice(total);

  if (!cart.length) {
    cartItems.innerHTML = `
      <div style="text-align:center;padding:60px 10px;color:var(--muted)">
        <div style="font-size:45px;margin-bottom:15px">♧</div>
        <h3>Savatcha bo‘sh</h3>
        <p style="font-size:12px;margin-top:10px">
          Sevimli mebellaringizni tanlang.
        </p>
      </div>`;
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${imageUrl(product.image)}" alt="${product.name}">
        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <strong>${formatPrice(product.price)}</strong>
          <div class="quantity">
            <button data-action="minus" data-id="${product.id}">−</button>
            <span>${item.quantity}</span>
            <button data-action="plus" data-id="${product.id}">+</button>
            <button class="remove-item" data-action="remove" data-id="${product.id}">O‘chirish</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-buy]");
  if (button) addToCart(Number(button.dataset.buy));
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const item = cart.find(p => p.id === id);
  if (!item) return;

  if (button.dataset.action === "plus") item.quantity++;
  if (button.dataset.action === "minus") item.quantity--;
  if (button.dataset.action === "remove") item.quantity = 0;

  cart = cart.filter(p => p.quantity > 0);
  saveCart();
});

renderCart();

// SAVATCHANI OCHISH

function openCart() {
  $("#cartPanel").classList.add("show");
  $("#cartOverlay").classList.add("show");
}

function closeCart() {
  $("#cartPanel").classList.remove("show");
  $("#cartOverlay").classList.remove("show");
}

$("#cartBtn").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#cartOverlay").addEventListener("click", closeCart);

// ==========================================
// BUYURTMA
// ==========================================

$("#checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Avval savatchaga mahsulot qo‘shing!");
    return;
  }

  closeCart();

  const savedName = localStorage.getItem("luxoraName") || "";
  const savedPhone = localStorage.getItem("luxoraPhone") || "";

  $("#orderName").value = savedName;
  $("#orderPhone").value = savedPhone;

  $("#orderModal").classList.add("show");
});

function closeOrder() {
  $("#orderModal").classList.remove("show");
}

$("#orderClose").addEventListener("click", closeOrder);

$("#orderModal").addEventListener("click", event => {
  if (event.target === $("#orderModal")) closeOrder();
});

$("#orderForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("#orderName").value.trim();
  const phone = $("#orderPhone").value.trim();
  const address = $("#orderAddress").value.trim();

  if (!name || !phone || !address) {
    showToast("Barcha maydonlarni to‘ldiring!");
    return;
  }

  const order = {
    number: "LX-" + Date.now(),
    name,
    phone,
    address,
    products: cart.map(item => {
      const p = products.find(x => x.id === item.id);
      return {
        name: p.name,
        quantity: item.quantity,
        price: p.price
      };
    }),
    total: cart.reduce((sum,item) => {
      const p = products.find(x => x.id === item.id);
      return sum + p.price * item.quantity;
    }, 0),
    date: new Date().toISOString()
  };

  const orders = JSON.parse(localStorage.getItem("luxoraOrders") || "[]");
  orders.push(order);
  localStorage.setItem("luxoraOrders", JSON.stringify(orders));

  cart = [];
  saveCart();
  closeOrder();
  $("#orderForm").reset();

  showToast("Buyurtmangiz qabul qilindi! № " + order.number);
});

// ==========================================
// PROFIL
// ==========================================

function openProfile() {
  $("#profileModal").classList.add("show");
  $("#userName").value = localStorage.getItem("luxoraName") || "";
  $("#userPhone").value = localStorage.getItem("luxoraPhone") || "";
}

function closeProfile() {
  $("#profileModal").classList.remove("show");
}

$("#profileBtn").addEventListener("click", openProfile);
$("#profileClose").addEventListener("click", closeProfile);

$("#profileModal").addEventListener("click", event => {
  if (event.target === $("#profileModal")) closeProfile();
});

$("#profileForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("#userName").value.trim();
  const phone = $("#userPhone").value.trim();

  localStorage.setItem("luxoraName", name);
  localStorage.setItem("luxoraPhone", phone);

  $("#profileMessage").textContent = "Ma’lumotlaringiz saqlandi!";
  showToast("Profil muvaffaqiyatli saqlandi!");

  setTimeout(closeProfile, 1000);
});

// ==========================================
// KUN / TUN REJIMI
// ==========================================

const themeToggle = $("#themeToggle");

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("luxoraTheme", theme);
}

applyTheme(localStorage.getItem("luxoraTheme") || "light");

themeToggle.addEventListener("click", () => {
  const dark = document.body.classList.contains("dark");
  applyTheme(dark ? "light" : "dark");
});

// ==========================================
// MOBILE NAVBAR
// ==========================================

$("#menuBtn").addEventListener("click", () => {
  $("#navLinks").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    $("#navLinks").classList.remove("open");
  });
});

// ==========================================
// HERO CAROUSEL
// ==========================================

const slides = [
  {
    image:"photo-1600210492486-724fe5c67fb0",
    title:"Uyingizga <em>nafislik</em><br>olib kiring.",
    description:"Har bir detalda san’at, har bir mebelda qulaylik. Orzuyingizdagi interyerni LUXORA bilan yarating."
  },
  {
    image:"photo-1600607687939-ce8a6c25118c",
    title:"Zamonaviy <em>uslub</em><br>sizning uyingizda.",
    description:"Eng sara dizaynlar va nafis mebellar bilan yangi hayot tarzini yarating."
  },
  {
    image:"photo-1600566753086-00f18fb6b3ea",
    title:"Qulaylik va <em>go‘zallik</em><br>bir joyda.",
    description:"Har bir xona uchun o‘ziga xos mebel kolleksiyasini LUXORA dan toping."
  }
];

let slideIndex = 0;

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;

  const slide = slides[slideIndex];
  $(".hero h1").innerHTML = slide.title;
  $(".hero-content > p").textContent = slide.description;
  $(".hero-image img").src = imageUrl(slide.image);
  $(".hero-number").textContent =
    `0${slideIndex + 1} / 0${slides.length}`;
}

$("#heroNext").addEventListener("click", () => {
  showSlide(slideIndex + 1);
});

$("#heroPrev").addEventListener("click", () => {
  showSlide(slideIndex - 1);
});

// ==========================================
// EMAIL OBUNA
// ==========================================

$("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = $("#newsletterEmail").value.trim();

  if (!email) return;

  const subscribers = JSON.parse(
    localStorage.getItem("luxoraSubscribers") || "[]"
  );

  if (subscribers.includes(email)) {
    $("#newsletterMessage").textContent =
      "Siz avval obuna bo‘lgansiz!";
    return;
  }

  subscribers.push(email);
  localStorage.setItem(
    "luxoraSubscribers",
    JSON.stringify(subscribers)
  );

  $("#newsletterMessage").textContent =
    "Rahmat! Siz muvaffaqiyatli obuna bo‘ldingiz.";

  $("#newsletterForm").reset();
});

// ==========================================
// KLAVIATURA TUGMALARI
// ==========================================

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeProfile();
    closeOrder();
    $("#navLinks").classList.remove("open");
  }
});

// Boshlang‘ich holat
showSlide(0);
renderProducts();
renderCart();

console.log("LUXORA Furniture Store muvaffaqiyatli ishga tushdi!");
