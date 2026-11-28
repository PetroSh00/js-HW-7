import "./styles.css";

import layoutTemplate from "./templates/layout.hbs";
import productListTemplate from "./templates/product-list.hbs";
import { products } from "./data.js";

// In-memory store only: state lives until the page is reloaded.
// There is intentionally NO localStorage / sessionStorage here.
let items = [...products];

const app = document.querySelector("#app");
app.innerHTML = layoutTemplate();

const form = document.querySelector("#product-form");
const list = document.querySelector(".product-list");
const emptyMessage = document.querySelector(".empty");

const getNextId = () =>
  items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;

const renderList = () => {
  list.innerHTML = productListTemplate({ products: items });
  emptyMessage.hidden = items.length > 0;
};

const addProduct = ({ name, price, description }) => {
  items = [
    ...items,
    {
      id: getNextId(),
      name: name.trim(),
      price: Number(price),
      description: description.trim(),
    },
  ];
  renderList();
};

const deleteProduct = (id) => {
  items = items.filter((item) => item.id !== id);
  renderList();
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = formData.get("name")?.trim();
  const price = formData.get("price");
  const description = formData.get("description")?.trim();

  if (!name || !description || price === "" || Number(price) < 0) return;

  addProduct({ name, price, description });
  form.reset();
  form.elements.name.focus();
});

list.addEventListener("click", (event) => {
  const deleteButton = event.target.closest('[data-action="delete"]');
  if (!deleteButton) return;

  deleteProduct(Number(deleteButton.dataset.id));
});

renderList();
