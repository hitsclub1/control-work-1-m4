const API = "http://localhost:8000/products";
const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const priceSelect = document.getElementById("priceSelect");

let productsData = [];

async function getProducts() {
  const res = await fetch(API);
  productsData = await res.json();
  renderProducts(productsData);
}

function renderProducts(list) {
  productsContainer.innerHTML = "";

  list.forEach(product => {
    const col = document.createElement("div");
    col.className = "col-4";

    col.innerHTML = `
      <div class="card">
        <img src="${product.image}" alt="">
        <h4>${product.title}</h4>
       
        <strong>${product.price} $</strong>
      </div>
    `;
    productsContainer.appendChild(col);
  });
}



function searchProducts() {
  const value = searchInput.value.trim().toLowerCase(); 

  if (!value) {
    renderProducts(productsData); 
    
  }

 
  
  const filtered = productsData.filter(item => {
    return (
      String(item.id).toLowerCase().includes(value) 
    );
  });

  renderProducts(filtered);
}



function sortByPrice() {
  let sorted = [...productsData];

  if (priceSelect.value === "more") {
    sorted.sort((a, b) => b.value- a.value);
  }

  if (priceSelect.value === "less") {
    sorted.sort((a, b) => a.value - b.value);
  }

  renderProducts(sorted);
}

function renderProducts(list) {
  productsContainer.innerHTML = "";

  list.forEach(product => {
    const col = document.createElement("div");
    col.className = "col-4";

    col.innerHTML = `
      <div class="card">
        <img src="${product.image}" alt="">
        <h4>${product.title}</h4>
        <strong>${product.price} $</strong>

        <button class="delete-btn" data-id="${product.id}">
          Удалить
        </button>
      </div>
    `;

    productsContainer.appendChild(col);
  });

  addDeleteHandlers();
}
function addDeleteHandlers() {
  const deleteBtns = document.querySelectorAll(".delete-btn");

  deleteBtns.forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;

      const confirmDelete = confirm("Вы уверены, что хотите удалить товар?");
      if (!confirmDelete) return;

      await deleteProduct(id);
    });
  });
}
async function deleteProduct(id) {
  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    // обновляем список после удаления
    productsData = productsData.filter(item => item.id != id);
    renderProducts(productsData);

  } catch (error) {
    console.error("Ошибка удаления:", error);
  }
}

searchBtn.addEventListener("click", searchProducts);

searchInput.addEventListener("input", () => {
  if (searchInput.value === "") {
    renderProducts(productsData);
  }
});

priceSelect.addEventListener("change", sortByPrice);

getProducts();
