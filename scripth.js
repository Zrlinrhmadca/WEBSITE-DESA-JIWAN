// =========================
// ALERT SELAMAT DATANG
// =========================

// BAGIAN ALERT / POP-UP WEBSITE

// Fungsi:
// Menampilkan pesan pop-up saat website pertama kali dibuka

alert("Selamat Datang di Website Kelurahan Desa Jiwan 😊");
/* Menampilkan kotak alert berisi ucapan selamat datang */



/* =========================
   SMOOTH SCROLL NAVBAR
========================= */

// BAGIAN SMOOTH SCROLL NAVBAR

// Fungsi:
// Membuat perpindahan menu navbar menjadi halus
// saat diklik menuju section tertentu

document.querySelectorAll('nav a').forEach(link => {
    /* Mengambil semua link di dalam navbar */

    // Menambahkan event klik pada setiap menu
    link.addEventListener('click', function(e){
        /* Saat menu diklik maka fungsi dijalankan */

        e.preventDefault();
        /* Menghentikan perpindahan default HTML */

        // Mengambil tujuan section dari href
        const target = document.querySelector(this.getAttribute('href'));
        /* Mengambil id tujuan dari atribut href */

        // Scroll otomatis dengan animasi halus
        window.scrollTo({

            top: target.offsetTop - 70,
            /* Mengatur posisi scroll 
               dikurangi 70px agar tidak tertutup navbar */

            behavior: 'smooth'
            /* Memberikan efek scroll halus */
        });
    });
});

/* =========================
   EFEK ANIMASI CARD
========================= */

// BAGIAN ANIMASI CARD

// Fungsi:
// Membuat card muncul perlahan saat discroll

const cards = document.querySelectorAll('.card');
/* Mengambil semua elemen dengan class card */


// Event ketika halaman discroll
window.addEventListener('scroll', () => {
    /* Menjalankan fungsi saat halaman discroll */

    cards.forEach(card => {
        /* Mengecek setiap card */

        // Mengambil posisi card dari atas layar
        const posisi = card.getBoundingClientRect().top;
        /* Mengambil posisi card terhadap layar */

        // Mengambil tinggi layar browser
        const layar = window.innerHeight;
        /* Mengambil tinggi layar browser */

        // Jika card sudah masuk layar
        if(posisi < layar - 100){

            // Card muncul
            card.style.opacity = "1";
            /* Membuat card terlihat */

            // Card bergerak ke posisi normal
            card.style.transform = "translateY(0)";
            /* Mengembalikan posisi card ke semula */
        }
    });
});

/* =========================
   STYLE AWAL CARD
========================= */

// BAGIAN STYLE AWAL CARD

// Fungsi:
// Mengatur posisi awal card sebelum animasi muncul

cards.forEach(card => {
    /* Mengatur semua card */

    // Card awalnya transparan
    card.style.opacity = "0";
    /* Membuat card tidak terlihat */

    // Card berada sedikit di bawah
    card.style.transform = "translateY(50px)";
    /* Menggeser card ke bawah */

    // Durasi animasi
    card.style.transition = "0.6s";
    /* Memberikan durasi animasi 0.6 detik */
});