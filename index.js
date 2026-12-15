// =========================================
// CRUMB & BREW
// Main JavaScript
// =========================================


// NOMOR WHATSAPP BISNIS
// Ganti dengan nomor WhatsApp bisnis sebenarnya.
// Format: 628xxxxxxxxxx

const WHATSAPP_NUMBER = "6281367342366";


// =========================================
// MOBILE NAVIGATION
// =========================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Menutup menu setelah link diklik

document.querySelectorAll("#navLinks a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// =========================================
// PRODUCT FILTER
// =========================================

const filterButtons = document.querySelectorAll(".filter-button");

const productCards = document.querySelectorAll(".product-card");


filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Menghapus active dari seluruh tombol

        filterButtons.forEach((item) => {

            item.classList.remove("active");

        });


        // Menambahkan active pada tombol terpilih

        button.classList.add("active");


        // Mengambil kategori produk

        const selectedCategory = button.dataset.filter;


        // Menampilkan produk sesuai kategori

        productCards.forEach((card) => {

            card.hidden =
                selectedCategory !== "all" &&
                card.dataset.category !== selectedCategory;

        });

    });

});


// =========================================
// WHATSAPP ORDER
// =========================================

function openWhatsApp(message) {

    const url =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(
        url,
        "_blank",
        "noopener,noreferrer"
    );

}


// =========================================
// PRODUCT ORDER BUTTON
// =========================================

document.querySelectorAll(".order-link").forEach((button) => {

    button.addEventListener("click", () => {

        const productName = button.dataset.product;

        openWhatsApp(
            `Halo Crumb & Brew, saya ingin memesan ${productName}. Apakah masih tersedia?`
        );

    });

});


// =========================================
// CONTACT WHATSAPP BUTTON
// =========================================

document.getElementById("contactOrder").addEventListener("click", (event) => {

    event.preventDefault();

    openWhatsApp(
        "Halo Crumb & Brew, saya ingin bertanya tentang menu dan pemesanan."
    );

});


// =========================================
// DYNAMIC COPYRIGHT YEAR
// =========================================

document.getElementById("year").textContent =
    new Date().getFullYear();