const products = [
  { name: "Headphones", price: "₹7999", desc: "Noise cancelling" },
  { name: "Smartwatch", price: "₹12999", desc: "Fitness tracking" },
  { name: "Mouse", price: "₹2499", desc: "Gaming mouse" },
  { name: "Laptop Stand", price: "₹1999", desc: "Adjustable" },
  { name: "Keyboard", price: "₹2999", desc: "Mechanical" },
  { name: "Monitor", price: "₹9999", desc: "HD Display" }
];

let page = 1;
const perPage = 2;

function show() {
  let start = (page - 1) * perPage;
  let end = start + perPage;

  let data = products.slice(start, end);

  let html = "";

  data.forEach(p => {
    html += `
      <tr>
        <td>${p.name}</td>
        <td>IMG</td>
        <td>${p.price}</td>
        <td>${p.desc}</td>
      </tr>
    `;
  });

  document.getElementById("tableBody").innerHTML = html;


}

function next() {
  if (page < Math.ceil(products.length / perPage)) {
    page++;
    show();
  }
}

function prev() {
  if (page > 1) {
    page--;
    show();
  }
}

show();