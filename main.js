let getListProducts = document.querySelector('.list-products');

function renderProducts(products) {
  getListProducts.innerHTML = products.map((singleBook) => {
    return `<p>${singleBook.title}</p>`;
  }).join(' ');
}

async function fetchListProducts() {
  try {
    const apiResponse = await fetch('http://localhost:3000/api/books', {
      method: 'GET',
    });
    const result = await apiResponse.json();
    console.log(result);

    if (result?.books?.length > 0) {
      renderProducts(result?.books);
    }
  } catch (error) {
    console.log(error);
  }
}

fetchListProducts();
