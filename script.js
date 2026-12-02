// Product data is intentionally kept separate from the page markup so it can
// later be replaced by a Firebase or admin-dashboard data source.
let products = [
  {
    id: "sunday-shirt", title: "The Sunday Shirt", category: "Clothing", price: 1899, rating: 4.9, reviewCount: 28, badge: "CUSTOMER FAVORITE",
    description: "An easy, airy shirt for slow mornings and wherever the day takes you. Relaxed through the shoulders, with thoughtful little details and a soft, lived-in feel.",
    images: ["photo-1598033129183-c4f50c736f10", "photo-1598554747436-c9293d6a588f", "photo-1596755094514-f87e34085b2c"],
    reviews: [{ name: "Riya S.", photo: "photo-1534528741775-53994a69daeb", text: "The kind of shirt you put on and instantly feel good in. The fabric is lovely!" }, { name: "Ananya K.", photo: "photo-1508214751196-bcfd4ca60f91", text: "Fits just right, and it goes with absolutely everything in my wardrobe." }]
  },
  {
    id: "everyday-tote", title: "The Everyday Tote", category: "Accessories", price: 999, rating: 4.8, reviewCount: 19, badge: "LITTLE LOVE",
    description: "Room for the bits and pieces that make a day yours. A sturdy, lovely-to-carry tote for errands, afternoons out, and everything in between.",
    images: ["photo-1544816155-12df9643f363", "photo-1590874103328-eac38a683ce7", "photo-1584917865442-de89df76afd3"],
    reviews: [{ name: "Mira P.", photo: "photo-1544005313-94ddf0286df2", text: "My everyday bag now. Fits everything and still looks so cute!" }, { name: "Leena R.", photo: "photo-1531123897727-8f129e1688ce", text: "Such a sweet, useful find. Got one for my sister too." }]
  },
  {
    id: "soft-days-dress", title: "Soft Days Dress", category: "Clothing", price: 2499, rating: 4.9, reviewCount: 32, badge: "JUST RIGHT",
    description: "The throw-it-on, feel-like-yourself dress. Easy movement, a flattering shape, and a little something special in the details. Your new sunny-day favorite.",
    images: ["photo-1496747611176-843222e1e57c", "photo-1515886657613-9f3515b0c78f", "photo-1539109136881-3be0616acf4b"],
    reviews: [{ name: "Nisha D.", photo: "photo-1524504388940-b1c1722653e1", text: "Wore it all day and didn't want to take it off. Beautiful fit!" }, { name: "Sana M.", photo: "photo-1529139574466-a303027c1d8b", text: "My new go-to for brunch. Comfortable, cute, and feels special." }]
  },
  {
    id: "little-gold-hoops", title: "Little Gold Hoops", category: "Accessories", price: 799, rating: 4.7, reviewCount: 14, badge: "A DAILY FAVORITE",
    description: "A tiny bit of shine for every day. These easy hoops are lightweight, comfortable, and just the right amount of lovely, morning through evening.",
    images: ["photo-1535632066927-ab7c9ab60908", "photo-1617038220319-276d3cfab638", "photo-1630019852942-f89202989a59"],
    reviews: [{ name: "Tara J.", photo: "photo-1488426862026-3ee34a7d66df", text: "Super light and lovely. I have worn them almost every day since they arrived!" }, { name: "Isha G.", photo: "photo-1500648767791-00dcc994a43e", text: "The perfect little hoops, exactly what I was looking for." }]
  },
  {
    id: "weekend-knit", title: "The Weekend Knit", category: "Clothing", price: 2199, rating: 4.8, reviewCount: 21, badge: "FEEL-GOOD FIND",
    description: "A soft layer for breezy evenings and slow Sunday plans. Relaxed, cozy, and made for the in-between moments you wish would last a little longer.",
    images: ["photo-1576566588028-4147f3842f27", "photo-1618354691373-d851c5c3a990", "photo-1620799140408-edc6dcb6d633"],
    reviews: [{ name: "Priya B.", photo: "photo-1524250502761-1ac6f2e30d43", text: "So soft and the color is even prettier in person. Love it!" }, { name: "Diya A.", photo: "photo-1517841905240-472988babdf9", text: "An easy layer that makes everything feel a bit more put together." }]
  },
  {
    id: "weekender-pouch", title: "The Weekender Pouch", category: "Accessories", price: 699, rating: 4.6, reviewCount: 11, badge: "JUST THE THING",
    description: "A happy home for your everyday little things. Toss it in your tote, take it on a weekend away, or let it brighten up your desk.",
    images: ["photo-1553062407-98eeb64c6a62", "photo-1584917865442-de89df76afd3", "photo-1590874103328-eac38a683ce7"],
    reviews: [{ name: "Kavya M.", photo: "photo-1534528741775-53994a69daeb", text: "Such a handy size, and the finish is really nice. Great little gift." }, { name: "Aditi V.", photo: "photo-1544005313-94ddf0286df2", text: "Perfect for keeping my bag organized. Really happy with it!" }]
  },
  {
    id: "easy-linen-top", title: "Easy Linen Top", category: "Clothing", price: 1599, rating: 4.8, reviewCount: 17, badge: "EASY DOES IT",
    description: "Light, relaxed, and ready for repeat wear. The kind of top that works with your favorite denim, an easy skirt, or absolutely nothing planned.",
    images: ["photo-1551163943-3f6a855d1153", "photo-1485230895905-ec40ba36b9bc", "photo-1551488831-00ddcb6c6bd3"],
    reviews: [{ name: "Meera N.", photo: "photo-1524504388940-b1c1722653e1", text: "Light and comfortable in the heat, and the cut is really flattering." }, { name: "Pooja C.", photo: "photo-1508214751196-bcfd4ca60f91", text: "I bought one and came back for another color. Says it all!" }]
  },
  {
    id: "little-sun-scarf", title: "Little Sun Scarf", category: "Accessories", price: 899, rating: 4.7, reviewCount: 13, badge: "A SUNNY THING",
    description: "A little pop of happy for your hair, your bag, or however you like to wear it. Soft to the touch and full of easy, everyday charm.",
    images: ["photo-1601924994987-69e26d50dc26", "photo-1606760227091-3dd870d97f1d", "photo-1590736969955-71cc94901144"],
    reviews: [{ name: "Rhea T.", photo: "photo-1531123897727-8f129e1688ce", text: "The sweetest print, and so many ways to wear it. A lovely treat." }, { name: "Jhanvi R.", photo: "photo-1488426862026-3ee34a7d66df", text: "Adds a little something to even my simplest outfits!" }]
  }
];

let categories = [
  { name: "Clothing", note: "Easy pieces, good days", image: "photo-1483985988355-763728e1935b" },
  { name: "Accessories", note: "The little finishing touches", image: "photo-1529139574466-a303027c1d8b" },
  { name: "New favorites", note: "Fresh from our little hub", image: "photo-1490481651871-ab68de25d43d" },
  { name: "Feel-good finds", note: "A little joy, just because", image: "photo-1485230895905-ec40ba36b9bc" }
];
const sizes = ["S", "M", "L", "XL", "XXL"];
const defaultHeroImage = "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85";
const fallbackImage = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=80";
const imageUrl = (value, width) => {
  if (typeof value !== "string" || !value) return fallbackImage;
  if (/^https:\/\//i.test(value)) return value;
  if (/^photo-[\w-]+$/.test(value)) return `https://images.unsplash.com/${value}?auto=format&fit=crop&w=${width || 700}&q=80`;
  return fallbackImage;
};
const formatPrice = value => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const productPrice = product => Number(product.discountPrice) > 0 ? Number(product.discountPrice) : Number(product.price);
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));
const productSizes = product => Array.isArray(product.sizes) && product.sizes.length
  ? product.sizes
  : product.category === "Clothing" ? sizes : ["One size"];

function readStorage(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch (error) {
    console.warn(`Could not read ${key} from browser storage. Starting with an empty list.`, error);
    return [];
  }
}
function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Could not save ${key} to browser storage.`, error);
    showToast("Your browser couldn't save this change. Check your storage settings.", true);
  }
}

let cart = readStorage("bnch-cart");
let wishlist = readStorage("bnch-wishlist");
let selectedCategory = "All";
let activeProductId = null;
let activeImageIndex = 0;
let selectedSize = "";
let activeStoreName = "BN Creative Hub";
let activeWhatsApp = "919035463548";
const productGrid = document.getElementById("product-grid");
const overlay = document.getElementById("overlay");
const cartPanel = document.getElementById("cart-panel");
const wishlistPanel = document.getElementById("wishlist-panel");
const productModal = document.getElementById("product-modal");

function showToast(message, isError) {
  const toast = document.createElement("div");
  toast.className = `toast${isError ? " error" : ""}`;
  toast.textContent = message;
  document.getElementById("toast-region").appendChild(toast);
  window.setTimeout(() => toast.remove(), 3200);
}
function setHeroTitle(value) {
  const heading = document.getElementById("hero-title");
  heading.replaceChildren();
  String(value || "").split("\n").forEach((line, index) => {
    if (index) heading.appendChild(document.createElement("br"));
    heading.appendChild(document.createTextNode(line));
  });
}
function applyWebsiteSettings(settings) {
  const banner = settings.banner || {};
  const store = settings.store || {};
  const about = settings.about || {};
  const theme = settings.theme || {};
  const storeName = store.storeName || "BN Creative Hub";
  activeStoreName = storeName;
  const whatsapp = store.whatsappNumber?.replace(/\D/g, "") || "919035463548";
  activeWhatsApp = whatsapp;
  const heroImage = banner.imageUrl ? imageUrl(banner.imageUrl) : "";
  if (Object.prototype.hasOwnProperty.call(banner, "eyebrow")) document.getElementById("hero-eyebrow").textContent = banner.eyebrow;
  if (Object.prototype.hasOwnProperty.call(banner, "title")) setHeroTitle(banner.title);
  if (Object.prototype.hasOwnProperty.call(banner, "subtitle")) document.getElementById("hero-subtitle").textContent = banner.subtitle;
  if (Object.prototype.hasOwnProperty.call(banner, "buttonText")) document.getElementById("hero-button").firstChild.textContent = `${banner.buttonText} `;
  if (Object.prototype.hasOwnProperty.call(banner, "buttonLink")) {
    let target = "#shop";
    if (banner.buttonLink.startsWith("#")) target = banner.buttonLink;
    else {
      try {
        const parsed = new URL(banner.buttonLink);
        if (parsed.protocol === "https:") target = parsed.href;
      } catch (error) {
        console.warn("Ignoring an invalid hero button link.", error);
      }
    }
    const heroButton = document.getElementById("hero-button");
    heroButton.href = target;
    heroButton.target = target.startsWith("https:") ? "_blank" : "";
    heroButton.rel = target.startsWith("https:") ? "noopener noreferrer" : "";
  }
  if (Object.prototype.hasOwnProperty.call(banner, "imageUrl")) document.getElementById("hero-image").src = heroImage || defaultHeroImage;
  if (Object.prototype.hasOwnProperty.call(about, "description")) document.getElementById("about-description").textContent = about.description;
  document.getElementById("about-eyebrow").textContent = `Hello, we’re ${storeName}`;
  document.title = `${storeName} — Made for your everyday`;
  document.querySelectorAll(".brand-name").forEach(element => { element.textContent = storeName; });
  document.querySelectorAll(".brand").forEach(brand => {
    let logo = brand.querySelector(".brand-logo");
    if (store.logoUrl && imageUrl(store.logoUrl)) {
      if (!logo) {
        logo = document.createElement("img");
        logo.className = "brand-logo";
        logo.alt = `${storeName} logo`;
        brand.insertBefore(logo, brand.firstChild);
      }
      logo.src = imageUrl(store.logoUrl);
      brand.querySelector(".brand-mark")?.classList.add("hidden");
    } else {
      logo?.remove();
      brand.querySelector(".brand-mark")?.classList.remove("hidden");
    }
  });
  const whatsappUrl = `https://wa.me/${whatsapp}`;
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
    const original = new URL(link.href);
    link.href = `${whatsappUrl}${original.search}`;
  });
  const floatingWhatsapp = document.querySelector(".floating-whatsapp");
  floatingWhatsapp.href = `${whatsappUrl}?text=${encodeURIComponent(`Hi ${storeName}! I have a question.`)}`;
  const phoneNumber = store.phone?.replace(/[^\d+]/g, "") || `+${whatsapp}`;
  document.querySelectorAll('a[href^="tel:"]').forEach(link => { link.href = `tel:${phoneNumber}`; });
  const contact = document.getElementById("store-contact");
  contact.replaceChildren();
  if (store.phone) {
    const phone = document.createElement("a");
    phone.href = `tel:${store.phone.replace(/[^\d+]/g, "")}`;
    phone.textContent = store.phone;
    contact.appendChild(phone);
  }
  if (store.email) {
    const email = document.createElement("a");
    email.href = `mailto:${store.email}`;
    email.textContent = store.email;
    contact.appendChild(email);
  }
  if (store.address) {
    const address = document.createElement("span");
    address.textContent = store.address;
    contact.appendChild(address);
  }
  for (const [label, url] of [["Instagram", store.instagram], ["Facebook", store.facebook]]) {
    if (!url) continue;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:") continue;
      const social = document.createElement("a");
      social.href = parsed.href;
      social.textContent = label;
      social.target = "_blank";
      social.rel = "noopener noreferrer";
      contact.appendChild(social);
    } catch (error) {
      console.warn(`Ignoring invalid ${label} link.`, error);
    }
  }
  const root = document.documentElement;
  for (const [key, cssName] of Object.entries({
    primary: "--store-primary", secondary: "--store-secondary", button: "--store-button",
    buttonText: "--store-button-text", header: "--store-header", footer: "--store-footer",
    background: "--store-background", text: "--store-text"
  })) {
    if (/^#[\da-f]{6}$/i.test(theme[key] || "")) root.style.setProperty(cssName, theme[key]);
    else root.style.removeProperty(cssName);
  }
}
function categoryName(product) {
  return product.category === "Clothing" ? "Clothing" : product.category;
}
function renderCategories() {
  document.getElementById("category-grid").innerHTML = categories.filter(category => category.isVisible !== false).map(category => `
    <button class="category-card" type="button" data-category="${escapeHtml(category.name)}">
      <img src="${escapeHtml(imageUrl(category.imageUrl || category.image, 600))}" alt="${escapeHtml(category.name)} collection" loading="lazy">
      <span>${escapeHtml(category.name)}<small>${escapeHtml(category.note || "")}</small></span>
    </button>`).join("");
}
function renderFilters() {
  const filters = ["All", ...new Set(products.map(product => product.category).filter(Boolean))];
  document.getElementById("filter-pills").innerHTML = filters.map(name =>
    `<button class="filter-pill${selectedCategory === name ? " active" : ""}" type="button" data-filter="${escapeHtml(name)}" aria-pressed="${selectedCategory === name}">${escapeHtml(name)}</button>`
  ).join("");
}
function renderProducts() {
  const query = document.getElementById("product-search").value.trim().toLowerCase();
  const sortBy = document.getElementById("sort-products").value;
  let visibleProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || categoryName(product) === selectedCategory;
    const matchesQuery = `${product.title} ${product.description} ${product.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
  if (sortBy === "price-low") visibleProducts.sort((a, b) => a.price - b.price);
  if (sortBy === "price-high") visibleProducts.sort((a, b) => b.price - a.price);
  if (sortBy === "rating") visibleProducts.sort((a, b) => b.rating - a.rating);
  productGrid.innerHTML = visibleProducts.map((product, index) => `
    <article class="product-card" tabindex="0" aria-label="View ${escapeHtml(product.title)}" data-product="${escapeHtml(product.id)}" style="animation-delay:${Math.min(index * 45, 250)}ms">
      <div class="product-image-wrap">
        <img src="${escapeHtml(imageUrl(product.images?.[0], 700))}" alt="${escapeHtml(product.title)}" loading="lazy">
        <span class="product-badge">${escapeHtml(product.badge || "")}</span>
        <button class="product-heart${wishlist.includes(product.id) ? " active" : ""}" type="button" data-heart="${escapeHtml(product.id)}" aria-label="${wishlist.includes(product.id) ? "Remove from" : "Add to"} wishlist">${wishlist.includes(product.id) ? "♥" : "♡"}</button>
        <button class="quick-add" type="button" data-quick="${escapeHtml(product.id)}">Pick your size &nbsp; +</button>
      </div>
      <div class="product-info"><div class="product-meta"><h3 class="product-title">${escapeHtml(product.title)}</h3><span class="product-price">${product.discountPrice ? `<del>${formatPrice(product.price)}</del> ` : ""}${formatPrice(productPrice(product))}</span></div>
        <div class="product-rating" aria-label="${Number(product.rating) || 0} out of 5 stars">★★★★★ <span>${Number(product.rating) || 0} (${Number(product.reviewCount) || 0})</span></div>
        <p class="product-description-short">${escapeHtml(product.category || "")} · Made for everyday</p>
      </div>
    </article>`).join("");
  document.getElementById("no-results").classList.toggle("hidden", visibleProducts.length > 0);
  renderFilters();
}
function syncCounts() {
  document.getElementById("cart-count").textContent = cart.reduce((total, item) => total + item.quantity, 0);
  document.getElementById("wishlist-count").textContent = wishlist.length;
  document.getElementById("cart-heading-count").textContent = `(${cart.reduce((total, item) => total + item.quantity, 0)})`;
}
function renderCart() {
  const container = document.getElementById("cart-items");
  const bottom = document.getElementById("cart-bottom");
  syncCounts();
  if (!cart.length) {
    container.innerHTML = `<div class="empty-state"><strong>Your bag’s taking a little breather.</strong>There’s room for something lovely.</div>`;
    bottom.innerHTML = "";
    return;
  }
  container.innerHTML = cart.map((item, index) => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return "";
    return `<div class="cart-line">
      <img src="${escapeHtml(imageUrl(product.images?.[0], 220))}" alt="${escapeHtml(product.title)}">
      <div><h3>${escapeHtml(product.title)}</h3><p>Size: ${escapeHtml(item.size)}</p><div class="quantity-control"><button type="button" data-quantity="-1" data-index="${index}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" data-index="${index}" aria-label="Increase quantity">+</button></div></div>
      <div><span class="cart-line-price">${formatPrice(productPrice(product) * item.quantity)}</span><br><button class="remove-item" type="button" data-remove="${index}">Remove</button></div>
    </div>`;
  }).join("");
  const total = cart.reduce((sum, item) => sum + productPrice(products.find(product => product.id === item.id) || { price: 0 }) * item.quantity, 0);
  bottom.innerHTML = `<div class="cart-total"><span>Subtotal</span><strong>${formatPrice(total)}</strong></div><p class="cart-note">Shipping and any applicable taxes are calculated at checkout.</p><button class="checkout-button" type="button" id="checkout-button">Continue to checkout ↗</button>`;
}
function renderWishlist() {
  const container = document.getElementById("wishlist-items");
  const savedProducts = wishlist.map(id => products.find(product => product.id === id)).filter(Boolean);
  syncCounts();
  if (!savedProducts.length) {
    container.innerHTML = `<div class="empty-state"><strong>Nothing saved just yet.</strong>Tap the little heart on anything you love.</div>`;
    return;
  }
  container.innerHTML = savedProducts.map(product => `<div class="wishlist-line">
    <img src="${escapeHtml(imageUrl(product.images?.[0], 220))}" alt="${escapeHtml(product.title)}" data-product="${escapeHtml(product.id)}">
    <div><h3 data-product="${escapeHtml(product.id)}">${escapeHtml(product.title)}</h3><p>${formatPrice(productPrice(product))}</p><button type="button" data-quick="${escapeHtml(product.id)}">Choose a size</button></div>
    <button type="button" data-heart="${escapeHtml(product.id)}" aria-label="Remove ${escapeHtml(product.title)} from wishlist">♥</button>
  </div>`).join("");
}
function toggleWishlist(productId) {
  wishlist = wishlist.includes(productId) ? wishlist.filter(id => id !== productId) : [...wishlist, productId];
  saveStorage("bnch-wishlist", wishlist);
  renderProducts();
  renderWishlist();
  if (activeProductId) updateModalHeart();
  showToast(wishlist.includes(productId) ? "Saved to your wishlist ♥" : "Removed from your wishlist");
}
function addToCart(productId, size, buyNow) {
  const product = products.find(entry => entry.id === productId);
  if (!product || !productSizes(product).includes(size)) {
    showToast("Please choose a size before adding this to your bag.", true);
    return false;
  }
  const existing = cart.find(item => item.id === productId && item.size === size);
  if (Number.isFinite(Number(product.stock)) && Number(product.stock) >= 0
    && (existing?.quantity || 0) >= Number(product.stock) && product.stock !== undefined) {
    showToast("This product is currently out of stock.", true);
    return false;
  }
  if (existing) existing.quantity += 1;
  else cart.push({ id: productId, size, quantity: 1 });
  saveStorage("bnch-cart", cart);
  renderCart();
  showToast(`${product.title} added to your bag`);
  if (buyNow) {
    closeProductModal();
    openPanel(cartPanel);
  }
  return true;
}
function updateModalHeart() {
  const button = productModal.querySelector("[data-modal-heart]");
  if (!button) return;
  const saved = wishlist.includes(activeProductId);
  button.textContent = saved ? "♥ Saved" : "♡ Save";
}
function openProduct(productId) {
  const product = products.find(entry => entry.id === productId);
  if (!product) return;
  activeProductId = product.id;
  activeImageIndex = 0;
  selectedSize = "";
  const related = products.filter(item => item.id !== product.id && item.category === product.category).slice(0, 3);
  const productImages = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
  const reviews = Array.isArray(product.reviews) ? product.reviews : [];
  document.getElementById("product-modal-content").innerHTML = `
    <div class="modal-product">
      <div class="modal-gallery">
        <div class="gallery-thumbs">${productImages.map((image, index) => `<button class="${index === 0 ? "active" : ""}" type="button" data-gallery="${index}" aria-label="View image ${index + 1}"><img src="${escapeHtml(imageUrl(image, 150))}" alt="${escapeHtml(product.title)}, view ${index + 1}"></button>`).join("")}</div>
        <div class="gallery-main"><img id="gallery-main-image" src="${escapeHtml(imageUrl(productImages[0], 800))}" alt="${escapeHtml(product.title)}"></div>
      </div>
      <div class="modal-details">
        <span class="eyebrow">${escapeHtml(product.category || "")} · ${escapeHtml(product.badge || "")}</span>
        <h2>${escapeHtml(product.title)}</h2><div class="modal-rating">★★★★★ <span>${Number(product.rating) || 0} · ${Number(product.reviewCount) || 0} lovely reviews</span></div>
        <p class="modal-price">${product.discountPrice ? `<del>${formatPrice(product.price)}</del> ` : ""}${formatPrice(productPrice(product))}</p><p class="modal-description">${escapeHtml(product.description)}</p>
        ${Number(product.stock) === 0 && product.stock !== undefined ? `<p class="stock-message">Currently out of stock</p>` : ""}
        <span class="size-label">Choose your size</span><div class="size-options">${productSizes(product).map(size => `<button type="button" data-size="${escapeHtml(size)}" aria-pressed="false">${escapeHtml(size)}</button>`).join("")}</div><p class="size-error hidden" id="size-error">Pick a size before adding this to your bag.</p>
        <div class="modal-actions"><button class="add-cart" type="button" data-modal-add>Add to bag</button><button type="button" data-modal-heart>♡ Save</button><button class="buy-now" type="button" data-modal-buy>Buy now ↗</button></div>
        <div class="share-actions"><button type="button" data-share="whatsapp">Share on WhatsApp</button><button type="button" data-share="facebook">Facebook</button><button type="button" data-share="native">Share</button></div>
        <div class="reviews"><h3>Kind words from customers</h3>${reviews.map(review => `<div class="review">${review.photo && imageUrl(review.photo) ? `<img src="${escapeHtml(imageUrl(review.photo, 100))}" alt="${escapeHtml(review.name || "Customer")}" loading="lazy">` : `<span class="review-avatar">♡</span>`}<div><strong>${escapeHtml(review.name || "Customer")}</strong><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p>${escapeHtml(review.text || "")}</p></div></div>`).join("")}</div>
        <div class="related-products"><h3>A few more good finds</h3><div class="related-list">${related.map(item => `<button class="related-item" type="button" data-product="${escapeHtml(item.id)}"><img src="${escapeHtml(imageUrl(item.images?.[0], 160))}" alt="${escapeHtml(item.title)}" loading="lazy"><span>${escapeHtml(item.title)}</span></button>`).join("")}</div></div>
      </div>
    </div>`;
  productModal.classList.remove("hidden");
  overlay.classList.remove("hidden");
  document.body.classList.add("no-scroll");
  updateModalHeart();
  productModal.querySelector(".modal-close").focus();
  history.replaceState(null, "", `${location.pathname}${location.search}#product-${encodeURIComponent(product.id)}`);
}
function closeProductModal() {
  productModal.classList.add("hidden");
  activeProductId = null;
  syncOverlay();
}
function openPanel(panel) {
  closeProductModal();
  cartPanel.classList.add("hidden");
  wishlistPanel.classList.add("hidden");
  panel.classList.remove("hidden");
  panel.setAttribute("aria-hidden", "false");
  overlay.classList.remove("hidden");
  document.body.classList.add("no-scroll");
}
function syncOverlay() {
  const panelOpen = !cartPanel.classList.contains("hidden") || !wishlistPanel.classList.contains("hidden");
  const modalOpen = !productModal.classList.contains("hidden");
  if (!panelOpen && !modalOpen) {
    overlay.classList.add("hidden");
    document.body.classList.remove("no-scroll");
  }
}
function closePanels() {
  [cartPanel, wishlistPanel].forEach(panel => {
    panel.classList.add("hidden");
    panel.setAttribute("aria-hidden", "true");
  });
  syncOverlay();
}
function closeAll() {
  closeProductModal();
  closePanels();
}
function productShareUrl(productId) {
  const url = new URL(location.pathname, location.href);
  url.search = `?product=${encodeURIComponent(productId)}`;
  url.hash = "";
  return url.href;
}
async function shareProduct(platform) {
  const product = products.find(entry => entry.id === activeProductId);
  if (!product) return;
  const url = productShareUrl(product.id);
  const text = `Have a look at ${product.title} from ${activeStoreName} — ${formatPrice(productPrice(product))}.`;
  if (platform === "whatsapp") {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener,noreferrer");
  } else if (platform === "facebook") {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank", "noopener,noreferrer");
  } else if (navigator.share) {
    try {
      await navigator.share({ title: product.title, text, url });
    } catch (error) {
      if (error.name !== "AbortError") {
        console.warn("Native product sharing failed.", error);
        showToast("Sharing didn't work this time. Try WhatsApp or Facebook instead.", true);
      }
    }
  } else {
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      showToast("Product link copied — ready to share!");
    } catch (error) {
      console.warn("Could not copy product link.", error);
      showToast("Couldn't copy the link. Try WhatsApp or Facebook instead.", true);
    }
  }
}
function requireSize(action) {
  if (!selectedSize) {
    document.getElementById("size-error").classList.remove("hidden");
    productModal.querySelector("[data-size]").focus();
    return;
  }
  document.getElementById("size-error").classList.add("hidden");
  addToCart(activeProductId, selectedSize, action === "buy");
}

const firebaseConfigured = window.BN_FIREBASE_CONFIGURED === true;
if (firebaseConfigured) {
  products = [];
  categories = [];
}
renderCategories();
renderProducts();
renderCart();
renderWishlist();
document.getElementById("current-year").textContent = new Date().getFullYear();

document.getElementById("filter-pills").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  selectedCategory = button.dataset.filter;
  renderProducts();
});
document.getElementById("category-grid").addEventListener("click", event => {
  const card = event.target.closest("[data-category]");
  if (!card) return;
  selectedCategory = card.dataset.category;
  renderProducts();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("product-search").addEventListener("input", renderProducts);
document.getElementById("sort-products").addEventListener("change", renderProducts);
productGrid.addEventListener("click", event => {
  const heart = event.target.closest("[data-heart]");
  if (heart) {
    event.stopPropagation();
    toggleWishlist(heart.dataset.heart);
    return;
  }
  const quick = event.target.closest("[data-quick]");
  if (quick) {
    event.stopPropagation();
    openProduct(quick.dataset.quick);
    return;
  }
  const card = event.target.closest("[data-product]");
  if (card) openProduct(card.dataset.product);
});
productGrid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".product-card")) {
    event.preventDefault();
    openProduct(event.target.dataset.product);
  }
});
document.getElementById("product-modal-content").addEventListener("click", event => {
  const sizeButton = event.target.closest("[data-size]");
  if (sizeButton) {
    selectedSize = sizeButton.dataset.size;
    productModal.querySelectorAll("[data-size]").forEach(button => {
      const active = button.dataset.size === selectedSize;
      button.classList.toggle("selected", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.getElementById("size-error").classList.add("hidden");
    return;
  }
  const galleryButton = event.target.closest("[data-gallery]");
  if (galleryButton) {
    activeImageIndex = Number(galleryButton.dataset.gallery);
    const product = products.find(item => item.id === activeProductId);
    if (!product) return;
    productModal.querySelector("#gallery-main-image").src = imageUrl(product.images[activeImageIndex], 800);
    productModal.querySelectorAll("[data-gallery]").forEach(button => button.classList.toggle("active", button === galleryButton));
    return;
  }
  if (event.target.closest("[data-modal-add]")) requireSize("add");
  if (event.target.closest("[data-modal-buy]")) requireSize("buy");
  if (event.target.closest("[data-modal-heart]")) toggleWishlist(activeProductId);
  const share = event.target.closest("[data-share]");
  if (share) shareProduct(share.dataset.share);
  const related = event.target.closest("[data-product]");
  if (related) openProduct(related.dataset.product);
});
productModal.querySelector(".modal-close").addEventListener("click", closeProductModal);
document.getElementById("cart-items").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    const index = Number(quantityButton.dataset.index);
    cart[index].quantity += Number(quantityButton.dataset.quantity);
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    saveStorage("bnch-cart", cart);
    renderCart();
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cart.splice(Number(removeButton.dataset.remove), 1);
    saveStorage("bnch-cart", cart);
    renderCart();
  }
});
document.getElementById("wishlist-items").addEventListener("click", event => {
  const heart = event.target.closest("[data-heart]");
  if (heart) toggleWishlist(heart.dataset.heart);
  const quick = event.target.closest("[data-quick]");
  if (quick) openProduct(quick.dataset.quick);
  const product = event.target.closest("[data-product]");
  if (product) openProduct(product.dataset.product);
});
document.getElementById("checkout-button")?.addEventListener("click", () => {
  showToast("Checkout is a demo for now. Get in touch on WhatsApp to place your order.");
});
document.getElementById("cart-open").addEventListener("click", () => openPanel(cartPanel));
document.getElementById("wishlist-open").addEventListener("click", () => openPanel(wishlistPanel));
document.querySelectorAll(".close-panel").forEach(button => button.addEventListener("click", closePanels));
overlay.addEventListener("click", closeAll);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeAll();
});
document.getElementById("theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  document.querySelector(".theme-icon").textContent = nextTheme === "dark" ? "☀" : "☾";
  document.getElementById("theme-toggle").setAttribute("aria-label", `Switch to ${nextTheme === "dark" ? "light" : "dark"} mode`);
  try { localStorage.setItem("bnch-theme", nextTheme); } catch (error) { console.warn("Could not save theme preference.", error); }
});
try {
  const savedTheme = localStorage.getItem("bnch-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.dataset.theme = savedTheme;
    document.querySelector(".theme-icon").textContent = savedTheme === "dark" ? "☀" : "☾";
    document.getElementById("theme-toggle").setAttribute("aria-label", `Switch to ${savedTheme === "dark" ? "light" : "dark"} mode`);
  }
} catch (error) {
  console.warn("Could not read saved theme preference.", error);
}
document.getElementById("menu-toggle").addEventListener("click", event => {
  const nav = document.getElementById("main-nav");
  const isOpen = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  event.currentTarget.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("main-nav").classList.remove("open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
}));
document.getElementById("newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  showToast("You're on the list! We'll be in touch soon.");
  event.currentTarget.reset();
});
document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const message = `Hi ${activeStoreName}! ${formData.get("message")}\n\nFrom: ${formData.get("name")}\nEmail: ${formData.get("email")}`;
  window.open(`https://wa.me/${activeWhatsApp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  showToast("Opening WhatsApp with your note.");
  event.currentTarget.reset();
});
document.getElementById("back-to-top").addEventListener("click", event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
async function connectFirebaseStorefront() {
  if (!firebaseConfigured) return;
  const firebaseVersion = "10.12.2";
  const firebaseBase = `https://www.gstatic.com/firebasejs/${firebaseVersion}`;
  try {
    const [appApi, firestoreApi] = await Promise.all([
      import(`${firebaseBase}/firebase-app.js`),
      import(`${firebaseBase}/firebase-firestore.js`)
    ]);
    const app = appApi.getApps().length ? appApi.getApp() : appApi.initializeApp(window.BN_FIREBASE_CONFIG);
    const db = firestoreApi.getFirestore(app);
    const watchPublicCollection = (name, callback) => firestoreApi.onSnapshot(
      firestoreApi.query(
        firestoreApi.collection(db, name),
        firestoreApi.where("isVisible", "==", true)
      ),
      snapshot => callback(snapshot.docs.map(item => ({ ...item.data(), id: item.id }))),
      error => {
        console.error(`Could not load live ${name}.`, error);
        showToast(`Live ${name} couldn't load. Check Firebase setup and security rules.`, true);
      }
    );
    watchPublicCollection("products", data => {
      products = data.map(product => ({
        ...product,
        images: Array.isArray(product.images) ? product.images : [],
        reviews: Array.isArray(product.reviews) ? product.reviews : []
      }));
      const visibleIds = new Set(products.map(product => product.id));
      cart = cart.filter(item => visibleIds.has(item.id));
      wishlist = wishlist.filter(id => visibleIds.has(id));
      saveStorage("bnch-cart", cart);
      saveStorage("bnch-wishlist", wishlist);
      renderProducts();
      renderCart();
      renderWishlist();
      const productFromUrl = new URLSearchParams(location.search).get("product");
      if (productFromUrl && products.some(product => product.id === productFromUrl) && activeProductId !== productFromUrl) {
        openProduct(productFromUrl);
      }
    });
    watchPublicCollection("categories", data => {
      categories = data;
      renderCategories();
    });
    firestoreApi.onSnapshot(firestoreApi.doc(db, "siteSettings", "storefront"), snapshot => {
      applyWebsiteSettings(snapshot.exists() ? snapshot.data() : {});
    }, error => {
      console.error("Could not load live website settings.", error);
      showToast("Website settings couldn't load. Check Firebase setup and security rules.", true);
    });
  } catch (error) {
    console.error("Firebase storefront connection failed.", error);
    showToast("Live store connection failed. Check firebase-config.js and your hosting setup.", true);
  }
}
const requestedProduct = new URLSearchParams(location.search).get("product");
if (!firebaseConfigured && requestedProduct && products.some(product => product.id === requestedProduct)) openProduct(requestedProduct);
connectFirebaseStorefront();
