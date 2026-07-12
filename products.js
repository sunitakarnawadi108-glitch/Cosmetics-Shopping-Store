const products = [
    {
        id: 1,
        name: "Lipstick",
        price: 299,
        image: "https://www.lakmesalon.in/cdn/shop/files/29671_H-8901030974182.jpg?v=1699360517&width=1946"
    },
    {
        id: 2,
        name: "Serum",
        price: 500,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRvZQpxkBhY_HGE7f3AV5E45s2EOPbtCKZWlqBctYKHUZrV8caYI0otnxlTIrqh1_f8Q2GKcbph2H4wfCsM-BeaX1ZUv40PQsGT7I2bA_zohSsESxTWbo_RQOOQ"
    },
    {
        id: 3,
        name: "Primer",
        price: 150,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ7TUc6o0vsIQsjRg257LVptnprhtFu50o17z4yiNCO37FHqN7CGRjcxYrw4PbmFrMDEBukLzra4JS3ATk7R1j67Q_KY9FdE9Pg27e3W8LfcvFXA-hEhKcNBw"
    },
    {
        id: 4,
        name: "Foundation",
        price: 399,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQNNmMtBa52fQZtzOSYivRFhvzcXgJ4WX-nBq0QJC8S2QVowk-5mNpbC2NaCcrRI-poSCNa4AVr_wg0BcqoEKz90tLJw1fnZi5XCIvnIsSm65fOs-FknijFIwQ"
    },
    {
        id: 5,
        name: "Concealer",
        price: 249,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_VtpIm4PtMW6nBLn6iC8xrnX5r0-3iOFjfPpnUQ1vnw&s=10"
    },
    {
        id: 6,
        name: "Mascara",
        price: 199,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiaJPEtZpKq9w1_XYZ4vwwlRYlMqQCPdrWsa7JoPOy0w&s"
    },
    {
        id: 7,
        name: "Eyeliner",
        price: 120,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1MDNTQ6pDtpExAXmPQsBD-mTEqG-Ytd52FnqasB0dMAT1AaUEWpJqxfw9&s=10"
    },
    {
        id: 8,
        name: "Blush",
        price: 275,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWaEe63SkiP0_7h005CQo7giMKAqilPI9cgI9FpHiA8Q&s=10"
    },
    {
        id: 9,
        name: "Highlighter",
        price: 350,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSxC2rzfpVARJcTFwYP058QEG8d-XROiLrQ9w25nFHYQ&s=10"
    },
    {
        id: 10,
        name: "Setting Powder",
        price: 299,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRupOUXF39hUj_PhKBt50gvmU8ttAOVIYZfpB9Whdnk_A&s=10"
    },
    {
        id: 11,
        name: "Setting Spray",
        price: 450,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzzKV1Gf3269ePxH7Bz-7q0I10Hu80AYHbEKxS3aNAjQ&s"
    },
    {
        id: 12,
        name: "Lip Gloss",
        price: 180,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTihb7r_FuBPdYQDTWrwLrIq2rybe3DPAbgeFLDIxaUnQ&s"
    },
    {
        id: 13,
        name: "Eye Shadow Palette",
        price: 699,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3V4hFqPOWK9dFTkTqiMjycrmg2QqcPNWHwPT89WNYVw&s=10"
    },
    {
        id: 14,
        name: "Face Moisturizer",
        price: 320,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_R8uQ3UcFj5nNLSHlVQPUleYUUbqK9sYhK3omZoZtkA&s=10"
    },
    {
        id: 15,
        name: "Sunscreen SPF 50",
        price: 400,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP_jNQim08aLosjvbwLGFCb_qXmRawxuh47YNzRXtEsQ&s=10"
    },
    {
        id: 16,
        name: "Cleansing Balm",
        price: 350,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ84wVVIZDudHu1T840TGwg7ExcLVspOv8KakVhowBow&s=10"
    },
    {
        id: 17,
        name: "Face Toner",
        price: 210,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO7NQKT7FpfFV0iD9Zpw4vx7__46_C0jITuKkhwcAVag&s=10"
    },
    {
        id: 18,
        name: "Sheet Mask",
        price: 99,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYMQDLXfjwkuVT-0Kwt5WmffwcIsnWf1FCtsXjIhMYCg&s=10"
    },
    {
        id: 19,
        name: "Nail Polish",
        price: 85,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfAQV13rwxcH7snErgNQDT1tpBL-fUDo_--CyCOU6Zgw&s=10"
    },
    {
        id: 20,
        name: "Eyebrow Pencil",
        price: 140,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWkKMbOsTwYr65pm1g-e3ThznWFxJ8w9YdXOPJHMqVTXBXJ7BPQt1zE_o&s"
    }
];

const productDiv = document.getElementById("products");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

products.map((product) => {
    productDiv.innerHTML += `
    <div class="card">
        <img src="${product.image}">
        <h2>${product.name}</h2>
        <p>${product.price}</p>
        <button onclick="addToCart(${product.id})">
            Add To Cart
        </button>
    </div>
    `;
});

function addToCart(id) {
    const product = products.find((item) => item.id == id);
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product Added Successfully");
}

function goToCart() {
    window.location.href = "cart.html";
}

function logout() {
    window.location.href = "index.html";
}