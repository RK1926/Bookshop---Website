
let cart = [];
if (!sessionStorage.getItem("cartInitialized")) {
  localStorage.removeItem("bookshopCart");
  sessionStorage.setItem("cartInitialized", "true");
}
  

function saveCart() {
  localStorage.setItem("bookshopCart", JSON.stringify(cart));
}
function loadCart() {
  const saved = localStorage.getItem("bookshopCart");
  if (saved) cart = JSON.parse(saved);
}


function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function addToCart(title, author, price, image) {
  const existing = cart.find(item => item.title === title);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ title, author, price, image, quantity: 1 });
  }
  updateCartDropdown();
  updateCartCount();
  saveCart();
  alert(`"${title}" has been added to your cart.`);
}



function updateCartDropdown() {
  const container = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("cart-total");
  const confirmBtn = document.querySelector(".confirm-order-btn");
  const emptyMsg = document.getElementById("empty-cart-message");

  container.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    if (container) container.innerHTML = "";
    if (totalDisplay) totalDisplay.style.display = "none";
    if (confirmBtn) confirmBtn.style.display = "none";
    if (emptyMsg) emptyMsg.style.display = "block";
    return;
  }

  if (emptyMsg) emptyMsg.style.display = "none";
  if (totalDisplay) totalDisplay.style.display = "block";
  if (confirmBtn) confirmBtn.style.display = "block";

  cart.forEach((item, index) => {
    total += item.quantity * item.price;
    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" class="cart-thumb" />
        <div class="cart-details">
          <strong>${item.title}</strong><br>
          <small>by ${item.author}</small><br>
          <span>Qty: ${item.quantity}</span> - <span>Rs ${item.price * item.quantity}</span><br>
          <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        </div>
        <hr>
      </div>
    `;
  });

  totalDisplay.textContent = `Total: Rs ${total}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartDropdown();
  updateCartCount();
  saveCart();
}


function showCartDropdown() {
  document.getElementById("cart-dropdown").style.display = "block";
}

function hideCartDropdown() {
  document.getElementById("cart-dropdown").style.display = "none";
}

function toggleCartDropdown() {
  const dropdown = document.getElementById("cart-dropdown");
  dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
}

function openCheckoutModal() {
  document.getElementById("checkout-modal").style.display = "flex";
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal").style.display = "none";
}

function generateReceipt() {
  const name = document.getElementById("customer-name").value;
  const contact = document.getElementById("customer-contact").value;
  const address = document.getElementById("customer-address").value;

  if (!name || !contact || !address) {
    alert("Please fill in all details.");
    return;
  }

  const ref = "REF" + Date.now().toString().slice(-6);
  const today = new Date();
  const expiry = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000);
  let total = 0;

  let receipt = `
    <div id="receipt-content">
      <button class="close-btn" onclick="document.getElementById('receipt-popup').style.display='none'">×</button>
      <div class="receipt-header">
        <img src="image/logo.png" alt="logo" />
        <div>
          <h2>Wan & Only Bookshop</h2>
          <p>A place where every book finds its reader.</p>
        </div>
      </div>
      <h3>Receipt - ${ref}</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Contact:</strong> ${contact}</p>
      <p><strong>Address:</strong> ${address}</p>
      <hr>
      <ul>
  `;

  cart.forEach(item => {
    total += item.price * item.quantity;
    receipt += `
      <li>
        <img src="${item.image}" alt="${item.title}" />
        <div>
          <strong>${item.title}</strong><br>
          <small>by ${item.author}</small><br>
          Qty: ${item.quantity} - Rs ${item.price * item.quantity}
        </div>
      </li>
    `;
  });

  receipt += `</ul>
      <p><strong>Total:</strong> Rs ${total}</p>
      <p><strong>Issued on:</strong> ${today.toLocaleDateString()}</p>
      <p><strong>Valid Until:</strong> ${expiry.toLocaleDateString()}</p>
      <p style="font-size: 13px;">This receipt is valid for 3 days only. Payment on delivery or pickup.</p>
      <button class="download-btn" onclick="downloadReceiptAsPDF()">Download PDF</button>
    </div>
  `;

  document.getElementById("receipt-popup").innerHTML = receipt;
  document.getElementById("checkout-modal").style.display = "none";
  document.getElementById("receipt-popup").style.display = "flex"; // Centered via flexbox
  document.getElementById("cart-dropdown").style.display = "none";

  cart = [];
  updateCartDropdown();
  updateCartCount();
  saveCart();
}


function downloadReceiptAsPDF() {
  const originalButton = document.querySelector(".download-btn");
  originalButton.style.display = "none"; //  hide button temporarily

  const receiptElement = document.getElementById("receipt-content");

  html2canvas(receiptElement).then(canvas => {
    const imgData = canvas.toDataURL("image/png");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");

    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgWidth = pageWidth - 20;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
    pdf.save("receipt.pdf");

    originalButton.style.display = "inline-block"; //  show it again
  });
}



window.addEventListener("load", () => {
  loadCart();
  updateCartDropdown();
  updateCartCount();

  const modal = document.getElementById("checkout-modal");
  if (modal) {
    modal.style.display = "none";
  }

  const receipt = document.getElementById("receipt-popup");
  if (receipt) {
    receipt.style.display = "none";
  }
});


document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("checkout-modal");
  if (modal) {
    modal.style.display = "none";
  }
});
