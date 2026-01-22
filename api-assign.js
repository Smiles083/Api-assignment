const essentials = document.querySelector(".essentials");

async function getEssentials() {
  try {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();

    data.products.forEach((product) => {
      const card = document.createElement("div");
      card.className =
        "bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition duration-300";

      card.innerHTML = `
        <img
          src="${product.thumbnail}"
          alt="${product.title}"
          class="w-full h-48 object-cover"
        />
        <div class="p-4">
          <h2 class="text-lg font-semibold text-gray-800 mb-1">${product.title}</h2>
          <p class="text-gray-600 text-sm mb-2">${product.brand}</p>
          <p class="text-blue-500 font-bold mb-2">$${product.price}</p>
          <span
            class="inline-block bg-gray-200 text-gray-700 text-xs font-medium px-2 py-1 rounded-full"
          >
            ${product.category}
          </span>
        </div>
      `;

      essentials.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching products:", error);

    essentials.innerHTML = `
      <p class="text-red-500 text-center col-span-full">
        Failed to load products. Please try again later.
      </p>
    `;
  }
}

getEssentials();
