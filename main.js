// Data
let defaultProducts = [
    {
        id: 1001,
        name: "iPhone 15 Pro",
        price: 55000,
        count: 5,
        category: "phone",
        details: "Apple flagship smartphone with A17 Pro chip."
    },
    {
        id: 1002,
        name: "Samsung Galaxy S24",
        price: 43000,
        count: 8,
        category: "phone",
        details: "High-end Android phone with AMOLED display."
    },
    {
        id: 1003,
        name: "Xiaomi 14",
        price: 29000,
        count: 10,
        category: "phone",
        details: "Powerful smartphone with Leica cameras."
    },
    {
        id: 1004,
        name: "Google Pixel 8",
        price: 35000,
        count: 4,
        category: "phone",
        details: "Pure Android experience with AI features."
    },
    {
        id: 1005,
        name: "OnePlus 12",
        price: 33000,
        count: 6,
        category: "phone",
        details: "Fast performance with Snapdragon processor."
    },
    {
        id: 1006,
        name: "MacBook Air M3",
        price: 67000,
        count: 3,
        category: "labtop",
        details: "Lightweight laptop powered by Apple M3."
    },
    {
        id: 1007,
        name: "Dell XPS 15",
        price: 62000,
        count: 5,
        category: "labtop",
        details: "Premium Windows laptop for professionals."
    },
    {
        id: 1008,
        name: "HP Spectre x360",
        price: 58000,
        count: 4,
        category: "labtop",
        details: "Convertible touchscreen laptop."
    },
    {
        id: 1009,
        name: "Lenovo Legion 5",
        price: 47000,
        count: 7,
        category: "labtop",
        details: "Gaming laptop with RTX graphics."
    },
    {
        id: 1010,
        name: "ASUS ROG Zephyrus",
        price: 69000,
        count: 2,
        category: "labtop",
        details: "High-performance gaming notebook."
    },
    {
        id: 1011,
        name: "Apple Watch Series 9",
        price: 22000,
        count: 8,
        category: "wristwatch",
        details: "Smartwatch with advanced health tracking."
    },
    {
        id: 1012,
        name: "Samsung Galaxy Watch 6",
        price: 14500,
        count: 10,
        category: "wristwatch",
        details: "Wear OS smartwatch with fitness features."
    },
    {
        id: 1013,
        name: "Huawei Watch GT4",
        price: 11000,
        count: 6,
        category: "wristwatch",
        details: "Elegant smartwatch with long battery life."
    },
    {
        id: 1014,
        name: "Amazfit GTR 4",
        price: 8500,
        count: 9,
        category: "wristwatch",
        details: "Affordable smartwatch with GPS."
    },
    {
        id: 1015,
        name: "Garmin Forerunner 255",
        price: 18000,
        count: 4,
        category: "wristwatch",
        details: "Running watch with advanced metrics."
    },
    {
        id: 1016,
        name: "AirPods Pro 2",
        price: 13000,
        count: 12,
        category: "airpods",
        details: "Wireless earbuds with ANC."
    },
    {
        id: 1017,
        name: "Galaxy Buds 3",
        price: 7000,
        count: 15,
        category: "airpods",
        details: "Comfortable earbuds with deep bass."
    },
    {
        id: 1018,
        name: "Sony WF-1000XM5",
        price: 12000,
        count: 6,
        category: "airpods",
        details: "Premium noise cancelling earbuds."
    },
    {
        id: 1019,
        name: "JBL Tune Flex",
        price: 4200,
        count: 11,
        category: "airpods",
        details: "True wireless earbuds with clear sound."
    },
    {
        id: 1020,
        name: "Anker Soundcore Liberty 4",
        price: 5000,
        count: 9,
        category: "airpods",
        details: "Wireless earbuds with spatial audio."
    },
    {
        id: 1021,
        name: "iPad Air",
        price: 32000,
        count: 7,
        category: "tablet",
        details: "Powerful tablet with M2 chip."
    },
    {
        id: 1022,
        name: "Galaxy Tab S9",
        price: 28000,
        count: 5,
        category: "tablet",
        details: "Android tablet with AMOLED screen."
    },
    {
        id: 1023,
        name: "Xiaomi Pad 6",
        price: 16000,
        count: 8,
        category: "tablet",
        details: "Affordable tablet for work and study."
    },
    {
        id: 1024,
        name: "Amazon Fire HD 10",
        price: 8500,
        count: 12,
        category: "tablet",
        details: "Budget tablet for entertainment."
    },
    {
        id: 1025,
        name: "Lenovo Tab P12",
        price: 18000,
        count: 4,
        category: "tablet",
        details: "Large display with Dolby Atmos."
    },
    {
        id: 1026,
        name: "Sony WH-1000XM5",
        price: 17000,
        count: 5,
        category: "headphone",
        details: "Noise cancelling over-ear headphones."
    },
    {
        id: 1027,
        name: "JBL Live 660NC",
        price: 9500,
        count: 8,
        category: "headphone",
        details: "Wireless headphones with rich sound."
    },
    {
        id: 1028,
        name: "Beats Studio Pro",
        price: 18000,
        count: 3,
        category: "headphone",
        details: "Premium headphones with Apple support."
    },
    {
        id: 1029,
        name: "Anker Q45",
        price: 6500,
        count: 9,
        category: "headphone",
        details: "Affordable ANC headphones."
    },
    {
        id: 1030,
        name: "Logitech G Pro X",
        price: 5200,
        count: 10,
        category: "headphone",
        details: "Gaming headset with surround sound."
    },
    {
        id: 1031,
        name: "Logitech MX Master 3S",
        price: 5200,
        count: 15,
        category: "mouse",
        details: "Wireless productivity mouse."
    },
    {
        id: 1032,
        name: "Razer DeathAdder V3",
        price: 3900,
        count: 10,
        category: "mouse",
        details: "Gaming mouse with optical sensor."
    },
    {
        id: 1033,
        name: "SteelSeries Rival 5",
        price: 3300,
        count: 7,
        category: "mouse",
        details: "Versatile gaming mouse."
    },
    {
        id: 1034,
        name: "Apple Magic Mouse",
        price: 4500,
        count: 4,
        category: "mouse",
        details: "Minimal wireless mouse."
    },
    {
        id: 1035,
        name: "HP Wireless Mouse",
        price: 900,
        count: 20,
        category: "mouse",
        details: "Reliable office mouse."
    },
    {
        id: 1036,
        name: "Logitech MX Keys",
        price: 4800,
        count: 6,
        category: "keyboard",
        details: "Premium wireless keyboard."
    },
    {
        id: 1037,
        name: "Keychron K2",
        price: 3900,
        count: 7,
        category: "keyboard",
        details: "Mechanical keyboard for developers."
    },
    {
        id: 1038,
        name: "Razer BlackWidow V4",
        price: 6100,
        count: 5,
        category: "keyboard",
        details: "RGB mechanical gaming keyboard."
    },
    {
        id: 1039,
        name: "Redragon K552",
        price: 1800,
        count: 12,
        category: "keyboard",
        details: "Compact mechanical keyboard."
    },
    {
        id: 1040,
        name: "Apple Magic Keyboard",
        price: 5200,
        count: 4,
        category: "keyboard",
        details: "Slim wireless keyboard."
    },
    {
        id: 1041,
        name: "Canon EOS R50",
        price: 42000,
        count: 3,
        category: "camera",
        details: "Mirrorless camera for creators."
    },
    {
        id: 1042,
        name: "Sony ZV-E10",
        price: 39000,
        count: 4,
        category: "camera",
        details: "Vlogging camera with interinputable lens."
    },
    {
        id: 1043,
        name: "Nikon Z30",
        price: 36000,
        count: 2,
        category: "camera",
        details: "Compact mirrorless camera."
    },
    {
        id: 1044,
        name: "GoPro Hero 13",
        price: 25000,
        count: 8,
        category: "camera",
        details: "Action camera for adventure."
    },
    {
        id: 1045,
        name: "DJI Osmo Action 5",
        price: 23000,
        count: 5,
        category: "camera",
        details: "Waterproof action camera."
    },
    {
        id: 1046,
        name: "Samsung 55 Smart TV",
        price: 28000,
        count: 5,
        category: "tv",
        details: "4K UHD Smart TV."
    },
    {
        id: 1047,
        name: "LG OLED C4",
        price: 62000,
        count: 2,
        category: "tv",
        details: "Premium OLED television."
    },
    {
        id: 1048,
        name: "TCL 50 QLED",
        price: 19000,
        count: 6,
        category: "tv",
        details: "QLED Smart TV with HDR."
    },
    {
        id: 1049,
        name: "Hisense 43 Smart TV",
        price: 14000,
        count: 8,
        category: "tv",
        details: "Affordable Android TV."
    },
    {
        id: 1050,
        name: "Xiaomi TV A Pro",
        price: 17500,
        count: 5,
        category: "tv",
        details: "4K Smart TV with Google TV."
    },
    {
        id: 1051,
        name: "Realme GT 7",
        price: 26000,
        count: 9,
        category: "phone",
        details: "Fast Android phone with AMOLED display."
    },
    {
        id: 1052,
        name: "Nothing Phone 3",
        price: 31000,
        count: 6,
        category: "phone",
        details: "Unique transparent design with Glyph interface."
    },
    {
        id: 1053,
        name: "Motorola Edge 50",
        price: 24000,
        count: 7,
        category: "phone",
        details: "Slim smartphone with OLED display."
    },
    {
        id: 1054,
        name: "Honor Magic 6",
        price: 36000,
        count: 4,
        category: "phone",
        details: "Premium phone with excellent cameras."
    },
    {
        id: 1055,
        name: "Oppo Find X8",
        price: 34000,
        count: 5,
        category: "phone",
        details: "Powerful smartphone with fast charging."
    },
    {
        id: 1056,
        name: "MSI Katana 15",
        price: 51000,
        count: 4,
        category: "labtop",
        details: "Gaming laptop with RTX graphics."
    },
    {
        id: 1057,
        name: "Acer Nitro 5",
        price: 42000,
        count: 8,
        category: "labtop",
        details: "Affordable gaming laptop."
    },
    {
        id: 1058,
        name: "ASUS Vivobook 15",
        price: 26000,
        count: 10,
        category: "labtop",
        details: "Everyday laptop for work and study."
    },
    {
        id: 1059,
        name: "Lenovo ThinkPad X1",
        price: 59000,
        count: 3,
        category: "labtop",
        details: "Business laptop with premium build."
    },
    {
        id: 1060,
        name: "Huawei MateBook D16",
        price: 35000,
        count: 6,
        category: "labtop",
        details: "Large screen productivity laptop."
    },
    {
        id: 1061,
        name: "Fitbit Versa 4",
        price: 9500,
        count: 8,
        category: "wristwatch",
        details: "Fitness smartwatch with GPS."
    },
    {
        id: 1062,
        name: "Apple Watch Ultra 2",
        price: 39000,
        count: 2,
        category: "wristwatch",
        details: "Rugged smartwatch for adventure."
    },
    {
        id: 1063,
        name: "Noise ColorFit Pro",
        price: 4200,
        count: 15,
        category: "wristwatch",
        details: "Budget smartwatch with health tracking."
    },
    {
        id: 1064,
        name: "CMF Watch Pro",
        price: 4800,
        count: 11,
        category: "wristwatch",
        details: "Stylish smartwatch with AMOLED display."
    },
    {
        id: 1065,
        name: "Realme Watch S2",
        price: 3900,
        count: 12,
        category: "wristwatch",
        details: "Affordable smartwatch for daily use."
    },
    {
        id: 1066,
        name: "AirPods 3",
        price: 9000,
        count: 14,
        category: "airpods",
        details: "Wireless earbuds with spatial audio."
    },
    {
        id: 1067,
        name: "Nothing Ear",
        price: 6500,
        count: 9,
        category: "airpods",
        details: "Transparent earbuds with ANC."
    },
    {
        id: 1068,
        name: "Huawei FreeBuds Pro",
        price: 7000,
        count: 8,
        category: "airpods",
        details: "Premium earbuds with clear calls."
    },
    {
        id: 1069,
        name: "Oppo Enco Air 3",
        price: 3000,
        count: 18,
        category: "airpods",
        details: "Budget wireless earbuds."
    },
    {
        id: 1070,
        name: "Realme Buds Air 6",
        price: 3600,
        count: 13,
        category: "airpods",
        details: "Comfortable earbuds with ANC."
    },
    {
        id: 1071,
        name: "iPad Mini",
        price: 27000,
        count: 6,
        category: "tablet",
        details: "Compact tablet with powerful processor."
    },
    {
        id: 1072,
        name: "Huawei MatePad 11",
        price: 19000,
        count: 7,
        category: "tablet",
        details: "Tablet with smooth 120Hz display."
    },
    {
        id: 1073,
        name: "Redmi Pad Pro",
        price: 17000,
        count: 9,
        category: "tablet",
        details: "Large tablet for entertainment."
    },
    {
        id: 1074,
        name: "OnePlus Pad 2",
        price: 23000,
        count: 5,
        category: "tablet",
        details: "Premium Android tablet."
    },
    {
        id: 1075,
        name: "Honor Pad X9",
        price: 12000,
        count: 10,
        category: "tablet",
        details: "Affordable tablet with stereo speakers."
    },
    {
        id: 1076,
        name: "Bose QuietComfort",
        price: 18500,
        count: 4,
        category: "headphone",
        details: "Premium ANC headphones."
    },
    {
        id: 1077,
        name: "Sony CH720N",
        price: 8500,
        count: 8,
        category: "headphone",
        details: "Wireless headphones with noise cancellation."
    },
    {
        id: 1078,
        name: "JBL Tune 770NC",
        price: 6800,
        count: 9,
        category: "headphone",
        details: "Comfortable wireless headphones."
    },
    {
        id: 1079,
        name: "HyperX Cloud II",
        price: 4200,
        count: 11,
        category: "headphone",
        details: "Gaming headset with surround sound."
    },
    {
        id: 1080,
        name: "Corsair HS80",
        price: 6000,
        count: 7,
        category: "headphone",
        details: "Wireless gaming headset."
    },
    {
        id: 1081,
        name: "Razer Basilisk V3",
        price: 3700,
        count: 10,
        category: "mouse",
        details: "Gaming mouse with RGB lighting."
    },
    {
        id: 1082,
        name: "Logitech G502 X",
        price: 4500,
        count: 6,
        category: "mouse",
        details: "High precision gaming mouse."
    },
    {
        id: 1083,
        name: "Dell MS3320W",
        price: 1200,
        count: 16,
        category: "mouse",
        details: "Wireless office mouse."
    },
    {
        id: 1084,
        name: "Microsoft Surface Mouse",
        price: 2900,
        count: 5,
        category: "mouse",
        details: "Elegant Bluetooth mouse."
    },
    {
        id: 1085,
        name: "A4Tech Bloody A90",
        price: 1800,
        count: 14,
        category: "mouse",
        details: "Gaming mouse with fast response."
    },
    {
        id: 1086,
        name: "Corsair K70 RGB",
        price: 6500,
        count: 4,
        category: "keyboard",
        details: "Mechanical RGB gaming keyboard."
    },
    {
        id: 1087,
        name: "Royal Kludge RK61",
        price: 2600,
        count: 12,
        category: "keyboard",
        details: "Compact wireless mechanical keyboard."
    },
    {
        id: 1088,
        name: "Logitech G915",
        price: 9200,
        count: 3,
        category: "keyboard",
        details: "Low-profile wireless gaming keyboard."
    },
    {
        id: 1089,
        name: "SteelSeries Apex 5",
        price: 4800,
        count: 8,
        category: "keyboard",
        details: "Hybrid mechanical gaming keyboard."
    },
    {
        id: 1090,
        name: "HP Pavilion Keyboard",
        price: 900,
        count: 20,
        category: "keyboard",
        details: "Standard wired keyboard."
    },
    {
        id: 1091,
        name: "Canon EOS R8",
        price: 56000,
        count: 3,
        category: "camera",
        details: "Full-frame mirrorless camera."
    },
    {
        id: 1092,
        name: "Sony A6700",
        price: 61000,
        count: 2,
        category: "camera",
        details: "Professional APS-C camera."
    },
    {
        id: 1093,
        name: "Fujifilm X-S20",
        price: 52000,
        count: 4,
        category: "camera",
        details: "Camera with cinematic video features."
    },
    {
        id: 1094,
        name: "Insta360 X4",
        price: 28000,
        count: 5,
        category: "camera",
        details: "360-degree action camera."
    },
    {
        id: 1095,
        name: "DJI Pocket 3",
        price: 34000,
        count: 6,
        category: "camera",
        details: "Compact stabilized vlogging camera."
    },
    {
        id: 1096,
        name: "LG NanoCell 65",
        price: 34000,
        count: 4,
        category: "tv",
        details: "65-inch 4K NanoCell Smart TV."
    },
    {
        id: 1097,
        name: "Sony Bravia X90L",
        price: 69000,
        count: 2,
        category: "tv",
        details: "Premium 4K television with Google TV."
    },
    {
        id: 1098,
        name: "Philips Ambilight TV",
        price: 41000,
        count: 3,
        category: "tv",
        details: "Immersive TV with Ambilight technology."
    },
    {
        id: 1099,
        name: "Toshiba Smart TV 50",
        price: 21000,
        count: 6,
        category: "tv",
        details: "Affordable 4K Smart TV."
    },
    {
        id: 1100,
        name: "Sharp Aquos 55",
        price: 25000,
        count: 5,
        category: "tv",
        details: "Smart television with vivid colors."
    }
]
let categories = ["phone", "labtop", "wristwatch", "airpods", "tablet", "headphone", "mouse", "keyboard", "camera", "tv"];

// =====================================
// Local Storge
// =====================================
let product = JSON.parse(localStorage.getItem("product")) || defaultProducts;

function saveProducts() {
    localStorage.setItem("product", JSON.stringify(product));
}




// =====================================
// Render Products
// =====================================

let tbody = document.getElementById("tbody");
function render(data = product) {
    tbody.innerHTML = "";
    let html = "";

    data.forEach((p) => {

        html += `
            <tr id="${p.id}">
                <td class="nameProduct">${p.name}</td>
                <td>${p.category}</td>
                <td>${p.count}</td>
                <td>${p.price} $</td>

                <td id="actions">
                    <button onclick="editProduct(${p.id})">
                        Edit
                    </button>

                    <button
                        class="delProduct"
                        onclick="deleteProduct(${p.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });
    tbody.innerHTML = html;
    saveProducts()
}

render();




// =====================================
// Product Details
// =====================================

let productDetailsDiv = document.querySelector(".productDetailsDiv");


tbody.addEventListener("click", (e) => {

    if (!e.target.classList.contains("nameProduct")) return;
    let id = Number(e.target.parentNode.id);
    let p = product.find((ele) => ele.id === id);

    productDetailsDiv.innerHTML = `
        <div class="box">

            <div class="head">
                <h3>${p.name}</h3>

                <button id="exitProduct">
                    X
                </button>

            </div>

            <ul>

                <li>
                    <h4>ID :</h4>
                    <span>${p.id}</span>
                </li>

                <li>
                    <h4>Name :</h4>
                    <span>${p.name}</span>
                </li>

                <li>
                    <h4>Price :</h4>
                    <span>${p.price} $</span>
                </li>

                <li>
                    <h4>Count :</h4>
                    <span>${p.count}</span>
                </li>

                <li>
                    <h4>Category :</h4>
                    <span>${p.category}</span>
                </li>

                <li>
                    <h4>Details :</h4>
                    <span>${p.details}</span>
                </li>

            </ul>

        </div>
    `;
    productDetailsDiv.classList.add("active");
});
// Exit Product Details Div
productDetailsDiv.addEventListener("click", (e) => {
    if (e.target.id === "exitProduct") {
        productDetailsDiv.classList.remove("active");
    }
});

// =====================================
// Categories
// =====================================

let categoryDiv = document.querySelector(".category .container");

categoryDiv.innerHTML = `
        <button 
            class="categoryBtn active"
            id = "all" >
            ALL
        </button > `;
categories.forEach((ele) => {
    categoryDiv.innerHTML += `
        <button
            class="categoryBtn"
            id="${ele}">
            ${ele}
        </button>
    `;

});

let categoryBtn = document.querySelectorAll(".categoryBtn");


let currentCategory = 'all'
categoryBtn.forEach((btn) => {

    btn.addEventListener("click", () => {
        categoryBtn.forEach((b) => {
            b.classList.remove("active");
        });
        btn.classList.add("active");
        if (btn.id === "all") {
            render()
            currentCategory = btn.id;
        }
        else {
            let filtered = product.filter((ele) => {
                return ele.category === btn.id;
            });
            render(filtered);
            currentCategory = btn.id;
        }
    });
});
function filteredProduct(filter) {
    if (filter === "all") {
        render()
    } else {
        let filtered = product.filter((ele) => {
            return ele.category === filter;
        });
        render(filtered);
    }
}
// =====================================
// Search
// =====================================
let inputSearch = document.getElementById("search")
let allCategory
categoryBtn.forEach((e) => {
    if (e.id === "all")
        allCategory = e
})
inputSearch.addEventListener("input", () => {
    categoryBtn.forEach((b) => {
        b.classList.remove("active");
    });
    allCategory.classList.add("active");
    currentCategory = 'all'
    let value = inputSearch.value.toLowerCase();
    let filtered = []
    product.forEach((ele) => {
        let name = ele.name.toLowerCase()
        if (name.includes(value)) {
            filtered.push(ele);
        }
    });
    render(filtered);
});





// =====================================
// Edit Product
// =====================================

let editProductDiv = document.querySelector(".editProductDiv");

function editProduct(id) {
    let thisProduct = product.find((ele) => {
        return ele.id === id;
    });
    let editedProduct = { ...thisProduct };
    editProductDiv.innerHTML = "";
    editProductDiv.classList.add("active");
    editProductDiv.innerHTML = `
        <div class="box">
            <h3>Edit Product</h3>
            <div class="field">
                <label>Name</label>

                <input
                    type="text"
                    id="editProductName"
                    value="${thisProduct.name}">
            </div>

            <div class="field">
                <label>Category</label>

                <input
                    type="text"
                    id="editProductCategory"
                    value="${thisProduct.category}">
            </div>

            <div class="field">
                <label>Count</label>

                <input
                    type="number"
                    id="editProductCount"
                    value="${thisProduct.count}">
            </div>

            <div class="field">
                <label>Price</label>

                <input
                    type="number"
                    step="any"
                    id="editProductPrice"
                    value="${thisProduct.price}">
            </div>

            <div class="field">
                <label>Details</label>

                <input
                    type="text"
                    id="editProductDetails"
                    value="${thisProduct.details}">
            </div>

            <div class="field">

                <button id="edit">
                    Save
                </button>

                <button id="exitEdit">
                    Cancel
                </button>

            </div>

        </div>
    `;

    // ==========================
    // Inputs
    // ==========================

    document
        .getElementById("editProductName")
        .addEventListener("input", (e) => {

            editedProduct.name = e.target.value;

        });

    document
        .getElementById("editProductCategory")
        .addEventListener("input", (e) => {

            editedProduct.category = e.target.value;

        });

    document
        .getElementById("editProductCount")
        .addEventListener("input", (e) => {

            editedProduct.count = Number(e.target.value);

        });

    document
        .getElementById("editProductPrice")
        .addEventListener("input", (e) => {

            editedProduct.price = Number(e.target.value);

        });

    document
        .getElementById("editProductDetails")
        .addEventListener("input", (e) => {

            editedProduct.details = e.target.value;

        });

    // ==========================
    // Save
    // ==========================

    document
        .getElementById("edit")
        .addEventListener("click", () => {

            let index = product.findIndex((ele) => {

                return ele.id === editedProduct.id;

            });

            product[index] = editedProduct;

            editProductDiv.classList.remove("active");
            filteredProduct(currentCategory)
            saveProducts()

        });

    // ==========================
    // Cancel
    // ==========================

    document
        .getElementById("exitEdit")
        .addEventListener("click", () => {

            editProductDiv.classList.remove("active");

        });

}


// =====================================
// Delete Product
// =====================================
let delProductDiv = document.querySelector(".delProductDiv");

function deleteProduct(id) {

    let thisProduct = product.find((ele) => {

        return ele.id === id;

    });

    delProductDiv.innerHTML = "";

    delProductDiv.classList.add("active");

    delProductDiv.innerHTML = `

        <div class="box">

            <h3>Delete Product</h3>

            <p>
                This product will be permanently deleted.
                Are you sure?
            </p>

            <div class="field">

                <button id="del">
                    Delete
                </button>

                <button id="exitDel">
                    Cancel
                </button>

            </div>

        </div>

    `;

    // ==========================
    // Delete
    // ==========================

    document
        .getElementById("del")
        .addEventListener("click", () => {
            product = product.filter((ele) => {

                return ele.id !== thisProduct.id;

            })
            delProductDiv.classList.remove("active");
            // 
            filteredProduct(currentCategory)
            saveProducts()

        });

    // ==========================
    // Cancel
    // ==========================

    document
        .getElementById("exitDel")
        .addEventListener("click", () => {
            delProductDiv.classList.remove("active");

        });

}
// =====================================
// Add Product
// =====================================

let addProduct = document.getElementById("addProduct");
let addProductDiv = document.querySelector(".addProductDiv");

addProduct.addEventListener("click", () => {

    let newId = Math.max(...product.map((p) => p.id), 0) + 1;
    let newProduct = {
        id: newId,
        name: "",
        category: "phone",
        count: 0,
        price: 0,
        details: ""
    };
    addProductDiv.classList.add("active");

    addProductDiv.innerHTML = `

        <div class="box">

            <h3>Add Product</h3>

            <div class="field">

                <label>Name</label>

                <input
                    type="text"
                    id="addProductName"
                    placeholder="Enter Product Name">

            </div>

            <div class="field">


                <label>Choose your device:</label>
                <select id="addProductCategory">
                    <option value="phone" selected>Phone</option>
                    <option value="labtop">labtop</Option>
                    <option value="wristwatch">Wristwatch</option>
                    <option value="airpods">Airpods</option>
                    <option value="tablet">Tablet</option>
                    <option value="headphone">Headphone</option>
                    <option value="mouse">Mouse</option>
                    <option value="keyboard">Keyboard</option>
                    <option value="camera">Camera</option>
                    <option value="tv">TV</option>
                </select>

            </div>

            <div class="field">

                <label>Count</label>

                <input
                    type="number"
                    id="addProductCount"
                    placeholder="Enter Product Count">
            </div>

            <div class="field">

                <label>Price</label>

                <input
                    step="any"
                    type="number"
                    step="any"
                    id="addProductPrice"
                    placeholder="Enter Product Price">
            </div>
            <div class="field">

                <label>Details</label>

                <input
                    type="text"
                    id="addProductDetails"
                    placeholder="Enter Product Details">
            </div>
            <div class="field">

                <button id="create">
                    Add
                </button>

                <button id="exitAdd">
                    Cancel
                </button>

            </div>

        </div>

    `;

    // ========================
    // Inputs
    // ========================

    document.getElementById("addProductName")
        .addEventListener("input", (e) => {
            newProduct.name = e.target.value;
        });

    document.getElementById("addProductCategory")
        .addEventListener("change", (e) => {
            newProduct.category = e.target.value;
        });

    document.getElementById("addProductCount")
        .addEventListener("input", (e) => {
            newProduct.count = Number(e.target.value);
        });

    document.getElementById("addProductPrice")
        .addEventListener("input", (e) => {

            newProduct.price = Number(e.target.value);

        });

    document.getElementById("addProductDetails")
        .addEventListener("input", (e) => {

            newProduct.details = e.target.value;

        });

    // ========================
    // Create
    // ========================

    document.getElementById("create")
        .addEventListener("click", () => {

            // Validation

            if (

                newProduct.name.trim() === "" ||
                newProduct.category.trim() === "" ||
                newProduct.count === 0 ||
                newProduct.price === 0 ||
                newProduct.details.trim() === ""

            ) {

                return;

            }

            product.push(newProduct);

            addProductDiv.classList.remove("active");
            filteredProduct(currentCategory)
            saveProducts()

        });

    // ========================
    // Cancel
    // ========================

    document.getElementById("exitAdd")
        .addEventListener("click", () => {

            addProductDiv.classList.remove("active");

        });

});





