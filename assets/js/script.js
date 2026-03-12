// Supabase Init
const SUPABASE_URL = "https://exrkvpgbnqsuyaqobcob.supabase.co";
const SUPABASE_KEY = "sb_publishable_FTvE_uFf4R3Z3AudqOkB0A_lP9IuorK";
const mySupabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// RSVP Form Logic
const form = document.getElementById("rsvpForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  Swal.fire({
    title: "Sedang mengirim...",
    text: "Mohon tunggu sebentar ya",
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });

  const nama = document.getElementById("nama").value;
  const kehadiran = document.getElementById("kehadiran").value;
  const pesan = document.getElementById("pesan").value;

  try {
    const { error } = await mySupabase
      .from("undangan-bukber")
      .insert([{ nama, kehadiran, pesan }]);

    if (error) throw error;

    // Pesan dinamis berdasarkan pilihan
    let pesanSukses = "";

    if (kehadiran === "Hadir") {
      pesanSukses = `
        Terima kasih, ${nama} <br><br>
        Konfirmasi kehadiranmu sudah kami terima.<br>
        Sampai bertemu di momen buka bersama yang penuh berkah 🌙✨
      `;
    } else {
      pesanSukses = `
        Terima kasih sudah memberi kabar, ${nama} <br><br>
        Semoga di lain kesempatan kita bisa berbuka bersama.
      `;
    }

    Swal.fire({
      icon: "success",
      title: "Konfirmasi Terkirim!",
      html: pesanSukses,
      confirmButtonColor: "#3b82f6",
    });

    form.reset();
    fetchTamu();
  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Oops, terjadi kesalahan!",
      text: err.message,
      confirmButtonColor: "#ef4444",
    });
  }
});

// Fetch Tamu Logic
async function fetchTamu() {
  const listContainer = document.getElementById("daftarTamu");
  try {
    const { data, error } = await mySupabase
      .from("undangan-bukber")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    if (data.length === 0) {
      listContainer.innerHTML =
        '<p class="text-center text-slate-400">Belum ada tamu.</p>';
      return;
    }
    listContainer.innerHTML = "";
    data.forEach((tamu) => {
      const item = document.createElement("div");
      item.className =
        "p-4 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 shadow-sm";
      item.innerHTML = `
                        <div class="flex justify-between items-start mb-1">
                            <span class="font-bold text-blue-700 dark:text-blue-300">${tamu.nama}</span>
                            <span class="text-[10px] px-2 py-1 rounded-md ${tamu.kehadiran === "Hadir" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}">${tamu.kehadiran}</span>
                        </div>
                        <p class="text-slate-500 dark:text-slate-400 italic">"${tamu.pesan || "-"}"</p>`;
      listContainer.appendChild(item);
    });
  } catch (err) {
    listContainer.innerHTML = `<p class="text-red-500 text-center">Gagal memuat.</p>`;
  }
}

// Dark Mode Logic
function toggleDarkMode() {
  const html = document.documentElement;
  const icon = document.getElementById("darkIcon");
  if (html.classList.contains("dark")) {
    html.classList.remove("dark");
    icon.innerText = "🌙";
  } else {
    html.classList.add("dark");
    icon.innerText = "☀️";
  }
}

// Countdown Logic
const targetDate = new Date("2026-03-13T18:30:00+08:00").getTime();
setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;
  document.getElementById("days").innerText = Math.floor(
    distance / (1000 * 60 * 60 * 24),
  );
  document.getElementById("hours").innerText = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  document.getElementById("minutes").innerText = Math.floor(
    (distance % (1000 * 60 * 60)) / (1000 * 60),
  );
  document.getElementById("seconds").innerText = Math.floor(
    (distance % (1000 * 60)) / 1000,
  );
}, 1000);

// Music Logic
const audio = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");
let isPlaying = false;
function toggleMusic() {
  const musicIcon = document.getElementById("musicIcon");

  if (isPlaying) {
    audio.pause();
    musicIcon.className =
      "fa-solid fa-volume-xmark text-slate-400 w-6 h-6 flex items-center justify-center";

    musicBtn.classList.remove("animate-spin-slow");
    musicBtn.classList.add("animate-bounce");
  } else {
    audio
      .play()
      .then(() => {
        musicIcon.className =
          "fa-solid fa-volume-high text-blue-600 dark:text-blue-400 w-6 h-6 flex items-center justify-center";

        musicBtn.classList.add("animate-spin-slow");
        musicBtn.classList.remove("animate-bounce");
      })
      .catch((error) => {
        console.log("Klik lagi untuk putar musik");
      });
  }
  isPlaying = !isPlaying;
}

fetchTamu();
// ============================ Animasi Blur ========================================
const blurObserverOptions = {
  threshold: 0.5,
};

const blurObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show");
    }
  });
}, blurObserverOptions);

document.querySelectorAll(".reveal-blur").forEach((el) => {
  blurObserver.observe(el);
});

// ============================ Animasi Teks Mengetik ========================================
const teksJudul = "Buka Bersama";
const teksSubjudul = "Keluarga Hj. Rusydah";

const judulEl = document.getElementById("judul");
const subjudulEl = document.getElementById("subjudul");

const kecepatanKetik = 150;

function ketikJudul() {
  judulEl.innerHTML = "";

  [...teksJudul].forEach((huruf, index) => {
    const span = document.createElement("span");
    span.classList.add("letter");
    span.innerHTML = huruf === " " ? "&nbsp;" : huruf;

    span.style.animationDelay = `${index * kecepatanKetik}ms`;

    judulEl.appendChild(span);
  });

  const totalWaktuKetik = teksJudul.length * kecepatanKetik;
  setTimeout(ketikSubjudul, totalWaktuKetik + 500);
}

// ============================ Animasi Fade In ========================================
function ketikSubjudul() {
  subjudulEl.textContent = teksSubjudul;
  subjudulEl.classList.add("animate-fade-in-sub");
}

window.addEventListener("load", ketikJudul);

const observerOptions = {
  root: null,
  threshold: 0.2,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, observerOptions);

document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
  observer.observe(el);
});

// Ambil elemen marquee
const marquee = document.getElementById("marqueeContent");
const satuKalimat = marquee.innerHTML;

// Ulangi kalimatnya sebanyak 10 kali (atau lebih) supaya panjang banget
marquee.innerHTML = satuKalimat.repeat(10);