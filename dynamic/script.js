const index = location.pathname.includes("index.html")
let gal = document.getElementById("gallery")
let searchInput = document.getElementById("gop")

let productdata = [];
if (index) {

    fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(data => {

            productdata = data;
            display(productdata)

        });
    function display(products) {
        gal.innerHTML = "";
        products.forEach(product => {
            let car = document.createElement("div")
            car.className = "card"


            car.innerHTML = `
                   
                   <h4>${product.title}</h4>
                    <h3> ${product.category}</h3>
                  <img src="${product.image}" >
                  <h4>${product.price}</h4>
                  <a href="product.html?id=${product.id}">View Details</a>
                 `  ;

            gal.appendChild(car)
        });
    }
}
else if (location.pathname.includes("product.html")) {

    const params = new URLSearchParams(location.search);
    const productId = params.get("id");


    fetch(`https://fakestoreapi.com/products/${productId}`)
        .then(res => res.json())
        .then(product => {
            const detail = document.getElementById("product-detail");
            detail.innerHTML = `
        <img src="${product.image}" alt="${product.title}" />
        <h2>${product.title}</h2>
        <p><strong>Price:</strong> $${product.price}</p>
        <p>${product.description}</p>
      `;
        })
        .catch(err => console.error("Failed to load product:", err));
}


searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filtered = productdata.filter((product) =>
        product.category.toLowerCase().includes(searchTerm)
    );
    display(filtered);
});
