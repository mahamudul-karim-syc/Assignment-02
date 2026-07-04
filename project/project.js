const loadallproduct = () => {
  fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=a')
    .then(res => res.json())
    .then(data => {
      displayproduct(data.drinks);
    });
};

document.getElementById("search-form").addEventListener("submit", (even) => {
  even.preventDefault();
  const inputvalue = document.getElementById("search-input").value;

  if (inputvalue == "") {
    return;
  }

  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${inputvalue}`)
    .then(res => res.json())
    .then(data => {
      displayproduct(data.drinks);
    });
});

const displayproduct = (products) => {
  const productContainer = document.getElementById("product-container");
  productContainer.innerHTML = "";

  if (!products) {
    productContainer.innerHTML = `<h3>Product not found</h3>`;
    return;
  }

  products.forEach(product => {
    const div = document.createElement('div');
    div.classList.add('pro-item');

    div.innerHTML = `
      <img class="img-card" src="${product.strDrinkThumb}">
      <h5>Name: ${product.strDrink.slice(0, 20)}</h5>
      <p>Category: ${product.strCategory}</p>
      <p><b>Instruction:</b> 
        ${product.strInstructions ? product.strInstructions.slice(0, 15) : ""}...
      </p>
      <div>
        
       <button onclick="handleaddtocart('${product.strDrink}', '${product.strDrinkThumb}')">
  Add to cart
</button>
        <button onclick="singleProdect('${product.idDrink}')">Details</button>
      </div>
    `;

    productContainer.appendChild(div);
  });
};
const handleaddtocart = (name, img) => {
    const countElement = document.getElementById("count");
    let count = parseInt(countElement.innerText) || 0;
    if (count >= 7) {
        alert("You can not add more than 7 drinks");
        return;
    }
    count++;
    countElement.innerText = count;
    const container = document.getElementById("cart-container");
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
        <div class="cart-content">
        <span>${count}</span>
        <img class="img-cart" src="${img}">
        <span>${name.slice(0,10)}</span>
        </div>
    `;
    container.appendChild(div);
};

const singleProdect = (id) => {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res => res.json())
    .then(data => {

      const drink = data.drinks[0]; 

      const modalBody = document.getElementById("modal-body");

      modalBody.innerHTML = `
        <img src="${drink.strDrinkThumb}" class="img-fluid mb-3">
        <h4>${drink.strDrink}</h4>
        <p> ${drink.strCategory}</p>
        <p>${drink.strInstructions}</p>
      `;

      const modal = new bootstrap.Modal(document.getElementById('productModal'));
      modal.show();
    });
};
loadallproduct();