/* ============================================================
   INKCRAFT — Custom Merchandise Studio
   script.js — Main JavaScript
   ============================================================ */

/* ——————————————————————————————————————————
   1. DATA — Array produk, portfolio, testimoni
   —————————————————————————————————————————— */

// Array daftar produk yang ditawarkan
const products = [
  {
    id: 'kaos',
    name: 'Kaos Custom',
    icon: '👕',
    desc: 'Sablon DTF, DTG, atau manual. Tersedia S–XXXL, berbagai bahan: cotton combed, bamboo, jersey.',
    price: 'Mulai Rp 45.000/pcs',
    img: 'https://placehold.co/400x300/1e1e1e/f4e04d?text=Kaos+Custom',
    badge: 'Terlaris'
  },
  {
    id: 'hoodie',
    name: 'Hoodie Custom',
    icon: '🧥',
    desc: 'Fleece premium anti-pilling, tali hoodie, kantong depan. Cocok untuk komunitas & event.',
    price: 'Mulai Rp 120.000/pcs',
    img: 'https://placehold.co/400x300/1e1e1e/ffffff?text=Hoodie+Custom',
    badge: null
  },
  {
    id: 'tote-bag',
    name: 'Tote Bag Custom',
    icon: '👜',
    desc: 'Canvas 12oz tebal, sablon 1–4 warna atau full color. Ukuran standar & jumbo tersedia.',
    price: 'Mulai Rp 25.000/pcs',
    img: 'https://placehold.co/400x300/1e1e1e/f4e04d?text=Tote+Bag',
    badge: 'Eco-friendly'
  },
  {
    id: 'mug',
    name: 'Mug Custom',
    icon: '☕',
    desc: 'Sublimasi full-wrap, heat-resistant, dishwasher safe. Cocok untuk souvenir & corporate gift.',
    price: 'Mulai Rp 35.000/pcs',
    img: 'https://placehold.co/400x300/1e1e1e/ffffff?text=Mug+Custom',
    badge: null
  },
  {
    id: 'stiker',
    name: 'Stiker Custom',
    icon: '🏷️',
    desc: 'Cutting sticker, stiker transparan, hologram, epoxy. Cetak satu desain atau berbeda per lembar.',
    price: 'Mulai Rp 5.000/pcs',
    img: 'https://placehold.co/400x300/1e1e1e/f4e04d?text=Stiker+Custom',
    badge: 'MOQ Rendah'
  }
];

// Array portfolio karya sebelumnya
const portfolioItems = [
  {
    id: 1,
    title: 'UJNK Streetwear Collection',
    client: 'UJNK Brand',
    category: 'kaos',
    img: 'https://placehold.co/600x450/1e1e1e/f4e04d?text=Kaos+UJNK'
  },
  {
    id: 2,
    title: 'Komunitas Fotografer Bandung',
    client: 'KFB 2024',
    category: 'hoodie',
    img: 'https://placehold.co/600x450/161616/ffffff?text=Hoodie+KFB'
  },
  {
    id: 3,
    title: 'Earth Market Tote Bag',
    client: 'Earth Market ID',
    category: 'tote-bag',
    img: 'https://placehold.co/600x450/1e1e1e/4ade80?text=Tote+Bag+EM'
  },
  {
    id: 4,
    title: 'Warung Kopi Rakyat Merch',
    client: 'WKR Coffee',
    category: 'mug',
    img: 'https://placehold.co/600x450/161616/f4e04d?text=Mug+WKR'
  },
  {
    id: 5,
    title: 'Sticker Pack Vol.3',
    client: 'Rizky Illustration',
    category: 'stiker',
    img: 'https://placehold.co/600x450/1e1e1e/e1306c?text=Stiker+Pack'
  },
  {
    id: 6,
    title: 'Semester Fest 2024',
    client: 'BEM Fisip Unpad',
    category: 'kaos',
    img: 'https://placehold.co/600x450/0e0e0e/f4e04d?text=Kaos+Fest'
  },
  {
    id: 7,
    title: 'Hiking Club Supply',
    client: 'Summit Chasers',
    category: 'hoodie',
    img: 'https://placehold.co/600x450/1e1e1e/ffffff?text=Hoodie+SC'
  },
  {
    id: 8,
    title: 'Gado-Gado Sticker Set',
    client: 'Dagadu x INKCRAFT',
    category: 'stiker',
    img: 'https://placehold.co/600x450/161616/f4e04d?text=Stiker+GG'
  }
];

// Array testimoni pelanggan
const testimonials = [
  {
    name: 'Fariz Ramdhani',
    role: 'Owner — Urban Threadz',
    avatar: 'https://placehold.co/80x80/1e1e1e/f4e04d?text=FR',
    stars: 5,
    text: 'INKCRAFT udah jadi vendor tetap gue buat drop koleksi kaos. Kualitas konsisten, sablon nggak crack, dan always on-time. Pokoknya recommended banget!'
  },
  {
    name: 'Dinda Ayu Putri',
    role: 'Event Coordinator — BEM KM ITB',
    avatar: 'https://placehold.co/80x80/161616/ffffff?text=DA',
    stars: 5,
    text: 'Order hoodie 150 pcs buat event kampus, selesai tepat waktu dan hasilnya memuaskan. Tim INKCRAFT responsif dan sabar ngeladenin revisi.'
  },
  {
    name: 'Kevin Susanto',
    role: 'Founder — Kopitiam Nusantara',
    avatar: 'https://placehold.co/80x80/1e1e1e/4ade80?text=KS',
    stars: 5,
    text: 'Mug custom buat souvenir restoran kami hasilnya premium banget! Gambar nggak pudar meski dicuci berkali-kali. Worth every rupiah.'
  },
  {
    name: 'Nisa Rahmadhani',
    role: 'Digital Creator — @nisacreates',
    avatar: 'https://placehold.co/80x80/161616/e1306c?text=NR',
    stars: 5,
    text: 'Stiker custom buat merchandise merch store aku, hasilnya cakep banget! Warna vivid, cutting rapi. Followers pada minta reorder terus haha.'
  }
];


/* ——————————————————————————————————————————
   2. RENDER FUNCTIONS — Isi DOM dengan data
   —————————————————————————————————————————— */

/**
 * Render kartu produk ke dalam #productGrid
 */
function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  // Generate HTML untuk setiap produk
  const html = products.map(p => `
    <div class="product-card fade-up" data-id="${p.id}">
      <div style="position:relative; overflow:hidden;">
        <img class="product-card-img" src="${p.img}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<span style="
          position:absolute; top:10px; left:10px;
          background:var(--clr-accent); color:#000;
          font-size:0.65rem; font-weight:700;
          letter-spacing:0.1em; text-transform:uppercase;
          padding:0.2rem 0.6rem; border-radius:999px;
        ">${p.badge}</span>` : ''}
      </div>
      <div class="product-card-body">
        <div class="product-card-icon">${p.icon}</div>
        <div class="product-card-name">${p.name}</div>
        <p class="product-card-desc">${p.desc}</p>
        <div class="product-price-tag">${p.price}</div>
      </div>
    </div>
  `).join('');

  grid.innerHTML = html;

  // Tambahkan event listener: klik produk → langsung ke form order & pilih produk
  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      const produkId = card.dataset.id;
      const select = document.getElementById('produkSelect');
      if (select) {
        select.value = produkId;
        // Scroll ke section order
        document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/**
 * Render item portfolio ke dalam #portfolioGrid
 */
function renderPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;

  const html = portfolioItems.map(item => `
    <div class="porto-item fade-up" data-category="${item.category}">
      <img src="${item.img}" alt="${item.title}" loading="lazy" />
      <div class="porto-overlay">
        <span class="porto-tag">${item.category.replace('-', ' ')}</span>
        <div class="porto-title">${item.title}</div>
        <div class="porto-client">${item.client}</div>
      </div>
    </div>
  `).join('');

  grid.innerHTML = html;
}

/**
 * Render testimoni ke dalam #testiGrid
 */
function renderTestimonials() {
  const grid = document.getElementById('testiGrid');
  if (!grid) return;

  const html = testimonials.map(t => `
    <div class="testi-card fade-up">
      <div class="testi-stars">${'★'.repeat(t.stars)}</div>
      <p class="testi-text">"${t.text}"</p>
      <div class="testi-author">
        <img class="testi-avatar" src="${t.avatar}" alt="${t.name}" loading="lazy" />
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');

  grid.innerHTML = html;
}


/* ——————————————————————————————————————————
   3. NAVBAR — Scroll effect & Active link
   —————————————————————————————————————————— */

const navbar  = document.getElementById('navbar');
const backTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Navbar scrolled style
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top visibility
  if (scrollY > 400) {
    backTop.classList.add('visible');
  } else {
    backTop.classList.remove('visible');
  }

  // Update active nav link berdasarkan section yang terlihat
  updateActiveNav();
});

/**
 * Tandai nav link aktif berdasarkan posisi scroll
 */
function updateActiveNav() {
  const sections = ['home', 'produk', 'order', 'portfolio', 'kontak'];
  const scrollY   = window.scrollY + 120;

  sections.forEach(id => {
    const section = document.getElementById(id);
    if (!section) return;

    const top    = section.offsetTop;
    const bottom = top + section.offsetHeight;

    if (scrollY >= top && scrollY < bottom) {
      // Hapus active dari semua
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      // Tambah active ke link yang sesuai
      document.querySelectorAll(`[data-nav="${id}"]`).forEach(l => l.classList.add('active'));
    }
  });
}

// Back to top click
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ——————————————————————————————————————————
   4. HAMBURGER MENU — Toggle mobile menu
   —————————————————————————————————————————— */

const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  // Prevent body scroll saat menu terbuka
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

// Tutup menu saat klik mobile link
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});


/* ——————————————————————————————————————————
   5. PORTFOLIO FILTER — Filter by category
   —————————————————————————————————————————— */

function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const grid = document.getElementById('portfolioGrid');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update tombol aktif
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter item
      const items = grid.querySelectorAll('.porto-item');
      items.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}


/* ——————————————————————————————————————————
   6. FORM ORDER — Validation & Submit
   —————————————————————————————————————————— */

function initOrderForm() {
  const form        = document.getElementById('orderForm');
  const formSuccess = document.getElementById('formSuccess');
  const successName = document.getElementById('successName');
  if (!form) return;

  // ——— Upload area drag & drop ———
  const uploadArea  = document.getElementById('uploadArea');
  const fileInput   = document.getElementById('fileInput');
  const filePreview = document.getElementById('filePreview');
  const fileNameEl  = document.getElementById('fileName');
  const removeFile  = document.getElementById('removeFile');

  // Klik area upload → trigger input file
  uploadArea.addEventListener('click', () => fileInput.click());

  // Drag over
  uploadArea.addEventListener('dragover', e => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
  });
  uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
  });

  // Drop file
  uploadArea.addEventListener('drop', e => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) showFilePreview(file);
  });

  // File dipilih melalui input
  fileInput.addEventListener('change', () => {
    if (fileInput.files[0]) showFilePreview(fileInput.files[0]);
  });

  // Tampilkan preview nama file
  function showFilePreview(file) {
    fileNameEl.textContent = file.name;
    uploadArea.style.display = 'none';
    filePreview.style.display = 'flex';
  }

  // Hapus file yang dipilih
  removeFile.addEventListener('click', () => {
    fileInput.value = '';
    filePreview.style.display = 'none';
    uploadArea.style.display  = 'flex';
  });

  // ——— Validasi form ———
  form.addEventListener('submit', e => {
    e.preventDefault();

    // Reset error pesan sebelumnya
    clearErrors();

    let isValid = true;

    // Validasi nama
    const nama = form.nama.value.trim();
    if (!nama) {
      showError('errNama', 'Nama tidak boleh kosong.');
      isValid = false;
    }

    // Validasi email
    const email = form.email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      showError('errEmail', 'Email tidak boleh kosong.');
      isValid = false;
    } else if (!emailRegex.test(email)) {
      showError('errEmail', 'Format email tidak valid.');
      isValid = false;
    }

    // Validasi nomor HP
    const phone = form.phone.value.trim();
    const phoneRegex = /^(\+62|0)[0-9]{8,13}$/;
    if (!phone) {
      showError('errPhone', 'No. HP tidak boleh kosong.');
      isValid = false;
    } else if (!phoneRegex.test(phone)) {
      showError('errPhone', 'Format nomor tidak valid (contoh: 08xxxxxxxxxx).');
      isValid = false;
    }

    // Validasi pilih produk
    const produk = form.produk.value;
    if (!produk) {
      showError('errProduk', 'Pilih jenis produk terlebih dahulu.');
      isValid = false;
    }

    // Validasi jumlah
    const jumlah = parseInt(form.jumlah.value);
    if (!jumlah || jumlah < 1) {
      showError('errJumlah', 'Jumlah minimal 1 pcs.');
      isValid = false;
    }

    if (!isValid) return;

    // ——— Simulasi submit (tidak ada backend) ———
    // Dalam implementasi nyata, data dikirim ke server/WhatsApp/email
    simulateSubmit(nama, email, phone, produk, jumlah);
  });

  /**
   * Tampilkan pesan error pada field tertentu
   */
  function showError(elementId, message) {
    const el = document.getElementById(elementId);
    if (el) el.textContent = message;
  }

  /**
   * Hapus semua pesan error
   */
  function clearErrors() {
    ['errNama', 'errEmail', 'errPhone', 'errProduk', 'errJumlah'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });
  }

  /**
   * Simulasi pengiriman form — tampilkan success state
   */
  function simulateSubmit(nama, email, phone, produk, jumlah) {
    // Buat pesan WhatsApp otomatis
    const waMessage = encodeURIComponent(
      `Halo INKCRAFT! Saya ingin order custom:\n` +
      `• Nama: ${nama}\n` +
      `• Email: ${email}\n` +
      `• No. HP: ${phone}\n` +
      `• Produk: ${produk}\n` +
      `• Jumlah: ${jumlah} pcs`
    );

    // Simpan data ke localStorage sebagai simulasi
    const orderData = { nama, email, phone, produk, jumlah, timestamp: new Date().toISOString() };
    try {
      localStorage.setItem('inkcraft_order', JSON.stringify(orderData));
    } catch (e) {
      // localStorage mungkin tidak tersedia di beberapa browser
    }

    // Sembunyikan form, tampilkan success state
    form.style.display = 'none';
    successName.textContent = nama;
    formSuccess.style.display = 'flex';

    // Update link WA di success dengan pesan yang sudah terisi
    const waLink = formSuccess.querySelector('.btn-whatsapp');
    if (waLink) {
      waLink.href = `https://wa.me/6281234567890?text=${waMessage}`;
    }
  }
}


/* ——————————————————————————————————————————
   7. INTERSECTION OBSERVER — Fade-in animasi
   —————————————————————————————————————————— */

/**
 * Observe semua elemen dengan class .fade-up atau .fade-right
 * Tambahkan class .visible saat elemen masuk viewport
 */
function initFadeAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve setelah visible supaya tidak toggle ulang
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,      // Trigger saat 10% elemen terlihat
      rootMargin: '0px 0px -50px 0px'
    }
  );

  // Observe semua elemen animasi
  document.querySelectorAll('.fade-up, .fade-right').forEach(el => {
    observer.observe(el);
  });
}


/* ——————————————————————————————————————————
   8. CUSTOM CURSOR — Cursor dot + ring
   —————————————————————————————————————————— */

function initCustomCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');

  // Tidak inisialisasi di mobile
  if (window.innerWidth <= 768) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let raf;

  // Update posisi dot langsung saat mouse bergerak
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Ring mengikuti dengan lag (smooth lerp)
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    raf = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Efek hover: ring membesar saat di atas elemen interaktif
  const interactiveElements = 'a, button, .product-card, .porto-item, .filter-btn, .contact-card';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactiveElements)) {
      ring.classList.add('hovered');
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactiveElements)) {
      ring.classList.remove('hovered');
    }
  });

  // Sembunyikan cursor saat mouse keluar window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
    cancelAnimationFrame(raf);
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
    animateRing();
  });
}


/* ——————————————————————————————————————————
   9. SMOOTH ANCHOR SCROLL — Handle semua link anchor
   —————————————————————————————————————————— */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        // Offset 80px untuk navbar fixed
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });
}


/* ——————————————————————————————————————————
   10. LUCIDE ICONS — Inisialisasi ikon
   —————————————————————————————————————————— */

function initIcons() {
  // Panggil setelah DOM dirender oleh fungsi lain
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}


/* ——————————————————————————————————————————
   11. NUMBER COUNTER ANIMATION — Statistik hero
   —————————————————————————————————————————— */

/**
 * Animasi angka counter dari 0 ke nilai target
 */
function animateCounter(el, target, duration = 1500) {
  const start     = Date.now();
  const startVal  = 0;

  function update() {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    // Easing: ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(update);
  }

  update();
}

/**
 * Jalankan counter saat section hero terlihat
 */
function initCounters() {
  const statsEl = document.querySelector('.hero-stats');
  if (!statsEl) return;

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Counter 500+
        const nums = document.querySelectorAll('.stat-num');
        const targets = [500, 50];
        const suffixes = ['+', '+'];
        nums.forEach((el, i) => {
          if (targets[i]) {
            el.dataset.suffix = suffixes[i] || '';
            animateCounter(el, targets[i]);
          }
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterObserver.observe(statsEl);
}


/* ——————————————————————————————————————————
   12. INIT — Jalankan semua fungsi saat DOM siap
   —————————————————————————————————————————— */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Render konten dari data array
  renderProducts();
  renderPortfolio();
  renderTestimonials();

  // 2. Inisialisasi Lucide Icons (setelah render agar ikon di konten juga ter-render)
  // Perlu sedikit delay agar DOM ter-render
  setTimeout(initIcons, 50);

  // 3. Inisialisasi fitur interaktif
  initOrderForm();
  initPortfolioFilter();
  initSmoothScroll();
  initCustomCursor();
  initCounters();

  // 4. Jalankan observer animasi SETELAH semua konten dirender
  // Delay kecil agar elemen baru ada di DOM
  setTimeout(() => {
    initFadeAnimations();
    // Re-create icons setelah konten dirender (icons ada di cards dll)
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }, 100);

  // 5. Trigger hero animasi langsung (sudah ada di DOM dari awal)
  setTimeout(() => {
    document.querySelectorAll('.hero .fade-up, .hero .fade-right').forEach(el => {
      el.classList.add('visible');
    });
  }, 200);

  console.log('✦ INKCRAFT — Website loaded successfully!');
  console.log('📦 Products:', products.length);
  console.log('🖼️  Portfolio:', portfolioItems.length, 'items');
  console.log('💬 Testimonials:', testimonials.length);
});
