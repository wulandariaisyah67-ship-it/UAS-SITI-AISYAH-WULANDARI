// ===============================================
// 1. HITUNG UMUR OTOMATIS DARI TANGGAL LAHIR
// ===============================================
const tglLahir = new Date(2006, 6, 7); // 7 Juli 2006 (bulan dimulai dari 0, jadi Juli = 6)

function hitungUmur(tgl) {
    const kini = new Date();
    let umur = kini.getFullYear() - tgl.getFullYear();
    const belumUlangTahun = kini < new Date(kini.getFullYear(), tgl.getMonth(), tgl.getDate());
    return belumUlangTahun ? umur - 1 : umur;
}

document.getElementById("umur").textContent = hitungUmur(tglLahir) + " tahun";


// ===============================================
// 2. JAM DAN TANGGAL HARI INI DI HEADER
// ===============================================
function updateWaktu() {
    const sekarang = new Date();

    document.getElementById("tanggal").textContent = sekarang.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.getElementById("jam").textContent = sekarang.toLocaleTimeString("id-ID");
}

updateWaktu();
setInterval(updateWaktu, 1000);


// ===============================================
// 3. TOMBOL GANTI MODE TERANG / GELAP
// ===============================================
const btnTema = document.getElementById("btnTema");

function setTema(gelap) {
    document.body.classList.toggle("dark", gelap);
    btnTema.textContent = gelap ? "☀️ Mode Terang" : "🌙 Mode Gelap";
}

// ingat pilihan terakhir (kalau browser mengizinkan)
try {
    setTema(localStorage.getItem("tema") === "gelap");
} catch (e) {
    setTema(false);
}

btnTema.addEventListener("click", function () {
    const jadiGelap = !document.body.classList.contains("dark");
    setTema(jadiGelap);
    try {
        localStorage.setItem("tema", jadiGelap ? "gelap" : "terang");
    } catch (e) {
        // abaikan kalau localStorage tidak tersedia
    }
});


// ===============================================
// 4. ACCORDION RIWAYAT PENDIDIKAN
// ===============================================
const headAccordion = document.querySelectorAll(".tl-head");

headAccordion.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        const item = tombol.parentElement;
        const sudahBuka = item.classList.contains("open");

        // tutup semua dulu, supaya hanya satu yang terbuka
        document.querySelectorAll(".tl-item").forEach(function (el) {
            el.classList.remove("open");
            el.querySelector(".tl-head").setAttribute("aria-expanded", "false");
        });

        // buka yang diklik (kecuali tadi memang sedang terbuka)
        if (!sudahBuka) {
            item.classList.add("open");
            tombol.setAttribute("aria-expanded", "true");
        }
    });
});

// buka item pertama sebagai contoh
if (headAccordion.length > 0) {
    headAccordion[0].click();
}


// ===============================================
// 5. DATA KEAHLIAN (ARRAY OF OBJECT) + PERULANGAN
// ===============================================
// Ganti isi array ini sesuai keahlianmu yang sebenarnya
const keahlian = [
    { nama: "Writing", level: 70 },
    { nama: "Kerja Sama Tim", level: 70 },
    { nama: "Belajar Pemrograman Web (HTML, CSS, JS)", level: 40 },
    { nama: "Microsoft Office", level: 75 },
    { nama: "Public Speaking", level: 60 },
    { nama: "Speaking English", level: 70 }
];

const daftarKeahlian = document.getElementById("daftarKeahlian");

for (let i = 0; i < keahlian.length; i++) {
    const li = document.createElement("li");
    li.innerHTML =
        '<div class="skill-nama"><span>' + keahlian[i].nama + "</span><span>" + keahlian[i].level + "%</span></div>" +
        '<div class="bar"><div class="bar-isi" data-level="' + keahlian[i].level + '"></div></div>';
    daftarKeahlian.appendChild(li);
}

// animasi bar terisi sedikit setelah halaman tampil
setTimeout(function () {
    document.querySelectorAll(".bar-isi").forEach(function (bar) {
        bar.style.width = bar.dataset.level + "%";
    });
}, 300);


// ===============================================
// 6. VALIDASI FORM "HUBUNGI SAYA"
// ===============================================
const formKontak = document.getElementById("formKontak");
const hasilForm = document.getElementById("hasilForm");

function setError(idInput, idError, pesan) {
    const input = document.getElementById(idInput);
    document.getElementById(idError).textContent = pesan;
    input.parentElement.classList.toggle("salah", pesan !== "");
    return pesan === "";
}

function formatEmailValid(email) {
    const pola = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pola.test(email);
}

formKontak.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const subjek = document.getElementById("subjek").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    let valid = true;

    // nama
    if (nama === "") {
        valid = setError("nama", "errNama", "Nama tidak boleh kosong.") && valid;
    } else {
        setError("nama", "errNama", "");
    }

    // email
    if (email === "") {
        valid = setError("email", "errEmail", "Email tidak boleh kosong.") && valid;
    } else if (!formatEmailValid(email)) {
        valid = setError("email", "errEmail", "Format email tidak valid (contoh: nama@email.com).") && valid;
    } else {
        setError("email", "errEmail", "");
    }

    // subjek
    if (subjek === "") {
        valid = setError("subjek", "errSubjek", "Subjek tidak boleh kosong.") && valid;
    } else {
        setError("subjek", "errSubjek", "");
    }

    // pesan
    if (pesan === "") {
        valid = setError("pesan", "errPesan", "Pesan tidak boleh kosong.") && valid;
    } else if (pesan.length < 10) {
        valid = setError("pesan", "errPesan", "Pesan minimal 10 karakter.") && valid;
    } else {
        setError("pesan", "errPesan", "");
    }

    // hasil akhir
    if (valid) {
        hasilForm.textContent = "Terima kasih, " + nama + "! Pesanmu sudah terkirim.";
        hasilForm.className = "hasil sukses";
        formKontak.reset();
    } else {
        hasilForm.textContent = "Mohon periksa kembali isian yang berwarna merah.";
        hasilForm.className = "hasil";
    }
});


// ===============================================
// 7. TOMBOL "KEMBALI KE ATAS" (MUNCUL SAAT SCROLL)
// ===============================================
const btnTop = document.getElementById("btnTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        btnTop.classList.add("tampil");
    } else {
        btnTop.classList.remove("tampil");
    }
});

btnTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===============================================
// 8. KUPU-KUPU BERTERBANGAN
// ===============================================
const warnaKupu = ["#ff7eb6", "#b388ff", "#ffd166", "#7ad7f0", "#ff9f80"];
const warnaFoto = ["#ff7eb6", "#5bb8ff", "#b388ff"]; // pink, biru, ungu

function acak(min, max) {
    return Math.random() * (max - min) + min;
}

function buatKupu(area, jumlah) {
    const jangkauanX = Number(area.dataset.jangkauan) || 70;

    for (let i = 0; i < jumlah; i++) {
        const kupu = document.createElement("span");
        kupu.className = "kupu";

        const lebar = acak(24, 40);
        kupu.style.width = lebar + "px";
        kupu.style.height = lebar * 0.75 + "px";

        if (area.dataset.jangkauan) {
            kupu.style.left = ((i + acak(0.1, 0.8)) / jumlah) * 90 + "%";
        } else {
            kupu.style.left = acak(5, 85) + "%";
        }

        kupu.style.top = acak(5, 80) + "%";
        if (area.dataset.jangkauan) {
    kupu.style.color = warnaKupu[Math.floor(Math.random() * warnaKupu.length)];
} else {
    kupu.style.color = warnaFoto[i % warnaFoto.length];
}

        kupu.style.setProperty("--x1", acak(-jangkauanX, jangkauanX) + "px");
        kupu.style.setProperty("--y1", acak(-60, 60) + "px");
        kupu.style.setProperty("--x2", acak(-jangkauanX, jangkauanX) + "px");
        kupu.style.setProperty("--y2", acak(-60, 60) + "px");
        kupu.style.setProperty("--x3", acak(-jangkauanX, jangkauanX) + "px");
        kupu.style.setProperty("--y3", acak(-60, 60) + "px");
        kupu.style.setProperty("--dur", acak(9, 16) + "s");
        kupu.style.animationDelay = "-" + acak(0, 10) + "s";

        kupu.innerHTML =
            '<svg viewBox="0 0 64 48" fill="currentColor" aria-hidden="true">' +
            '<g class="sayap"><path d="M32 24 C20 2 0 4 5 24 C8 38 22 40 32 26Z"/></g>' +
            '<g class="sayap"><path d="M32 24 C44 2 64 4 59 24 C56 38 42 40 32 26Z"/></g>' +
            '<rect x="31" y="14" width="2" height="22" rx="1" fill="#3a2a2a"/>' +
            "</svg>";

        area.appendChild(kupu);
    }
}
        

document.querySelectorAll(".kupu-area").forEach(function (area) {
    buatKupu(area, Number(area.dataset.jumlah) || 3);
});


// ===============================================
// 9. ANIMASI MUNCUL SAAT SCROLL
// ===============================================
const semuaSection = document.querySelectorAll("main section");

semuaSection.forEach(function (s) {
    s.classList.add("reveal");
});

const pengamat = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (item) {
        if (item.isIntersecting) {
            item.target.classList.add("muncul");
            pengamat.unobserve(item.target);
        }
    });
}, { threshold: 0.1 });

semuaSection.forEach(function (s) {
    pengamat.observe(s);
});