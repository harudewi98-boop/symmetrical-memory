// --- Pengaturan Global ---
const ADMIN_WA = "6281234567890"; // GANTI DENGAN NOMOR WHATSAPP ADMIN ANDA!
const QRIS_IMAGE_URL = "https://i.imgur.com/your-qris-image.png"; // GANTI DENGAN URL GAMBAR QRIS ANDA!

// --- Fungsi Slider Otomatis ---
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const sliderContainer = document.querySelector('.slider-container');
const dotsContainer = document.querySelector('.dots-container');
let slideInterval;

function showSlides() {
    slideIndex++;
    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }
    
    // Geser slider
    sliderContainer.style.transform = `translateX(-${slideIndex * 25}%)`;

    // Update dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach(dot => dot.classList.remove('active'));
    dots[slideIndex].classList.add('active');
}

// Buat Dots
slides.forEach((slide, index) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
        slideIndex = index - 1; // Akan di-increment oleh showSlides()
        clearInterval(slideInterval);
        showSlides();
        slideInterval = setInterval(showSlides, 5000); // Mulai interval lagi
    });
    dotsContainer.appendChild(dot);
});


// --- Inisialisasi Slider ---
showSlides(); // Tampilkan slide pertama
slideInterval = setInterval(showSlides, 5000); // Ganti slide setiap 5 detik

// --- Logika Kategori (BBC vs Akun) ---
const categoryCards = document.querySelectorAll('.category-card');
const productBbc = document.getElementById('product-bbc');
const productAkun = document.getElementById('product-akun');

categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        // Hapus kelas 'active' dari semua
        categoryCards.forEach(c => c.classList.remove('active'));
        // Tambahkan kelas 'active' ke kartu yang diklik
        card.classList.add('active');

        const category = card.getAttribute('data-category');

        // Tampilkan/Sembunyikan daftar produk
        if (category === 'bbc') {
            productBbc.classList.remove('hidden');
            productAkun.classList.add('hidden');
        } else if (category === 'akun') {
            productBbc.classList.add('hidden');
            productAkun.classList.remove('hidden');
        }
    });
});

// --- Logika Modal (Pop-up) ---
const buyButtons = document.querySelectorAll('.buy-button');
const modals = {
    diamond: document.getElementById('modal-diamond'),
    akun: document.getElementById('modal-akun'),
    qris: document.getElementById('modal-qris')
};
const closeButtons = document.querySelectorAll('.close-button');
const qrisImage = document.getElementById('qris-image');
const whatsappButton = document.getElementById('whatsapp-button');

// Mengisi data dan menampilkan modal pembelian
buyButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productType = button.getAttribute('data-product');
        const card = button.closest('.product-card');
        const itemName = card.getAttribute('data-item');
        const itemPrice = card.getAttribute('data-price');
        const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(itemPrice);

        if (productType === 'diamond') {
            // Isi data di modal diamond
            document.getElementById('modal-diamond-title').textContent = `Beli: ${itemName}`;
            document.getElementById('diamond-item').value = itemName;
            document.getElementById('diamond-price').value = itemPrice;
            modals.diamond.style.display = 'block';
        } else if (productType === 'akun') {
            // Isi data di modal akun
            document.getElementById('modal-akun-title').textContent = `Beli: ${itemName}`;
            document.getElementById('akun-item').value = itemName;
            document.getElementById('akun-price').value = itemPrice;
            modals.akun.style.display = 'block';
        }
    });
});

// Menutup modal
closeButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const modalId = button.getAttribute('data-modal');
        document.getElementById(modalId).style.display = 'none';
    });
});

// Menutup modal saat mengklik di luar area modal
window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
});

// --- Logika Form Submission (Diamond/BBC) ---
document.getElementById('form-diamond').addEventListener('submit', function(event) {
    event.preventDefault();
    modals.diamond.style.display = 'none'; // Tutup modal input

    const itemName = document.getElementById('diamond-item').value;
    const itemPrice = document.getElementById('diamond-price').value;
    const id = document.getElementById('diamond-id').value;
    const server = document.getElementById('diamond-server').value;
    const nickname = document.getElementById('diamond-nickname').value;
    const wa = document.getElementById('diamond-wa').value;
    
    const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(itemPrice);
    
    // Template pesan WhatsApp untuk Diamond/BBC
    let waMessage = `Halo Admin, saya ingin order:\n*${itemName}*\n*Harga: ${formattedPrice}*\n\nData Akun:\n- ID/Server: ${id} (${server})\n- Nickname: ${nickname}\n- Nomor WA: ${wa}\n\nMohon diproses, saya sudah/akan melakukan pembayaran via QRIS.`;
    const waLink = `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(waMessage)}`;

    // Tampilkan modal QRIS
    document.getElementById('qris-item-name').textContent = itemName;
    document.getElementById('qris-item-price').textContent = formattedPrice;
    qrisImage.src = QRIS_IMAGE_URL;
    whatsappButton.onclick = () => window.location.href = waLink;
    modals.qris.style.display = 'block';

    // Setelah modal QRIS ditutup (misalnya setelah 10 detik atau diklik tombol close), harus diarahkan ke WA admin
    // Contoh: Atur pengarahan ke WA admin saat modal QRIS ditutup manual
    document.querySelector('#modal-qris .close-button').onclick = () => {
        window.location.href = waLink;
    };
});

// --- Logika Form Submission (Akun) ---
document.getElementById('form-akun').addEventListener('submit', function(event) {
    event.preventDefault();
    modals.akun.style.display = 'none'; // Tutup modal input

    const itemName = document.getElementById('akun-item').value;
    const itemPrice = document.getElementById('akun-price').value;
    const nickAkun = document.getElementById('akun-nickname').value;
    const emailAkun = document.getElementById('akun-email').value;
    const heroAkun = document.getElementById('akun-hero').value || 'Tidak Ada (Level 1)';
    
    const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(itemPrice);
    
    // Template pesan WhatsApp untuk Akun
    let waMessage = `Halo Admin, saya ingin order:\n*${itemName}*\n*Harga: ${formattedPrice}*\n\nData Pembuatan Akun:\n- Nickname: ${nickAkun}\n- Email: ${emailAkun}\n- Hero Leveling: ${heroAkun}\n\nMohon diproses, saya sudah/akan melakukan pembayaran via QRIS.`;
    const waLink = `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(waMessage)}`;

    // Tampilkan modal QRIS
    document.getElementById('qris-item-name').textContent = itemName;
    document.getElementById('qris-item-price').textContent = formattedPrice;
    qrisImage.src = QRIS_IMAGE_URL;
    whatsappButton.onclick = () => window.location.href = waLink;
    modals.qris.style.display = 'block';

    // Setelah modal QRIS ditutup, diarahkan ke WA admin
    document.querySelector('#modal-qris .close-button').onclick = () => {
        window.location.href = waLink;
    };
});