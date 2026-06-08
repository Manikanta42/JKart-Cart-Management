let item1 = {
    id: 101,
    Category: "Jewellery",
    image: "./images/jewellery.jpg",
    rating: "4.6",
    price: 4000,
    qty: 1
};

let item2 = {
    id: 102,
    Category: "Electronics",
    image: "./images/Electronics.avif",
    rating: "4.8",
    price: 5000,
    qty: 1
};

let item3 = {
    id: 103,
    Category: "Clothing",
    image: "./images/Clothing.jpg",
    rating: "4.9",
    price: 6000,
    qty: 1
};

let item4 = {
    id: 104,
    Category: "Bags",
    image: "./images/Bags.webp",
    rating: "4.5",
    price: 3500,
    qty: 1
};

let arr = [item1, item2, item3, item4];

// Display Products
function displayProducts(items) {
    let str = '';
    let total = 0;

    items.forEach((item) => {
        let { id, Category, image, rating, price, qty } = item;

        total += price * qty;

        str += `
        <tr>
            <td>${id}</td>
            <td>${Category}</td>
            <td>
                <img src="${image}" alt="${Category}">
            </td>
            <td>⭐ ${rating}</td>
            <td>₹ ${price}</td>
            <td>
                <button onclick="decQty(${id})">➖</button>
                <span class="fw-bold mx-2">${qty}</span>
                <button onclick="incQty(${id})">➕</button>
            </td>
            <td>₹ ${price * qty}</td>
        </tr>`;
    });

    document.getElementById('display-data').innerHTML = str;
    document.getElementById('total-amount').innerText = `₹ ${total}`;
}

displayProducts(arr);

// Increment Quantity
function incQty(id) {
    arr = arr.map((product) => {
        if (product.id === id) {
            return {
                ...product,
                qty: product.qty + 1
            };
        }
        return product;
    });

    displayProducts(arr);
}

// Decrement Quantity
function decQty(id) {
    arr = arr.map((product) => {
        if (product.id === id) {
            return {
                ...product,
                qty: product.qty > 1 ? product.qty - 1 : 1
            };
        }
        return product;
    });

    displayProducts(arr);
}