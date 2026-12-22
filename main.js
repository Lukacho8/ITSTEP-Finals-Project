import { getProducts } from "./api.js";

const container = document.querySelector("#products");

getProducts().then((products) => {
  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = product.imageUrl;
    img.alt = product.name;

    const title = document.createElement("h2");
    title.textContent = product.name;

    const brand = document.createElement("p");
    brand.textContent = product.brand;

    const price = document.createElement("p");
    price.textContent = `price: ${product.price}`;

    const rating = document.createElement("p");
    rating.textContent = `rating: ${product.rating.toFixed(1)}`;

    const btn = document.createElement("button");
    btn.textContent = "See More";

    card.append(img, title, brand, price, rating, btn);
    container.append(card);
  });
});
