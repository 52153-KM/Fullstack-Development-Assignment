const getResponse = await fetch("https://localhost:7273/products");
const productsJson = await getResponse.json();
const productsList = document.querySelector("ul[name='products_list']");
for(let i = 0; i < productsJson.length; i++) {
    const product = productsJson[i];
    const { name, price, count  } = product;

    const newLi = document.createElement("li");
    newLi.innerText = `Name: ${name}, Count: ${count}, Price: ${price}`;
    productsList.appendChild(newLi);
}

const form = document.querySelector("form");
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const body = {
        name: formData.get("Name"),
        count: formData.get("Count"),
        price: parseFloat(formData.get("Price")),
    }

    await fetch("https://localhost:7273/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body),
    });

    location.reload();
});

const button = document.getElementById("CreateProduct");

button.addEventListener("click", function() {
    alert("Product Created");
});