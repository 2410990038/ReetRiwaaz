/* ============================================
   🛍 SHOP BY CATEGORY SECTION
============================================ */
const products = {
    women: [
      { name: "Silk Saree", price: "₹2,499", rating: 4.5, desc: "Elegant ethnic silk saree", image: "https://via.placeholder.com/200x200?text=Silk+Saree" },
      { name: "Lehenga Set", price: "₹4,999", rating: 4.8, desc: "Traditional bridal lehenga", image: "https://via.placeholder.com/200x200?text=Lehenga+Set" },
      { name: "Kurti", price: "₹1,199", rating: 4.3, desc: "Comfortable cotton kurti", image: "https://via.placeholder.com/200x200?text=Kurti" },
    ],
    men: [
      { name: "Sherwani", price: "₹3,999", rating: 4.7, desc: "Royal embroidered sherwani", image: "https://via.placeholder.com/200x200?text=Sherwani" },
      { name: "Kurta Pajama", price: "₹1,799", rating: 4.4, desc: "Classic festive wear", image: "https://via.placeholder.com/200x200?text=Kurta+Pajama" },
      { name: "Nehru Jacket", price: "₹1,299", rating: 4.6, desc: "Stylish Nehru jacket", image: "https://via.placeholder.com/200x200?text=Nehru+Jacket" },
    ],
    kids: [
      { name: "Ethnic Set", price: "₹999", rating: 4.5, desc: "Traditional festive outfit", image: "https://via.placeholder.com/200x200?text=Ethnic+Set" },
      { name: "Kurta Set", price: "₹899", rating: 4.2, desc: "Comfortable cotton kurta", image: "https://via.placeholder.com/200x200?text=Kurta+Set" },
      { name: "Frock", price: "₹1,099", rating: 4.7, desc: "Beautiful party frock", image: "https://via.placeholder.com/200x200?text=Frock" },
    ],
  };
  
  // DOM references
  const categorySection = document.querySelector("section:nth-of-type(2)");
  const productSection = document.getElementById("productSection");
  const productGrid = document.getElementById("productGrid");
  const categoryTitle = document.getElementById("categoryTitle");
  const backButton = document.getElementById("backButton");
  
  // Render product cards dynamically
  function renderProducts(category) {
    if (!productGrid) return;
    categorySection.classList.add("hidden");
    productSection.classList.remove("hidden");
    categoryTitle.textContent = category.toUpperCase() + " COLLECTION";
  
    productGrid.innerHTML = products[category]
      .map(
        p => `
        <div class="bg-white rounded-lg shadow-lg p-4 hover:scale-105 transition">
          <img src="${p.image}" alt="${p.name}" class="rounded-md w-full h-64 object-contain mb-3">
          <h3 class="text-lg font-bold">${p.name}</h3>
          <p class="text-gray-600">${p.desc}</p>
          <p class="text-yellow-500 mt-1">⭐ ${p.rating}</p>
          <p class="text-green-600 font-semibold">${p.price}</p>
          <button class="mt-3 w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600">Add to Bag</button>
        </div>`
      )
      .join("");
  
    // Enable Add to Cart buttons
    document.querySelectorAll("#productGrid button").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = btn.closest("div");
        const name = card.querySelector("h3").textContent;
        const price = card.querySelector(".text-green-600").textContent;
        addToCart(name, price);
      });
    });
  }
  
  document.getElementById("womenCategory")?.addEventListener("click", () => renderProducts("women"));
  document.getElementById("menCategory")?.addEventListener("click", () => renderProducts("men"));
  document.getElementById("kidsCategory")?.addEventListener("click", () => renderProducts("kids"));
  
  backButton?.addEventListener("click", () => {
    productSection.classList.add("hidden");
    categorySection.classList.remove("hidden");
  });
  
  /* ============================================
     🧺 CART SYSTEM (from cart.js + Women’s page)
  ============================================ */
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
  function updateCartDisplay() {
    document.querySelectorAll(".cart-count, #cartCount").forEach(el => {
      el.textContent = cart.length;
    });
    localStorage.setItem("cart", JSON.stringify(cart));
  }
  
  function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();
  
    // Feedback
    alert(`${name} added to cart!`);
  }
  
  function goToCart() {
    window.location.href = "cart.html";
  }
  
  updateCartDisplay();
  
  /* ============================================
     🤖 AI STYLIST SECTION
  ============================================ */
  document.getElementById("upload-image")?.addEventListener("change", e => {
    const file = e.target.files[0];
    if (file) console.log(`AI Stylist image selected: ${file.name}`);
  });
  
  document.querySelector("button.bg-orange-500.text-white.px-8")?.addEventListener("click", () => {
    const file = document.getElementById("upload-image").files[0];
    const desc = document.getElementById("event-description").value.trim();
    if (!file) {
      alert("Please upload an image first!");
      return;
    }
    alert(`✅ AI Stylist received your image${desc ? " with description: " + desc : ""}.`);
  });
  
  /* ============================================
     🧥 AR VIRTUAL TRY-ON SECTION
  ============================================ */
  const userPhoto = document.getElementById("userPhoto");
  const itemPhoto = document.getElementById("itemPhoto");
  const userPreview = document.getElementById("userPreview");
  const itemPreview = document.getElementById("itemPreview");
  const tryOnBtn = document.getElementById("tryOnButton");
  const canvas = document.getElementById("tryOnCanvas");
  const result = document.getElementById("resultContainer");
  
  function previewImage(input, previewEl) {
    input?.addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        previewEl.src = ev.target.result;
        previewEl.classList.remove("hidden");
      };
      reader.readAsDataURL(file);
    });
  }
  previewImage(userPhoto, userPreview);
  previewImage(itemPhoto, itemPreview);
  
    tryOnBtn?.addEventListener("click", () => {
    const userFile = userPhoto?.files[0];
    const itemFile = itemPhoto?.files[0];
    if (!userFile || !itemFile) {
      alert("Please upload both your photo and the item image.");
      return;
    }

    const ctx = canvas.getContext("2d");
    const userImg = new Image();
    const itemImg = new Image();

    userImg.onload = () => {
      canvas.width = userImg.width;
      canvas.height = userImg.height;
      ctx.drawImage(userImg, 0, 0);

      itemImg.onload = () => {
        let scale = 0.5;
        let x = (canvas.width - itemImg.width * scale) / 2;
        let y = (canvas.height - itemImg.height * scale) / 2;
        let dragging = false;
        let lastX, lastY;

        function draw() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(userImg, 0, 0);
          ctx.globalAlpha = 0.7;
          ctx.drawImage(itemImg, x, y, itemImg.width * scale, itemImg.height * scale);
          ctx.globalAlpha = 1;
        }

        draw();
        result.classList.remove("hidden");

        // 🖱️ Drag to move
        canvas.onmousedown = e => {
          if (
            e.offsetX >= x &&
            e.offsetX <= x + itemImg.width * scale &&
            e.offsetY >= y &&
            e.offsetY <= y + itemImg.height * scale
          ) {
            dragging = true;
            lastX = e.offsetX;
            lastY = e.offsetY;
          }
        };

        canvas.onmousemove = e => {
          if (dragging) {
            const dx = e.offsetX - lastX;
            const dy = e.offsetY - lastY;
            x += dx;
            y += dy;
            lastX = e.offsetX;
            lastY = e.offsetY;
            draw();
          }
        };

        canvas.onmouseup = () => (dragging = false);
        canvas.onmouseleave = () => (dragging = false);

        // 🖱️ Scroll to zoom in/out
        canvas.onwheel = e => {
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.05 : -0.05;
          scale = Math.min(Math.max(0.1, scale + delta), 3);
          draw();
        };
      };

      itemImg.src = URL.createObjectURL(itemFile);
    };

    userImg.src = URL.createObjectURL(userFile);
  });

  
  // /* ============================================
  //    👗 PERSONAL AI STYLIST LOGIC
  // ============================================ */
  const uploadInput = document.getElementById("upload-image");
  const eventInput = document.getElementById("event-description");
  
  const resultBox = document.createElement("div");
  resultBox.style.display = "none";
  resultBox.className = "text-center mt-10";
  resultBox.innerHTML = `
    <h3 class="text-2xl font-bold">Recommended Outfit</h3>
    <img id="preview-image" class="mx-auto mt-4 w-48 rounded-lg shadow" />
    <p id="recommendation-text" class="mt-4 text-lg text-gray-600"></p>
  `;
  document.querySelector(".max-w-4xl")?.appendChild(resultBox);
  
  document.querySelector(".max-w-4xl button")?.addEventListener("click", function () {
    if (!uploadInput?.files?.length) {
      alert("⚠ Please upload an image!");
      return;
    }
  
    const previewImage = document.getElementById("preview-image");
    const recommendationText = document.getElementById("recommendation-text");
  
    const file = uploadInput.files[0];
    const imgURL = URL.createObjectURL(file);
    previewImage.src = imgURL;
  
    let desc = eventInput.value.toLowerCase();
    let text = "Perfect outfit suggested for your occasion!";
    if (desc.includes("wedding")) text = "✨ Wedding Look: Royal Sherwani or Heavy Bridal Lehenga!";
    else if (desc.includes("festival")) text = "🎉 Festive Look: Bright Kurti + Dupatta or Kurta + Nehru Jacket!";
    else if (desc.includes("party")) text = "💃 Party Look: Indo-Western Fusion Outfit!";
    else if (desc.includes("casual")) text = "🌼 Casual Look: Comfortable Kurta / Saree with minimal design!";
  
    recommendationText.innerText = text;
    resultBox.style.display = "block";
    resultBox.scrollIntoView({ behavior: "smooth" });
  });
  
 


  /* ============================================
     🔐 LOGIN & SIGNUP FUNCTIONALITY
  ============================================ */
  document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");
  
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value.trim();
        const password = loginForm.querySelector('input[type="password"]').value.trim();
        const savedUser = JSON.parse(localStorage.getItem("user"));
  
        if (savedUser && savedUser.email === email && savedUser.password === password) {
          alert("✅ Login successful!");
          window.location.href = "index.html";
        } else {
          alert("❌ Invalid email or password.");
        }
      });
    }
  
    if (signupForm) {
      signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inputs = signupForm.querySelectorAll("input");
        const fullName = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const password = inputs[2].value.trim();
        const confirmPassword = inputs[3].value.trim();
  
        if (!fullName || !email || !password || !confirmPassword) {
          alert("⚠ Please fill out all fields!");
          return;
        }
        if (password !== confirmPassword) {
          alert("⚠ Passwords do not match!");
          return;
        }
  
        const user = { fullName, email, password };
        localStorage.setItem("user", JSON.stringify(user));
        alert("🎉 Sign-up successful! You can now log in.");
        signupForm.reset();
        signupForm.classList.add("hidden");
        loginForm.classList.remove("hidden");
      });
    }
  });