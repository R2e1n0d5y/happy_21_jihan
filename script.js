// ================================================
//  script.js — Special For You (Clean Version)
// ================================================

// ── Konfigurasi ──────────────────────────────────
const konten = [
  'j0.webp',
  'j1.webp',
  'j2.webp',
  'j3.webp',
  'j4.webp',
  'j5.webp',
  'j6.webp',
  'j7.webp',
];

const musik =
  'anugrah.mp3';

let tampilKirimPesan = true;
let nomorWhatsapp    = '+6281997967132';      // isi nomor WA tujuan jika ingin kirim ke WA
let isKlikAudio      = true;

// ── Audio ─────────────────────────────────────────
const klikA = new Audio('klik.mp3');
// klikA.autoplay = false;
// klikA.loop     = false;

const musikA = new Audio(musik);
musikA.autoplay = true;
musikA.loop     = true;

// ── SweetAlert2 instance ─────────────────────────
const swalo = Swal.mixin({
  allowOutsideClick: false,
  reverseButtons:    true,
});

// ── DOM selectors ────────────────────────────────
const prevBtn      = document.querySelector('.prev-btn');
const nextBtn      = document.querySelector('.next-btn');
const book         = document.querySelector('.book');
const btnContainer = document.querySelector('.btn-container');
const openBtn      = document.querySelector('.open-btn');
const navBtn       = document.querySelector('.nav');
const pesanBtn     = document.querySelector('.pesan-btn');

// ── Build paper pages dari array konten ──────────
// konten[i] = front, konten[i+1] = back
for (let i = 0; i < konten.length; i += 2) {
  if (!konten[i + 1]) break;

  const paperE = document.createElement('div');
  paperE.classList.add('paper');

  paperE.innerHTML = `
    <div class="front">
      <div class="front-content" style="--bg: url('${konten[i]}')"></div>
    </div>
    <div class="back">
      <div class="back-content" style="--bg: url('${konten[i + 1]}')"></div>
    </div>
  `;

  book.appendChild(paperE);
}

// ── Ambil semua .paper setelah dibuat ─────────────
const papers     = document.querySelectorAll('.paper');
const paperTotal = papers.length; // = 7

// ── State ─────────────────────────────────────────
let currentLocation = 0;
let zInd            = paperTotal;
let dataZIndex      = [];
let clck            = 1; // debounce flag

// Set z-index awal tiap paper
papers.forEach(paper => {
  paper.style.zIndex = zInd;
  dataZIndex.push(zInd);
  zInd--;
});

// Sembunyikan tombol pesan jika tidak perlu ditampilkan
if (!tampilKirimPesan) {
  pesanBtn.style.display = 'none';
}

// ── Buka/tutup buku ───────────────────────────────
function openBook() {
  book.style.transform = 'translateX(50%)';
  book.classList.remove('fs');
  book.classList.remove('bs');
}

function closeBook(isLeft) {
  if (isLeft) {
    // Cover depan — buku belum dibuka
    book.classList.add('fs');
    book.style.transform = 'translateX(0%)';
    papers.forEach(paper => {
      paper.querySelector('.front').style.transform = 'rotateY(0deg)';
      paper.querySelector('.back').style.transform  = 'rotateY(0deg)';
    });
  } else {
    // Cover belakang — buku sudah habis
    book.classList.add('bs');
    book.style.transform = 'translateX(100%)';
    papers.forEach(paper => {
      paper.querySelector('.front').style.transform = 'rotateY(-180deg)';
      paper.querySelector('.back').style.transform  = 'rotateY(-180deg)';
    });
  }
}

// ── Kirim pesan ───────────────────────────────────
async function kirimPesan() {
  if (isKlikAudio) klikA.play();

  const { value: pesan } = await swalo.fire({
    title:             'Kirim',
    input:             'textarea',
    inputPlaceholder:  'Tulis pesan mu disini...',
    confirmButtonText: 'Kirim Pesan',
  });

  if (isKlikAudio) klikA.play();

  if (pesan) {
    swalo.fire({
      title:   'Mengirim pesan...',
      didOpen: () => { swalo.showLoading(); },
    });

    setTimeout(async () => {
      if (nomorWhatsapp) {
        window.open(`https://wa.me/${nomorWhatsapp}?text=${encodeURIComponent(pesan)}`);
      }
      await swalo.fire({ icon: 'success', title: 'Pesan berhasil dikirim!' });
      if (isKlikAudio) klikA.play();
    }, 1500);

  } else {
    // Kosong → ulangi
    await swalo.fire({ title: 'Jangan dikosonggin ya :)' });
    kirimPesan();
  }
}

// ── Paper transform handler ───────────────────────
// Menentukan rotasi & scale setiap paper berdasarkan currentLocation
function paperHandler(location) {
  papers.forEach((paper, index) => {
    const front = paper.querySelector('.front');
    const back  = paper.querySelector('.back');

    if (index < location) {
      // Paper sudah dibalik — posisi berbeda berdasarkan jarak ke lokasi
      if (index === location - 1) {
        front.style.transform = 'rotateY(-150deg)';
        back.style.transform  = 'rotateY(-150deg)';
      } else if (index === location - 2) {
        front.style.transform = 'rotateY(-160deg) scaleX(1.05)';
        back.style.transform  = 'rotateY(-160deg) scaleX(1.05)';
      } else if (index === location - 3) {
        front.style.transform = 'rotateY(-170deg) scaleX(1.1)';
        back.style.transform  = 'rotateY(-170deg) scaleX(1.1)';
        back.style.boxShadow  = '7px 5px 12px rgba(0, 0, 0, 0.2)';
      } else {
        front.style.transform = 'rotateY(-170deg) scaleX(1.1)';
        back.style.transform  = 'rotateY(-170deg) scaleX(1.1)';
        back.style.boxShadow  = 'rgba(0, 0, 0, 0) 7px 5px 12px';
      }
    } else {
      // Paper belum dibalik
      if (index === location) {
        front.style.transform = 'rotateY(-30deg)';
        back.style.transform  = 'rotateY(-30deg)';
      } else if (index === location + 1) {
        front.style.transform = 'rotateY(-20deg) scaleX(1.05)';
        back.style.transform  = 'rotateY(-20deg) scaleX(1.05)';
      } else {
        front.style.transform = 'rotateY(0deg)';
        back.style.transform  = 'rotateY(0deg)';
        back.style.boxShadow  = 'rgba(0, 0, 0, 0) 7px 5px 12px';
      }
    }
  });
}

// ── Halaman berikutnya ────────────────────────────
function goNextPage() {
  if (currentLocation === paperTotal - 1) {
    pesanBtn.classList.add('show');
  }

  if (currentLocation < paperTotal) {
    // Delay z-index update agar animasi mulus
    let delay = 0;
    if (currentLocation === 0)              delay = 0;
    if (currentLocation === paperTotal - 1) delay = 100;

    const loc = currentLocation;
    setTimeout(() => {
      papers[loc].style.zIndex = '' + loc;
    }, delay);

    paperHandler(currentLocation);

    if (currentLocation === paperTotal - 1) {
      closeBook(false);
    } else {
      openBook();
    }

    currentLocation++;
  }
}

// ── Halaman sebelumnya ────────────────────────────
function goPrevPage() {
  if (currentLocation > 0 && currentLocation <= paperTotal) {
    currentLocation--;

    let delay = 0;
    if (currentLocation === 0)              delay = 100;
    if (currentLocation === paperTotal - 1) delay = 0;

    const loc = currentLocation;
    setTimeout(() => {
      papers[loc].style.zIndex = '' + dataZIndex[loc];
    }, delay);

    paperHandler(currentLocation - 1);

    if (currentLocation === 0) {
      closeBook(true);
    }
    if (currentLocation === paperTotal - 1) {
      openBook();
    }
  }
}

// ── Click handler dengan debounce ────────────────
function clickHandler(isNext) {
  if (clck) {
    if (isNext) {
      goNextPage();
    } else {
      goPrevPage();
    }
    clck = 0;
    setTimeout(() => { clck = 1; }, 800);
  }
}

// ── Falling hearts ────────────────────────────────
function createEmoji() {
  const el = document.createElement('div');
  el.classList.add('love-item');
  el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
    <!--! Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
    <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"/>
  </svg>`;

  const size = Math.random() * 30 + 10; // 10–40px
  el.style.width = size + 'px';
  el.style.left  = (Math.random() * window.innerWidth) + 'px';

  const duration = Math.random() * 5 + 3; // 3–8s
  el.style.animationDuration = duration + 's';

  document.querySelector('.bg-love').appendChild(el);
  setTimeout(() => { el.remove(); }, duration * 1000);
}

// ── Event: tombol Open ────────────────────────────
openBtn.onclick = () => {
  musikA.play();
  if (isKlikAudio) klikA.play();

  clickHandler(1);

  setTimeout(() => {
    openBtn.classList.remove('show');
    navBtn.classList.add('show');
    btnContainer.classList.add('show');
  }, 1200);
};

// ── Event: tombol Kirim Pesan ─────────────────────
pesanBtn.onclick = kirimPesan;

// ── Event: Prev & Next ────────────────────────────
prevBtn.addEventListener('click', () => {
  if (isKlikAudio) klikA.play();
  clickHandler(0);
});

nextBtn.addEventListener('click', () => {
  if (isKlikAudio) klikA.play();
  clickHandler(1);
});

// ── Preload: remove overlay setelah asset loaded ──
window.onload = () => {
  const preload = document.querySelector('.preload');
  preload.style.transition = '.5s ease';
  preload.style.opacity    = '0';
  setTimeout(() => { preload.remove(); }, 500);
};

// ── Spawn hearts tiap 800ms ───────────────────────
setInterval(createEmoji, 800);
