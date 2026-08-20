let currentCategory = "all";

/* ================= DISPLAY PRODUCTS ================= */

function displayProducts(list) {
  const grid = document.getElementById("productGrid");

  if (!grid) return;

  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = `

            <div style="
                grid-column: 1/-1;
                text-align:center;
                padding:40px;
            ">

                <h3>
                    No donuts found
                </h3>

                <p>
                    Try another search or filter.
                </p>

            </div>

        `;

    return;
  }

  list.forEach((product) => {
    grid.innerHTML += `

            <div class="product-card">

                <div
                    class="product-image"
                    onclick="previewProduct(${product.id})">

                    <img
        src="${product.image}"
        alt="${product.name}">

                </div>


                <div class="product-info">

                    <h3>
                        ${product.name}
                    </h3>

                    <p>
                        ${product.description}
                    </p>


                    <div class="product-bottom">

                        <span class="product-price">
                            ₹${product.price}
                        </span>

                        <button
                            class="add-cart"
                            onclick="addToCart(${product.id})">

                            Add

                        </button>

                    </div>

                </div>

            </div>

        `;
  });
}

/* ================= FILTER ================= */

function applyFilters() {
  const search = document.getElementById("searchInput").value.toLowerCase();

  const flavor = document.getElementById("flavorFilter").value;

  const price = document.getElementById("priceFilter").value;

  let result = products;

  /* Category */

  if (currentCategory !== "all") {
    result = result.filter((product) => product.category === currentCategory);
  }

  /* Search */

  if (search !== "") {
    result = result.filter((product) =>
      product.name.toLowerCase().includes(search),
    );
  }

  /* Flavor */

  if (flavor !== "all") {
    result = result.filter((product) => product.flavor === flavor);
  }

  /* Price */

  if (price === "under150") {
    result = result.filter((product) => product.price < 150);
  }

  if (price === "150to200") {
    result = result.filter(
      (product) => product.price >= 150 && product.price <= 200,
    );
  }

  if (price === "above200") {
    result = result.filter((product) => product.price > 200);
  }

  displayProducts(result);
}

/* ================= CATEGORY ================= */

function filterCategory(category) {
  currentCategory = category;

  applyFilters();
}

/* ================= IMAGE PREVIEW ================= */

function previewProduct(id) {
  const product = products.find((item) => item.id === id);

  if (!product) return;

  const modal = document.createElement("div");

  modal.className = "modal show";

  modal.innerHTML = `

        <div class="cart-box"
             style="text-align:center;">

            <button
                onclick="this.parentElement.parentElement.remove()"
                style="
                    float:right;
                    border:none;
                    background:none;
                    font-size:20px;
                    cursor:pointer;
                ">

                ✕

            </button>

           <div style="width: 100%; height: 150px; overflow: hidden;">
    <img 
        src="${product.image}" 
        alt="${product.name}" 
        style="
            width: 100%;
            height: 150px;
            object-fit: cover;
            display: block;
        "
    >
</div>

            <h2>
                ${product.name}
            </h2>

            <p>
                ${product.description}
            </p>

            <h3 style="
                color:#ec4899;
                margin:15px;
            ">

                ₹${product.price}

            </h3>

            <button
                class="primary-btn"
                onclick="
                    addToCart(${product.id});
                    this.parentElement.parentElement.remove();
                ">

                Add to Cart

            </button>

        </div>

    `;

  document.body.appendChild(modal);
}
