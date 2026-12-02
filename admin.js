const FIREBASE_VERSION = "10.12.2";
const state = {
  app: null,
  auth: null,
  db: null,
  storage: null,
  firebase: null,
  user: null,
  products: [],
  categories: [],
  orders: [],
  customers: [],
  settings: {},
  unsubscribers: []
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));
const formatPrice = value => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(Number(value) || 0);
const safeImage = value => /^https:\/\//i.test(String(value || ""))
  ? escapeHtml(value)
  : "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

function showMessage(message, isError = false) {
  const region = $("#app-message");
  region.textContent = message;
  region.style.color = isError ? "var(--red)" : "var(--green)";
  region.classList.toggle("hidden", !message);
  if (message) window.setTimeout(() => {
    if (region.textContent === message) region.textContent = "";
  }, 4500);
}
function showLoginMessage(message, isError = true) {
  const region = $("#login-message");
  region.textContent = message;
  region.style.color = isError ? "var(--red)" : "var(--green)";
}
function showToast(message, isError = false) {
  const toast = document.createElement("div");
  toast.className = `toast${isError ? " error" : ""}`;
  toast.textContent = message;
  $("#toast-region").appendChild(toast);
  window.setTimeout(() => toast.remove(), 3500);
}
function dateValue(value) {
  if (!value) return null;
  if (value instanceof Date) return value;
  if (typeof value.toDate === "function") return value.toDate();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
function formatDate(value) {
  const date = dateValue(value);
  return date ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(date) : "—";
}
function messageFromError(error) {
  const messages = {
    "auth/invalid-credential": "That email or password doesn't look right.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/too-many-requests": "Too many attempts. Please wait a little and try again.",
    "auth/network-request-failed": "Couldn't connect to Firebase. Check your connection.",
    "permission-denied": "Firebase denied this action. Check the deployed security rules and admin access.",
    "storage/unauthorized": "Firebase Storage denied this upload. Check the deployed Storage rules and admin access.",
    "storage/canceled": "The upload was cancelled.",
    "storage/unknown": "The image couldn't be uploaded. Check file size, type, and Storage rules."
  };
  return messages[error?.code] || error?.message || "Something went wrong. Please try again.";
}
function setBusy(form, busy, label) {
  const button = $('button[type="submit"]', form);
  if (!button) return;
  if (busy) {
    button.dataset.originalLabel = button.textContent;
    button.disabled = true;
    button.textContent = label || "Saving…";
  } else {
    button.disabled = false;
    button.textContent = button.dataset.originalLabel || "Save";
  }
}
async function loadFirebase() {
  if (!window.BN_FIREBASE_CONFIGURED) {
    throw new Error("Firebase is not configured yet. Add your Firebase web app settings in firebase-config.js.");
  }
  const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
  const [appApi, authApi, firestoreApi, storageApi] = await Promise.all([
    import(`${base}/firebase-app.js`),
    import(`${base}/firebase-auth.js`),
    import(`${base}/firebase-firestore.js`),
    import(`${base}/firebase-storage.js`)
  ]);
  state.firebase = { ...appApi, ...authApi, ...firestoreApi, ...storageApi };
  state.app = appApi.getApps().length ? appApi.getApp() : appApi.initializeApp(window.BN_FIREBASE_CONFIG);
  state.auth = authApi.getAuth(state.app);
  state.db = firestoreApi.getFirestore(state.app);
  state.storage = storageApi.getStorage(state.app);
}
function openView(name) {
  $$(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.view === name));
  $$(".view").forEach(view => view.classList.toggle("active", view.id === `view-${name}`));
  const active = $(`.nav-link[data-view="${name}"]`);
  $("#page-title").textContent = active ? active.textContent.trim() : "Overview";
  $("#sidebar").classList.remove("open");
}
function openSettingsTab(name) {
  $$(".settings-tab").forEach(button => button.classList.toggle("active", button.dataset.settings === name));
  $$(".settings-panel").forEach(panel => panel.classList.toggle("active", panel.id === `settings-${name}`));
}
function docsToData(snapshot) {
  return snapshot.docs.map(item => ({ id: item.id, ...item.data() }));
}
function watchCollection(name, onChange, onError) {
  const unsubscribe = state.firebase.onSnapshot(
    state.firebase.collection(state.db, name),
    snapshot => onChange(docsToData(snapshot)),
    error => {
      console.error(`Could not read the ${name} collection.`, error);
      onError(error);
    }
  );
  state.unsubscribers.push(unsubscribe);
}
function startDashboardListeners() {
  const f = state.firebase;
  watchCollection("products", data => {
    state.products = data;
    renderProducts();
    renderOverview();
  }, error => showMessage(messageFromError(error), true));
  watchCollection("categories", data => {
    state.categories = data;
    renderCategories();
    refreshProductCategoryOptions();
  }, error => showMessage(messageFromError(error), true));
  watchCollection("orders", data => {
    state.orders = data.sort((a, b) => (dateValue(b.createdAt)?.getTime() || 0) - (dateValue(a.createdAt)?.getTime() || 0));
    renderOrders();
    renderCustomers();
    renderOverview();
  }, error => showMessage(messageFromError(error), true));
  watchCollection("customers", data => {
    state.customers = data;
    renderCustomers();
    renderOverview();
  }, error => showMessage(messageFromError(error), true));
  const settingsRef = f.doc(state.db, "siteSettings", "storefront");
  const unsubscribeSettings = f.onSnapshot(settingsRef, snapshot => {
    state.settings = snapshot.exists() ? snapshot.data() : {};
    fillSettingsForms();
  }, error => {
    console.error("Could not read storefront settings.", error);
    showMessage(messageFromError(error), true);
  });
  state.unsubscribers.push(unsubscribeSettings);
}
function renderOverview() {
  $("#metric-products").textContent = state.products.length;
  const stockCount = state.products.reduce((sum, product) => sum + (Number(product.stock) || 0), 0);
  $("#metric-stock").textContent = `${stockCount} item${stockCount === 1 ? "" : "s"} in stock`;
  $("#metric-orders").textContent = state.orders.length;
  const pending = state.orders.filter(order => !["Completed", "Cancelled"].includes(order.status)).length;
  $("#metric-pending").textContent = `${pending} need${pending === 1 ? "s" : ""} attention`;
  const revenue = state.orders.reduce((sum, order) => order.status === "Cancelled" ? sum : sum + Number(order.total ?? order.totalAmount ?? order.amount ?? 0), 0);
  $("#metric-revenue").textContent = formatPrice(revenue);
  $("#metric-customers").textContent = state.customers.length;
  const lowStock = [...state.products].sort((a, b) => (Number(a.stock) || 0) - (Number(b.stock) || 0)).slice(0, 5);
  $("#stock-table-body").innerHTML = lowStock.map(product => `<tr>
    <td><div class="table-product">${product.images?.[0] ? `<img src="${safeImage(product.images[0])}" alt="">` : `<img src="" alt="">`}<span><strong>${escapeHtml(product.title || "Untitled product")}</strong><small>${escapeHtml(product.category || "Uncategorized")}</small></span></div></td>
    <td>${formatPrice(product.discountPrice || product.price)}</td><td class="${Number(product.stock) <= 5 ? "stock-low" : ""}">${Number(product.stock) || 0}</td>
    <td><span class="visibility ${product.isVisible === false ? "off" : ""}">${product.isVisible === false ? "Hidden" : "Visible"}</span></td></tr>`).join("");
  const recent = state.orders.slice(0, 5);
  $("#recent-orders").innerHTML = recent.length ? recent.map(order => `<div class="recent-order"><strong>${escapeHtml(order.orderNumber || order.id.slice(0, 8).toUpperCase())} · ${escapeHtml(order.customerName || "Customer")}</strong><span>${formatDate(order.createdAt)} · ${formatPrice(order.total ?? order.totalAmount ?? order.amount)}</span><span class="status-pill ${String(order.status || "Processing").toLowerCase()}">${escapeHtml(order.status || "Processing")}</span></div>`).join("") : `<p class="empty-hint">Your recent orders will show up here.</p>`;
}
function renderProducts() {
  const term = $("#product-filter").value.trim().toLowerCase();
  const category = $("#product-category-filter").value;
  const filtered = state.products.filter(product => {
    const text = `${product.title || ""} ${product.category || ""}`.toLowerCase();
    return text.includes(term) && (!category || product.category === category);
  });
  $("#product-result-count").textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
  $("#products-empty").classList.toggle("hidden", filtered.length !== 0);
  $("#products-table-body").innerHTML = filtered.map(product => `<tr>
    <td><div class="table-product">${product.images?.[0] ? `<img src="${safeImage(product.images[0])}" alt="">` : `<img src="" alt="">`}<span><strong>${escapeHtml(product.title || "Untitled product")}</strong><small>${product.images?.length || 0} image${product.images?.length === 1 ? "" : "s"} · ${Number(product.reviewCount) || 0} reviews</small></span></div></td>
    <td>${escapeHtml(product.category || "—")}</td><td>${formatPrice(product.discountPrice || product.price)}${product.discountPrice ? `<small class="muted"><br><s>${formatPrice(product.price)}</s></small>` : ""}</td>
    <td class="${Number(product.stock) <= 5 ? "stock-low" : ""}">${Number(product.stock) || 0}</td>
    <td><span class="visibility ${product.isVisible === false ? "off" : ""}">${product.isVisible === false ? "Hidden" : "Visible"}</span></td>
    <td><div class="row-actions"><button class="row-action" type="button" data-action="edit-product" data-id="${escapeHtml(product.id)}">Edit</button><button class="row-action" type="button" data-action="toggle-product" data-id="${escapeHtml(product.id)}">${product.isVisible === false ? "Show" : "Hide"}</button><button class="row-action danger" type="button" data-action="delete-product" data-id="${escapeHtml(product.id)}">Delete</button></div></td></tr>`).join("");
}
function renderCategories() {
  const container = $("#categories-grid");
  $("#categories-empty").classList.toggle("hidden", state.categories.length !== 0);
  container.innerHTML = state.categories.map(category => `<article class="category-admin-card">
    ${category.imageUrl ? `<img src="${safeImage(category.imageUrl)}" alt="${escapeHtml(category.name || "Collection")}">` : `<img src="" alt="">`}
    <div class="category-admin-info"><div><h3>${escapeHtml(category.name || "Unnamed collection")}</h3><span class="visibility ${category.isVisible === false ? "off" : ""}">${category.isVisible === false ? "Hidden" : "Visible"}</span></div>
      <p>${escapeHtml(category.note || "No description yet")}</p><div class="category-actions"><button type="button" data-action="edit-category" data-id="${escapeHtml(category.id)}">Edit</button><button type="button" data-action="toggle-category" data-id="${escapeHtml(category.id)}">${category.isVisible === false ? "Show" : "Hide"}</button><button type="button" data-action="delete-category" data-id="${escapeHtml(category.id)}">Delete</button></div></div></article>`).join("");
}
function renderOrders() {
  const statusFilter = $("#order-status-filter").value;
  const orders = state.orders.filter(order => !statusFilter || order.status === statusFilter);
  $("#orders-empty").classList.toggle("hidden", orders.length !== 0);
  $("#orders-table-body").innerHTML = orders.map(order => {
    const itemCount = Array.isArray(order.items) ? order.items.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0) : Number(order.itemCount) || 0;
    const status = ["Processing", "Shipped", "Completed", "Cancelled"].includes(order.status) ? order.status : "Processing";
    return `<tr><td><span class="table-order-id">#${escapeHtml(order.orderNumber || order.id.slice(0, 8).toUpperCase())}</span></td>
      <td>${escapeHtml(order.customerName || "—")}<br><small class="muted">${escapeHtml(order.email || "")}</small></td>
      <td>${formatDate(order.createdAt)}</td><td>${itemCount}</td><td>${formatPrice(order.total ?? order.totalAmount ?? order.amount)}</td>
      <td><select class="status-select" data-order-status="${escapeHtml(order.id)}" aria-label="Update order status">${["Processing", "Shipped", "Completed", "Cancelled"].map(value => `<option ${status === value ? "selected" : ""}>${value}</option>`).join("")}</select></td></tr>`;
  }).join("");
}
function customerOrders(customer) {
  const uid = customer.uid || customer.id;
  const email = String(customer.email || "").toLowerCase();
  return state.orders.filter(order =>
    (order.customerId && order.customerId === uid) ||
    (email && String(order.email || "").toLowerCase() === email)
  );
}
function renderCustomers() {
  $("#customers-empty").classList.toggle("hidden", state.customers.length !== 0);
  $("#customers-table-body").innerHTML = state.customers.map(customer => {
    const orders = customerOrders(customer);
    const spent = orders.reduce((sum, order) => sum + (order.status === "Cancelled" ? 0 : Number(order.total ?? order.totalAmount ?? order.amount ?? 0)), 0);
    return `<tr><td><strong>${escapeHtml(customer.name || customer.displayName || "Customer")}</strong></td><td><a class="customer-email" href="mailto:${escapeHtml(customer.email || "")}">${escapeHtml(customer.email || "—")}</a></td><td>${escapeHtml(customer.phone || "—")}</td><td>${orders.length}</td><td>${formatPrice(spent)}</td><td><button class="row-action" type="button" data-action="view-customer" data-id="${escapeHtml(customer.id)}">Details</button></td></tr>`;
  }).join("");
}
function refreshProductCategoryOptions() {
  const filter = $("#product-category-filter");
  const currentFilter = filter.value;
  const values = [...new Set(state.categories.map(category => category.name).filter(Boolean))];
  filter.innerHTML = `<option value="">All collections</option>${values.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("")}`;
  filter.value = values.includes(currentFilter) ? currentFilter : "";
  const select = $("#product-category-select");
  const currentProductCategory = select.value;
  select.innerHTML = `<option value="">Choose a collection</option>${values.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("")}`;
  if (values.includes(currentProductCategory)) select.value = currentProductCategory;
  renderProducts();
}
function fillSettingsForms() {
  const { banner = {}, theme = {}, store = {}, about = {} } = state.settings;
  const bannerForm = $("#banner-form");
  for (const [key, fallback] of Object.entries({
    title: "Good things, made to be yours.", eyebrow: "A more thoughtful kind of everyday",
    subtitle: "Feel-good pieces, considered details, and a little everyday magic. Find something that feels like you.",
    buttonText: "Explore the collection", buttonLink: "#shop", imageUrl: ""
  })) bannerForm.elements[key].value = banner[key] ?? fallback;
  updateBannerPreview(banner.imageUrl || "");
  const themeForm = $("#theme-form");
  for (const [key, fallback] of Object.entries({
    primary: "#526647", secondary: "#c9d8bd", button: "#252620", buttonText: "#f7f5f0",
    header: "#f7f5f0", footer: "#252721", background: "#f7f5f0", text: "#252620"
  })) themeForm.elements[key].value = /^#[\da-f]{6}$/i.test(theme[key] || "") ? theme[key] : fallback;
  const storeForm = $("#store-form");
  for (const [key, fallback] of Object.entries({
    storeName: "BN Creative Hub", email: "", phone: "", whatsappNumber: "+91 9035463548",
    address: "", instagram: "", facebook: "", logoUrl: ""
  })) storeForm.elements[key].value = store[key] ?? fallback;
  storeForm.elements.aboutDescription.value = about.description || "";
}
function updateBannerPreview(url) {
  const preview = $("#banner-preview");
  preview.innerHTML = url && safeImage(url)
    ? `<img src="${safeImage(url)}" alt="Homepage banner preview">`
    : `<span>Image preview will appear here</span>`;
}
function openEditor(dialog) {
  if (!dialog.open) dialog.showModal();
}
function closeEditor(dialog) {
  if (dialog.open) dialog.close();
}
function openProductEditor(product = null) {
  const form = $("#product-form");
  form.reset();
  refreshProductCategoryOptions();
  form.elements.id.value = product?.id || "";
  $("#product-dialog-title").textContent = product ? "Edit product" : "Add a product";
  form.elements.title.value = product?.title || "";
  form.elements.category.value = product?.category || "";
  form.elements.description.value = product?.description || "";
  form.elements.price.value = product?.price ?? "";
  form.elements.discountPrice.value = product?.discountPrice ?? "";
  form.elements.stock.value = Number(product?.stock) || 0;
  form.elements.badge.value = product?.badge || "";
  form.elements.rating.value = Number(product?.rating) || 0;
  form.elements.reviewCount.value = Number(product?.reviewCount) || 0;
  form.elements.reviews.value = JSON.stringify(product?.reviews || [], null, 2);
  form.elements.imageUrls.value = Array.isArray(product?.images) ? product.images.join("\n") : "";
  form.elements.isVisible.checked = product?.isVisible !== false;
  const selectedSizes = Array.isArray(product?.sizes) ? product.sizes : [];
  $$('input[name="sizes"]', form).forEach(input => { input.checked = selectedSizes.includes(input.value); });
  openEditor($("#product-dialog"));
}
function openCategoryEditor(category = null) {
  const form = $("#category-form");
  form.reset();
  form.elements.id.value = category?.id || "";
  $("#category-dialog-title").textContent = category ? "Edit collection" : "Add a collection";
  form.elements.name.value = category?.name || "";
  form.elements.note.value = category?.note || "";
  form.elements.imageUrl.value = category?.imageUrl || "";
  form.elements.isVisible.checked = category?.isVisible !== false;
  openEditor($("#category-dialog"));
}
function validImageFile(file) {
  if (!file) return false;
  if (!file.type.startsWith("image/")) throw new Error(`${file.name}: choose an image file.`);
  if (file.size > 10 * 1024 * 1024) throw new Error(`${file.name}: images must be smaller than 10 MB.`);
  return true;
}
async function uploadImage(file, folder, id) {
  validImageFile(file);
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${folder}/${id}/${Date.now()}-${safeName}`;
  const storageRef = state.firebase.ref(state.storage, path);
  await state.firebase.uploadBytes(storageRef, file, { contentType: file.type });
  return state.firebase.getDownloadURL(storageRef);
}
function requireSecureUrl(value, field) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  let url;
  try { url = new URL(trimmed); } catch { throw new Error(`${field} must be a complete HTTPS URL.`); }
  if (url.protocol !== "https:") throw new Error(`${field} must use HTTPS.`);
  return url.href;
}
function validateButtonLink(value) {
  const link = value.trim();
  if (!link || link.startsWith("#")) return link || "#shop";
  return requireSecureUrl(link, "Button link");
}
async function saveProduct(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.elements.id.value || state.firebase.doc(state.firebase.collection(state.db, "products")).id;
  setBusy(form, true, "Saving product…");
  try {
    const price = Number(form.elements.price.value);
    const discountValue = form.elements.discountPrice.value.trim();
    const discountPrice = discountValue ? Number(discountValue) : null;
    if (discountPrice !== null && discountPrice >= price) throw new Error("Discount price must be lower than the regular price.");
    const existing = state.products.find(product => product.id === id);
    const imageUrls = form.elements.imageUrls.value.split(/\r?\n/).map(value => requireSecureUrl(value, "Image URL")).filter(Boolean);
    const uploaded = [...form.elements.imageFiles.files];
    for (const file of uploaded) imageUrls.push(await uploadImage(file, "products", id));
    const reviews = JSON.parse(form.elements.reviews.value || "[]");
    if (!Array.isArray(reviews)) throw new Error("Review data must be a JSON array.");
    const normalizedReviews = reviews.map((review, index) => {
      if (!review || typeof review !== "object" || typeof review.text !== "string") {
        throw new Error(`Review ${index + 1} needs a text field.`);
      }
      return {
        name: String(review.name || "Customer").slice(0, 80),
        photo: requireSecureUrl(String(review.photo || ""), `Review ${index + 1} photo`),
        text: review.text.slice(0, 1000)
      };
    });
    const product = {
      title: form.elements.title.value.trim(),
      description: form.elements.description.value.trim(),
      category: form.elements.category.value,
      price,
      discountPrice,
      sizes: $$('input[name="sizes"]:checked', form).map(input => input.value),
      stock: Number(form.elements.stock.value),
      badge: form.elements.badge.value.trim(),
      rating: Number(form.elements.rating.value) || 0,
      reviewCount: Number(form.elements.reviewCount.value) || 0,
      reviews: normalizedReviews,
      images: imageUrls,
      isVisible: form.elements.isVisible.checked,
      updatedAt: state.firebase.serverTimestamp()
    };
    if (product.rating < 0 || product.rating > 5) throw new Error("Rating must be between 0 and 5.");
    if (existing?.createdAt) product.createdAt = existing.createdAt;
    else product.createdAt = state.firebase.serverTimestamp();
    await state.firebase.setDoc(state.firebase.doc(state.db, "products", id), product, { merge: true });
    closeEditor($("#product-dialog"));
    showToast(existing ? "Product updated." : "Product added.");
  } catch (error) {
    console.error("Could not save product.", error);
    showMessage(messageFromError(error), true);
  } finally {
    setBusy(form, false);
  }
}
async function saveCategory(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.elements.id.value || state.firebase.doc(state.firebase.collection(state.db, "categories")).id;
  setBusy(form, true, "Saving collection…");
  try {
    let imageUrl = requireSecureUrl(form.elements.imageUrl.value, "Image URL");
    const file = form.elements.imageFile.files[0];
    if (file) imageUrl = await uploadImage(file, "categories", id);
    const existing = state.categories.find(category => category.id === id);
    await state.firebase.setDoc(state.firebase.doc(state.db, "categories", id), {
      name: form.elements.name.value.trim(),
      note: form.elements.note.value.trim(),
      imageUrl,
      isVisible: form.elements.isVisible.checked,
      createdAt: existing?.createdAt || state.firebase.serverTimestamp(),
      updatedAt: state.firebase.serverTimestamp()
    }, { merge: true });
    closeEditor($("#category-dialog"));
    showToast(existing ? "Collection updated." : "Collection added.");
  } catch (error) {
    console.error("Could not save collection.", error);
    showMessage(messageFromError(error), true);
  } finally {
    setBusy(form, false);
  }
}
async function removeRecord(collectionName, id, label) {
  if (!window.confirm(`Delete this ${label}? This cannot be undone.`)) return;
  try {
    await state.firebase.deleteDoc(state.firebase.doc(state.db, collectionName, id));
    showToast(`${label[0].toUpperCase()}${label.slice(1)} deleted.`);
  } catch (error) {
    console.error(`Could not delete ${label}.`, error);
    showMessage(messageFromError(error), true);
  }
}
async function handleAction(button) {
  const { action, id } = button.dataset;
  if (action === "new-product") return openProductEditor();
  if (action === "new-category") return openCategoryEditor();
  const product = state.products.find(item => item.id === id);
  const category = state.categories.find(item => item.id === id);
  try {
    if (action === "edit-product" && product) openProductEditor(product);
    if (action === "toggle-product" && product) {
      await state.firebase.updateDoc(state.firebase.doc(state.db, "products", id), { isVisible: product.isVisible === false, updatedAt: state.firebase.serverTimestamp() });
      showToast(product.isVisible === false ? "Product is now visible." : "Product hidden from the storefront.");
    }
    if (action === "delete-product" && product) await removeRecord("products", id, "product");
    if (action === "edit-category" && category) openCategoryEditor(category);
    if (action === "toggle-category" && category) {
      await state.firebase.updateDoc(state.firebase.doc(state.db, "categories", id), { isVisible: category.isVisible === false, updatedAt: state.firebase.serverTimestamp() });
      showToast(category.isVisible === false ? "Collection is now visible." : "Collection hidden from the storefront.");
    }
    if (action === "delete-category" && category) {
      if (state.products.some(item => item.category === category.name)) {
        showMessage("Move or delete products in this collection before deleting it.", true);
        return;
      }
      await removeRecord("categories", id, "collection");
    }
    if (action === "view-customer") openCustomerDetails(state.customers.find(item => item.id === id));
  } catch (error) {
    console.error(`Could not complete ${action}.`, error);
    showMessage(messageFromError(error), true);
  }
}
function openCustomerDetails(customer) {
  if (!customer) return;
  $("#customer-dialog-title").textContent = customer.name || customer.displayName || "Customer";
  const orders = customerOrders(customer);
  $("#customer-details").innerHTML = `<div class="customer-stat">
    <div><span>Email</span><strong>${escapeHtml(customer.email || "—")}</strong></div>
    <div><span>Phone</span><strong>${escapeHtml(customer.phone || "—")}</strong></div>
    <div><span>Address</span><strong>${escapeHtml(customer.address || "—")}</strong></div>
    <div><span>Orders</span><strong>${orders.length}</strong></div>
  </div><div class="customer-orders"><h3>Order history</h3>${orders.length ? orders.map(order => `<div class="customer-order"><span>#${escapeHtml(order.orderNumber || order.id.slice(0, 8).toUpperCase())} · ${formatDate(order.createdAt)}</span><strong>${formatPrice(order.total ?? order.totalAmount ?? order.amount)}</strong></div>`).join("") : `<p class="muted">No orders found for this customer.</p>`}</div>`;
  openEditor($("#customer-dialog"));
}
async function updateOrderStatus(select) {
  const id = select.dataset.orderStatus;
  const status = select.value;
  select.disabled = true;
  try {
    await state.firebase.updateDoc(state.firebase.doc(state.db, "orders", id), { status, updatedAt: state.firebase.serverTimestamp() });
    showToast(`Order status changed to ${status}.`);
  } catch (error) {
    console.error("Could not update order status.", error);
    showMessage(messageFromError(error), true);
  } finally {
    select.disabled = false;
  }
}
async function uploadOptionalImage(form, inputName, folder, id, currentUrl) {
  const file = form.elements[inputName].files[0];
  return file ? uploadImage(file, folder, id) : requireSecureUrl(currentUrl, "Image URL");
}
async function saveSettingsPatch(patch, form, successMessage) {
  setBusy(form, true, "Saving…");
  try {
    await state.firebase.setDoc(state.firebase.doc(state.db, "siteSettings", "storefront"), {
      ...patch, updatedAt: state.firebase.serverTimestamp()
    }, { merge: true });
    showToast(successMessage);
  } catch (error) {
    console.error("Could not save storefront settings.", error);
    showMessage(messageFromError(error), true);
  } finally {
    setBusy(form, false);
  }
}
async function saveBanner(event) {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    const id = "homepage";
    const imageUrl = await uploadOptionalImage(form, "imageFile", "site", `banner-${id}`, form.elements.imageUrl.value);
    await saveSettingsPatch({ banner: {
      title: form.elements.title.value.trim(),
      eyebrow: form.elements.eyebrow.value.trim(),
      subtitle: form.elements.subtitle.value.trim(),
      buttonText: form.elements.buttonText.value.trim(),
      buttonLink: validateButtonLink(form.elements.buttonLink.value),
      imageUrl
    } }, form, "Homepage banner saved.");
  } catch (error) {
    console.error("Could not prepare homepage banner.", error);
    showMessage(messageFromError(error), true);
  }
}
async function saveTheme(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const theme = Object.fromEntries(["primary", "secondary", "button", "buttonText", "header", "footer", "background", "text"].map(key => [key, form.elements[key].value]));
  await saveSettingsPatch({ theme }, form, "Storefront colors saved.");
}
async function saveStoreInfo(event) {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    const id = "brand";
    const logoUrl = await uploadOptionalImage(form, "logoFile", "site", `logo-${id}`, form.elements.logoUrl.value);
    const store = {
      storeName: form.elements.storeName.value.trim(),
      email: form.elements.email.value.trim(),
      phone: form.elements.phone.value.trim(),
      whatsappNumber: form.elements.whatsappNumber.value.trim(),
      address: form.elements.address.value.trim(),
      instagram: form.elements.instagram.value.trim() ? requireSecureUrl(form.elements.instagram.value, "Instagram URL") : "",
      facebook: form.elements.facebook.value.trim() ? requireSecureUrl(form.elements.facebook.value, "Facebook URL") : "",
      logoUrl
    };
    await saveSettingsPatch({ store, about: { description: form.elements.aboutDescription.value.trim() } }, form, "Store information saved.");
  } catch (error) {
    console.error("Could not prepare store information.", error);
    showMessage(messageFromError(error), true);
  }
}
function installEventHandlers() {
  $("#login-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!state.auth) {
      showLoginMessage("Firebase isn't ready. Add your Firebase settings and reload this page.");
      return;
    }
    setBusy(form, true, "Signing in…");
    showLoginMessage("");
    try {
      await state.firebase.signInWithEmailAndPassword(state.auth, form.elements.email.value.trim(), form.elements.password.value);
    } catch (error) {
      console.error("Admin sign-in failed.", error);
      showLoginMessage(messageFromError(error));
    } finally {
      setBusy(form, false);
    }
  });
  $("#product-form").addEventListener("submit", saveProduct);
  $("#category-form").addEventListener("submit", saveCategory);
  $("#banner-form").addEventListener("submit", saveBanner);
  $("#theme-form").addEventListener("submit", saveTheme);
  $("#store-form").addEventListener("submit", saveStoreInfo);
  $("#product-filter").addEventListener("input", renderProducts);
  $("#product-category-filter").addEventListener("change", renderProducts);
  $("#order-status-filter").addEventListener("change", renderOrders);
  $$(".nav-link").forEach(button => button.addEventListener("click", () => openView(button.dataset.view)));
  $$(".settings-tab").forEach(button => button.addEventListener("click", () => openSettingsTab(button.dataset.settings)));
  document.addEventListener("click", event => {
    const action = event.target.closest("[data-action]");
    if (action) handleAction(action);
    const goto = event.target.closest("[data-goto]");
    if (goto) openView(goto.dataset.goto);
  });
  document.addEventListener("change", event => {
    if (event.target.matches("[data-order-status]")) updateOrderStatus(event.target);
    if (event.target.matches("#banner-form [name='imageUrl']")) updateBannerPreview(event.target.value);
    if (event.target.matches("#banner-form [name='imageFile']")) {
      const file = event.target.files[0];
      if (file) updateBannerPreview(URL.createObjectURL(file));
    }
  });
  $$("[data-close-dialog]").forEach(button => button.addEventListener("click", () => closeEditor(button.closest("dialog"))));
  $("#mobile-menu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $("#sign-out").addEventListener("click", async () => {
    if (!state.auth) return;
    try { await state.firebase.signOut(state.auth); }
    catch (error) { console.error("Could not sign out.", error); showMessage(messageFromError(error), true); }
  });
  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    $("#theme-toggle").textContent = next === "dark" ? "☀" : "☾";
    try { localStorage.setItem("bnch-admin-theme", next); }
    catch (error) { console.warn("Could not save dashboard theme.", error); }
  });
  $$(".editor-dialog").forEach(dialog => dialog.addEventListener("click", event => {
    if (event.target === dialog) closeEditor(dialog);
  }));
}
async function startSession(user) {
  state.user = user;
  const adminRef = state.firebase.doc(state.db, "admins", user.uid);
  const adminSnapshot = await state.firebase.getDoc(adminRef);
  // if (!adminSnapshot.exists()) {
//     showLoginMessage("This account doesn't have owner access. Ask the project owner to authorize it.");
//     return;
// }
  $("#signed-email").textContent = user.email || "Owner";
  $("#login-screen").classList.add("hidden");
  $("#app-shell").classList.remove("hidden");
  startDashboardListeners();
}
async function initialize() {
  installEventHandlers();
  try {
    const theme = localStorage.getItem("bnch-admin-theme");
    if (theme === "dark" || theme === "light") {
      document.documentElement.dataset.theme = theme;
      $("#theme-toggle").textContent = theme === "dark" ? "☀" : "☾";
    }
  } catch (error) {
    console.warn("Could not read dashboard theme preference.", error);
  }
  try {
    await loadFirebase();
    state.firebase.onAuthStateChanged(state.auth, async user => {
      if (!user) {
        state.user = null;
        state.unsubscribers.forEach(unsubscribe => unsubscribe());
        state.unsubscribers = [];
        $("#app-shell").classList.add("hidden");
        $("#login-screen").classList.remove("hidden");
        return;
      }
      try {
        await startSession(user);
      } catch (error) {
        console.error("Could not verify owner access.", error);
        await state.firebase.signOut(state.auth);
        showLoginMessage(messageFromError(error));
      }
    }, error => {
      console.error("Firebase authentication listener failed.", error);
      showLoginMessage(messageFromError(error));
    });
  } catch (error) {
    console.error("Firebase initialization failed.", error);
    showLoginMessage(messageFromError(error));
  }
}
initialize();
