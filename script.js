/* ========================= */
/* CONFIG */
/* ========================= */

const CONFIG = {
  currency: '₹',
  whatsappNumber: '917092387887',
  whatsappChannel: 'https://chat.whatsapp.com/Ftoi4fFvByDAN0Rdu1NvaU',
  instagram: 'https://www.instagram.com/faceit_by_shru',
  upiId: 'd.suruthi@ptyes'
};

/* ========================= */
/* ORDER ID GENERATOR */
/* ========================= */

function generateOrderId() {
  const prefix = 'FI';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

/* Save order to localStorage */
function saveOrder(orderId, name, phone, items, total, mode, address) {
  const orders = JSON.parse(localStorage.getItem('faceit_orders') || '{}');
  orders[orderId] = {
    id: orderId,
    name,
    phone,
    items,
    total,
    mode,
    address,
    status: 'Processing',
    placedAt: new Date().toLocaleString('en-IN')
  };
  localStorage.setItem('faceit_orders', JSON.stringify(orders));
}

/* Lookup order */
function lookupOrder(orderId, phone) {
  const orders = JSON.parse(localStorage.getItem('faceit_orders') || '{}');
  const order = orders[orderId];
  if (!order) return null;
  if (order.phone !== phone) return null;
  return order;
}

/* ========================= */
/* PRODUCTS */
/* ========================= */

const PRODUCTS = [

  { id: 1,  name: "ABC Soap Bar",               category: "Bodycare",  price: 99,  image: "products/abc-soap.png",          desc: "Handcrafted herbal soap bar." },
  { id: 2,  name: "Baby Soap Bar",              category: "Bodycare",  price: 99,  image: "products/baby-soap.png",         desc: "Customized baby soap." },
  { id: 3,  name: "Multani Mitti Soap Bar",     category: "Bodycare",  price: 83,  image: "products/multani-soap.png",      desc: "Multani Mitti cleansing soap." },
  { id: 4,  name: "Spot Defence Soap",          category: "Skincare",  price: 95,  image: "products/spot-defence.png",      desc: "Soap for brighter looking skin." },
  { id: 5,  name: "Tan Removal Powder",         category: "Skincare",  price: 95,  image: "products/tan-removal.png",       desc: "Herbal tan removal powder." },
  { id: 6,  name: "Skin Glow Facewash",         category: "Skincare",  price: 559, image: "products/skin-glow-facewash.png",desc: "Glow enhancing facewash." },
  { id: 7,  name: "Hair Growth Mask",           category: "Haircare",  price: 219, image: "products/hairgrowth-mask.png",   desc: "Hair strengthening mask." },
  { id: 8,  name: "Beetroot Lip Balm",          category: "Lipcare",   price: 75,  image: "products/beetroot-balm.png",     desc: "Hydrating lip balm." },
  { id: 9,  name: "Lip Scrub",                  category: "Lipcare",   price: 179, image: "products/lip-scrub.png",         desc: "Smoothening lip scrub." },
  { id: 10, name: "Foot Soak",                  category: "Footcare",  price: 219, image: "products/footsoak.png",          desc: "Refreshing foot soak." },
  { id: 11, name: "De-Tan Soap Bar",            category: "Skincare",  price: 95,  image: "products/de-tan.png",        desc: "Skin brightening soap." },
  { id: 12, name: "Neem Soap Bar",              category: "Bodycare",  price: 85,  image: "products/nem-soap.png",          desc: "Neem antibacterial soap." },
  { id: 13, name: "32 Herbs Infused Hair Oil",  category: "Haircare",  price: 169, image: "products/hairoil.png",           desc: "Traditional herbal hair oil." },
  { id: 14, name: "Beetroot Soap Bar",          category: "Bodycare",  price: 85,  image: "products/beetroot-soap.png",     desc: "Glow enhancing soap." },
  { id: 15, name: "Skin Glow Soap Bar",         category: "Bodycare",  price: 99,  image: "products/skin-glow-soap.png",    desc: "Glow skincare soap." },
  { id: 16, name: "Shea Butter Soap Bar",       category: "Bodycare",  price: 79,  image: "products/shea-soap.png",         desc: "Deep moisturizing soap." },
  { id: 17, name: "Papaya Honey Soap Bar",      category: "Bodycare",  price: 85,  image: "products/papaya-soap.png",       desc: "Papaya honey soap." },
  { id: 18, name: "Peppermint Foot Soak",       category: "Footcare",  price: 179, image: "products/peppermint.png",        desc: "Cooling foot soak." },
  { id: 19, name: "Glow Starter Kit",           category: "Combo",     price: 899, image: "products/glow-starter.png",      desc: "Complete skincare combo." },
  { id: 20, name: "Rosemary Hair Spray",        category: "Haircare",  price: 170, image: "products/rosemary-spray.png",    desc: "Rosemary hair spray." },
  { id: 21, name: "Facial Hair Depletion Kit",  category: "Skincare",  price: 419, image: "products/facial-depletion.png",  desc: "Natural skincare kit." },
  { id: 22, name: "Hair Shine Mask",            category: "Haircare",  price: 199, image: "products/hair-shine.png",        desc: "Hair shine mask." },
  { id: 23, name: "Wax Powder",                 category: "Bodycare",  price: 249, image: "products/wax-powder.png",        desc: "Herbal wax powder." },
  { id: 24, name: "Coffee Lip Balm",            category: "Lipcare",   price: 75,  image: "products/coffee-balm.png",       desc: "Coffee lip balm." },
  { id: 25, name: "Raspberry Lip Balm",         category: "Lipcare",   price: 75,  image: "products/raspberry-balm.png",    desc: "Raspberry lip balm." },
  { id: 26, name: "Customized Soap Bar",        category: "Bodycare",  price: 120, image: "products/customized-soap.png",   desc: "Customized handmade soap." },
  { id: 27, name: "Chocolate Lip Balm",         category: "Lipcare",   price: 75,  image: "products/chocolate-balm.png",    desc: "Chocolate lip balm." }

];

/* ========================= */
/* GLOBAL STATE */
/* ========================= */

let cart = [];
let deliveryMode = 'delivery'; /* 'delivery' | 'pickup' */
const COURIER_CHARGE = 80;

/* ========================= */
/* RENDER PRODUCTS */
/* ========================= */

function renderProducts() {

  const grid = document.getElementById('productsGrid');

  grid.innerHTML = PRODUCTS.map(p => `

    <div class="product-card">

      <div class="product-img">
        <img src="${p.image}" alt="${p.name}" onerror="this.style.opacity='0.3'">
      </div>

      <div class="product-content">

        <p class="product-category">${p.category}</p>

        <h3 class="product-name">${p.name}</h3>

        <p class="product-desc">${p.desc}</p>

        <div class="product-footer">

          <p class="product-price">${CONFIG.currency}${p.price}</p>

          <button class="add-btn" onclick="addToCart(${p.id})">
            Add to Cart
          </button>

        </div>

      </div>

    </div>

  `).join('');

}

/* ========================= */
/* CART — TOGGLE */
/* ========================= */

function toggleCart() {

  const sidebar  = document.getElementById('cartSidebar');
  const overlay  = document.getElementById('overlay');

  const isActive = sidebar.classList.toggle('active');

  overlay.style.display = isActive ? 'block' : 'none';

}

/* ========================= */
/* DELIVERY MODE */
/* ========================= */

function setDelivery(mode) {

  deliveryMode = mode;

  const btnD = document.getElementById('btnDelivery');
  const btnP = document.getElementById('btnPickup');
  const addrGroup = document.getElementById('addressGroup');

  if (mode === 'delivery') {

    btnD.style.background    = '#4a7a42';
    btnD.style.color         = 'white';
    btnD.style.borderColor   = '#4a7a42';

    btnP.style.background    = 'white';
    btnP.style.color         = '#4a7a42';
    btnP.style.borderColor   = '#d0e0cc';

    addrGroup.style.display  = 'block';

  } else {

    btnP.style.background    = '#4a7a42';
    btnP.style.color         = 'white';
    btnP.style.borderColor   = '#4a7a42';

    btnD.style.background    = 'white';
    btnD.style.color         = '#4a7a42';
    btnD.style.borderColor   = '#d0e0cc';

    addrGroup.style.display  = 'none';

  }

  renderCartItems();

}

/* ========================= */
/* CART — ADD */
/* ========================= */

function addToCart(id) {

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }

  updateCartCount();
  renderCartItems();
  showToast('Added to cart!');

  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('overlay');

  if (!sidebar.classList.contains('active')) {
    sidebar.classList.add('active');
    overlay.style.display = 'block';
  }

}

/* ========================= */
/* CART — REMOVE */
/* ========================= */

function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  updateCartCount();
  renderCartItems();
  showToast('Removed from cart');

}

/* ========================= */
/* CART — UPDATE COUNT */
/* ========================= */

function updateCartCount() {

  const total = cart.reduce((acc, item) => acc + item.qty, 0);

  document.getElementById('cartCount').textContent = total;

}

/* ========================= */
/* CART — RENDER ITEMS */
/* ========================= */

function renderCartItems() {

  const cartItems = document.getElementById('cartItems');

  if (cart.length === 0) {

    cartItems.innerHTML = `
      <p style="text-align:center; color:#777; margin-top:20px;">
        Your cart is empty
      </p>
    `;

    return;

  }

  cartItems.innerHTML = cart.map(item => {

    const p = PRODUCTS.find(pr => pr.id === item.id);

    return `
      <div style="display:flex; gap:15px; margin-bottom:25px; align-items:center;">

        <img
          src="${p.image}"
          style="width:80px; height:80px; object-fit:cover; border-radius:16px; background:#f4f7f2; padding:8px;"
          onerror="this.style.opacity='0.3'"
        >

        <div style="flex:1;">

          <h4 style="margin-bottom:6px; font-size:0.95rem;">${p.name}</h4>

          <div style="display:flex; align-items:center; gap:10px; margin-top:6px;">

            <button
              onclick="changeQty(${p.id}, -1)"
              style="border:1px solid #d0e0cc; background:white; width:28px; height:28px; border-radius:50%; cursor:pointer; font-size:1rem; line-height:1; color:#4a7a42;"
            >−</button>

            <span style="font-weight:600;">${item.qty}</span>

            <button
              onclick="changeQty(${p.id}, 1)"
              style="border:1px solid #d0e0cc; background:white; width:28px; height:28px; border-radius:50%; cursor:pointer; font-size:1rem; line-height:1; color:#4a7a42;"
            >+</button>

          </div>

          <p style="margin-top:6px; font-weight:700; color:#4a7a42; font-size:0.95rem;">
            ${CONFIG.currency}${p.price * item.qty}
          </p>

        </div>

        <button
          onclick="removeFromCart(${p.id})"
          style="border:none; background:none; font-size:1.3rem; cursor:pointer; color:#aaa;"
        >×</button>

      </div>
    `;

  }).join('');

  const subtotal = cart.reduce((acc, item) => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return acc + p.price * item.qty;
  }, 0);

  const courier  = deliveryMode === 'delivery' ? COURIER_CHARGE : 0;
  const grandTotal = subtotal + courier;

  cartItems.innerHTML += `
    <div style="border-top:1px solid #d0e0cc; padding-top:18px; margin-top:8px;">

      <div style="display:flex; justify-content:space-between; color:#6b7d6a; font-size:0.93rem; margin-bottom:8px;">
        <span>Subtotal</span>
        <span>${CONFIG.currency}${subtotal}</span>
      </div>

      <div style="display:flex; justify-content:space-between; color:#6b7d6a; font-size:0.93rem; margin-bottom:12px;">
        <span>Courier charges</span>
        <span style="color:${courier > 0 ? '#c0392b' : '#4a7a42'};">
          ${courier > 0 ? '+' + CONFIG.currency + courier : 'FREE (Pickup)'}
        </span>
      </div>

      <div style="display:flex; justify-content:space-between; font-weight:700; font-size:1.05rem; border-top:1px solid #d0e0cc; padding-top:12px;">
        <span>Total</span>
        <span style="color:#4a7a42;">${CONFIG.currency}${grandTotal}</span>
      </div>

    </div>
  `;

}

/* ========================= */
/* CART — CHANGE QTY */
/* ========================= */

function changeQty(id, delta) {

  const item = cart.find(i => i.id === id);

  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  updateCartCount();
  renderCartItems();

}

/* ========================= */
/* PLACE ORDER */
/* ========================= */

function placeOrder() {

  const name    = document.getElementById('custName').value.trim();
  const phone   = document.getElementById('custPhone').value.trim();
  const address = deliveryMode === 'delivery'
    ? document.getElementById('custAddress').value.trim()
    : 'Self Pickup';

  if (!name) {
    showToast('Please enter your name');
    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    showToast('Enter a valid 10-digit phone number');
    return;
  }

  if (deliveryMode === 'delivery' && !address) {
    showToast('Please enter delivery address');
    return;
  }

  if (cart.length === 0) {
    showToast('Your cart is empty');
    return;
  }

  const orderId = generateOrderId();

  const orderLines = cart.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return `${p.name} x${item.qty} - ${CONFIG.currency}${p.price * item.qty}`;
  }).join('\n');

  const subtotal   = cart.reduce((acc, item) => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return acc + p.price * item.qty;
  }, 0);

  const courier    = deliveryMode === 'delivery' ? COURIER_CHARGE : 0;
  const grandTotal = subtotal + courier;

  /* Save order locally so tracking works */
  saveOrder(
    orderId, name, phone,
    cart.map(item => {
      const p = PRODUCTS.find(pr => pr.id === item.id);
      return `${p.name} x${item.qty}`;
    }),
    grandTotal, deliveryMode, address
  );

  const message = `
New FaceIt Order 🌿

Order ID: ${orderId}
Customer: ${name}
Phone: ${phone}
${deliveryMode === 'delivery' ? 'Delivery Address: ' + address : 'Order Type: Self Pickup'}

Order:
${orderLines}

Subtotal: ${CONFIG.currency}${subtotal}
Courier Charges: ${courier > 0 ? CONFIG.currency + courier : 'NIL (Self Pickup)'}
Total: ${CONFIG.currency}${grandTotal}
  `.trim();

  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, '_blank');

  /* Show order ID confirmation */
  showOrderConfirmation(orderId);

  /* Clear cart */
  cart = [];
  updateCartCount();
  renderCartItems();

  /* Close sidebar after short delay */
  setTimeout(() => {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    sidebar.classList.remove('active');
    overlay.style.display = 'none';
  }, 3000);

}

/* ========================= */
/* TRACK ORDER */
/* ========================= */

function trackOrder() {

  const orderId = document.getElementById('trackOrderId').value.trim();
  const phone   = document.getElementById('trackPhone').value.trim();
  const result  = document.getElementById('trackResult');

  /* ---- SECRET ADMIN TRIGGER ---- */
  /* Enter  ADMIN  +  shru@2024  to open admin panel */
  if (orderId.toUpperCase() === 'THARA' && phone === 'shru@1') {
    document.getElementById('trackOrderId').value = '';
    document.getElementById('trackPhone').value   = '';
    result.innerHTML = '';
    openAdminPanel();
    return;
  }
  /* -------------------------------- */

  const orderIdUpper = orderId.toUpperCase();

  if (!orderId || !phone) {
    showToast('Please enter order details');
    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    showToast('Enter a valid 10-digit phone number');
    return;
  }

  const order = lookupOrder(orderIdUpper, phone);

  if (!order) {
    result.innerHTML = `
      <div style="margin-top:25px; padding:24px; background:#fff3f3; border-radius:20px; max-width:500px; margin-left:auto; margin-right:auto; border:1px solid #f5c6c6;">
        <p style="color:#c0392b; font-weight:600;">❌ Order not found</p>
        <p style="margin-top:8px; color:#888; font-size:0.9rem;">
          Check your Order ID and phone number, or
          <a href="https://wa.me/${CONFIG.whatsappNumber}" target="_blank" style="color:#4a7a42;">chat with us on WhatsApp</a>.
        </p>
      </div>
    `;
    return;
  }

  const statusEmoji = { 'Processing': '🌿', 'Packed': '📦', 'Shipped': '🚚', 'Delivered': '✅' };
  const emoji = statusEmoji[order.status] || '🌿';

  result.innerHTML = `
    <div style="margin-top:25px; padding:28px; background:#f4f7f2; border-radius:20px; max-width:500px; margin-left:auto; margin-right:auto; text-align:left;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;">
        <h3 style="font-size:1.1rem;">Order Details</h3>
        <span style="background:var(--deep-sage); color:white; padding:6px 14px; border-radius:30px; font-size:0.8rem; font-weight:700;">${order.id}</span>
      </div>
      <p style="color:#555; margin-bottom:6px;">👤 <strong>${order.name}</strong></p>
      <p style="color:#555; margin-bottom:6px;">📍 ${order.mode === 'pickup' ? 'Self Pickup' : order.address}</p>
      <p style="color:#555; margin-bottom:16px;">🗓 Placed: ${order.placedAt}</p>
      <div style="background:white; border-radius:14px; padding:14px; margin-bottom:16px;">
        <p style="font-size:0.85rem; color:#888; margin-bottom:8px; text-transform:uppercase; letter-spacing:1px;">Items</p>
        ${order.items.map(i => `<p style="font-size:0.92rem; color:#333; margin-bottom:4px;">• ${i}</p>`).join('')}
        <p style="margin-top:12px; font-weight:700; color:var(--deep-sage);">Total: ${CONFIG.currency}${order.total}</p>
      </div>
      <div style="text-align:center; padding:16px; background:white; border-radius:14px;">
        <p style="font-size:2rem; margin-bottom:6px;">${emoji}</p>
        <p style="font-weight:700; color:var(--deep-sage); font-size:1.1rem;">${order.status}</p>
        <p style="margin-top:8px; color:#888; font-size:0.85rem;">
          For live updates, <a href="https://wa.me/${CONFIG.whatsappNumber}" target="_blank" style="color:#4a7a42;">chat with us</a>.
        </p>
      </div>
    </div>
  `;

}

/* ========================= */
/* ORDER CONFIRMATION POPUP */
/* ========================= */

function showOrderConfirmation(orderId) {

  /* Remove any existing popup */
  const existing = document.getElementById('orderConfirmPopup');
  if (existing) existing.remove();

  const popup = document.createElement('div');
  popup.id = 'orderConfirmPopup';
  popup.innerHTML = `
    <div style="
      position:fixed; inset:0; background:rgba(0,0,0,0.5);
      z-index:9999; display:flex; align-items:center; justify-content:center;
      padding:20px;
    ">
      <div style="
        background:white; border-radius:28px; padding:40px 32px;
        max-width:400px; width:100%; text-align:center;
        box-shadow: 0 30px 80px rgba(0,0,0,0.15);
        animation: popIn 0.3s ease;
      ">
        <div style="font-size:3rem; margin-bottom:16px;">🌿</div>
        <h2 style="color:#4a7a42; margin-bottom:10px; font-size:1.4rem;">Order Placed!</h2>
        <p style="color:#666; margin-bottom:24px; line-height:1.6;">
          Your order has been sent to WhatsApp.<br>Use the ID below to track it.
        </p>
        <div style="
          background:#f4f7f2; border-radius:16px; padding:16px 24px;
          margin-bottom:24px;
        ">
          <p style="font-size:0.75rem; color:#888; letter-spacing:2px; text-transform:uppercase; margin-bottom:6px;">Your Order ID</p>
          <p style="font-size:1.3rem; font-weight:700; color:#4a7a42; letter-spacing:1px;" id="confirmOrderId">${orderId}</p>
        </div>
        <button onclick="copyOrderId('${orderId}')" style="
          background:#f4f7f2; border:none; color:#4a7a42;
          padding:12px 24px; border-radius:40px; font-weight:600;
          cursor:pointer; margin-right:10px; font-family:inherit;
        ">📋 Copy ID</button>
        <button onclick="document.getElementById('orderConfirmPopup').remove()" style="
          background:#4a7a42; border:none; color:white;
          padding:12px 24px; border-radius:40px; font-weight:600;
          cursor:pointer; font-family:inherit;
        ">Done</button>
        <p style="margin-top:16px; font-size:0.8rem; color:#aaa;">Screenshot this for your records</p>
      </div>
    </div>
  `;

  document.body.appendChild(popup);

}

function copyOrderId(id) {
  navigator.clipboard.writeText(id).then(() => showToast('Order ID copied!'));
}

/* ========================= */
/* TOAST */
/* ========================= */

function showToast(message) {

  const toast = document.getElementById('toast');

  toast.innerText = message;
  toast.classList.add('show');

  setTimeout(() => toast.classList.remove('show'), 2500);

}

/* ========================= */
/* INIT */
/* ========================= */

renderProducts();
updateCartCount();

/* Set UPI deep link from CONFIG */
const upiLink = document.getElementById('upiLink');
if (upiLink) {
  upiLink.href = `upi://pay?pa=${CONFIG.upiId}&pn=FaceIt&cu=INR`;
  upiLink.textContent = CONFIG.upiId + ' 📲';
}

/* ========================= */
/* SECRET ADMIN OPENER */
/* ========================= */

function openAdminPanel() {
  /* Set session so admin.html auto-logs in */
  sessionStorage.setItem('fi_admin', '1');
  /* Open admin in same tab */
  window.location.href = 'admin.html';
}