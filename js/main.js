/* =========================================================
   Airin Aulia Rachman — Portfolio Script
   ========================================================= */

(function () {
  "use strict";

  // ---------------------------------------------------------
  // 1. Bilingual Content Dictionary (EN / ID)
  // ---------------------------------------------------------
  const translations = {
    en: {
      navHome: "Home",
      navAbout: "About",
      navSkills: "Skills",
      navProjects: "Projects",
      navExperience: "Experience",
      navContact: "Contact",
      statusPill: "Open to Administration & IT Opportunities",
      heroSlog: "Turning Ideas Into Digital Solutions.",
      heroDesc:
        "I’m an Information Systems student at Universitas Pamulang who works in administration. I bring order to data, documents, and processes, and I’m growing into technology and business operations.",
      btnProjects: "View Projects →",
      btnContact: "Contact Me",
      findMe: "FIND ME",
      aboutTitle: "About Me",
      aboutHi: "Hi, I’m",
      statExp: "Work Roles",
      statSkills: "Core Skills",
      statProjects: "Case Projects",
      aboutP1:
        "I am a motivated, responsible, and adaptable individual with a strong passion for continuous learning, personal development, and professional growth.",
      aboutP2:
        "I graduated from senior high school with a major in Science and Engineering (IPA – Teknik). After graduation, I initially pursued higher education through Indonesia’s National Selection Based on Achievement (SNBP). Although I was not selected, I viewed this experience as an opportunity to explore alternative paths and build a stronger foundation for my future.",
      aboutP3:
        "Rather than giving up on my educational goals, I decided to begin my professional journey while continuing my studies. Currently, I am pursuing a degree in Information Systems at Universitas Pamulang while working in the administrative field.",
      aboutP4:
        "These experiences have helped me develop skills in administrative management, data processing, document handling, financial administration, organization, and attention to detail. I believe dedication, consistency, and a willingness to learn are essential to achieving long-term success.",
      interestsTag: "INTERESTS",
      visionTag: "VISION & CAREER GOAL",
      visionDesc:
        "To become a competent professional who can contribute positively to the workplace, particularly in administration, business operations, and information technology.",
      philTag: "PERSONAL PHILOSOPHY",
      philQuote:
        "“Every opportunity is a chance to learn, every challenge is a chance to grow, and every step forward brings me closer to my goals.”",
      skillsTitle: "Skills & Competencies",
      skillsSub:
        "A balanced mix of technical foundations and the administrative habits I rely on every day.",
      projectsTitle: "Featured Projects",
      projectsSub:
        "Academic, personal, and UI/UX work presented as structured case cards. Click any project to inspect details.",
      filterAll: "All",
      filterAcademic: "Academic",
      filterPersonal: "Personal",
      filterUiux: "UI/UX",
      viewCase: "View Case Study →",
      expSectionTitle: "Experience & Education",
      expSectionSub:
        "Combining hands-on administrative work with formal Information Systems studies.",
      eduHeading: "Education",
      workHeading: "Work Experience",
      contactTitlePre: "Different Path, ",
      contactTitleGrad: "Same Ambition.",
      contactSub:
        "Building my future through dedication, experience, and continuous learning.",
      contactTag: "DIRECT CHANNELS",
      copyEmailBtn: "Copy Email Address",
      formTag: "SEND A QUICK MESSAGE",
      labelName: "Your Name",
      labelEmail: "Your Email",
      labelMsg: "Message",
      sendBtn: "Open in Email App →",
      formHint:
        "Submitting opens your default email client with your message pre-filled to Airin.",
      footerDesc:
        "Building my future through dedication, experience, and continuous learning.",
      typedWords: [
        "Information Systems Student",
        "Finance & Tech Administration",
        "Data & Document Management",
        "UI/UX Thinking"
      ],
      toastCopied: "Email copied to clipboard!",
      toastMailOpen: "Opening your email app...",
      modalProblemTitle: "Problem & Context",
      modalHighlightsTitle: "Key Highlights",
      modalToolsTitle: "Tools & Methods"
    },
    id: {
      navHome: "Beranda",
      navAbout: "Tentang",
      navSkills: "Keahlian",
      navProjects: "Proyek",
      navExperience: "Pengalaman",
      navContact: "Kontak",
      statusPill: "Terbuka untuk Peluang Administrasi & IT",
      heroSlog: "Mengubah Ide Menjadi Solusi Digital.",
      heroDesc:
        "Saya mahasiswi Sistem Informasi di Universitas Pamulang yang bekerja di bidang administrasi. Saya terbiasa merapikan data, dokumen, dan alur kerja, serta terus berkembang di bidang teknologi dan operasional bisnis.",
      btnProjects: "Lihat Proyek →",
      btnContact: "Hubungi Saya",
      findMe: "TEMUKAN SAYA",
      aboutTitle: "Tentang Saya",
      aboutHi: "Halo, Saya",
      statExp: "Pengalaman Kerja",
      statSkills: "Keahlian Inti",
      statProjects: "Studi Kasus",
      aboutP1:
        "Saya pribadi yang bermotivasi tinggi, bertanggung jawab, dan adaptif dengan semangat kuat untuk terus belajar serta berkembang secara personal maupun profesional.",
      aboutP2:
        "Saya lulus dari SMA jurusan IPA – Teknik. Setelah lulus, saya sempat mengikuti jalur Seleksi Nasional Berdasarkan Prestasi (SNBP). Meski belum lolos, saya memandang pengalaman tersebut sebagai kesempatan untuk mencari jalur alternatif dan membangun fondasi masa depan yang lebih kuat.",
      aboutP3:
        "Alih-alih menyerah pada tujuan pendidikan, saya memilih memulai perjalanan karier sambil tetap kuliah. Saat ini saya menempuh studi S1 Sistem Informasi di Universitas Pamulang sembari bekerja di bidang administrasi.",
      aboutP4:
        "Pengalaman tersebut membentuk kemampuan saya dalam manajemen administrasi, pengolahan data, pengelolaan dokumen, administrasi keuangan, pengorganisasian, serta ketelitian. Saya percaya dedikasi, konsistensi, dan kemauan belajar adalah kunci kesuksesan jangka panjang.",
      interestsTag: "MINAT",
      visionTag: "VISI & TUJUAN KARIER",
      visionDesc:
        "Menjadi profesional kompeten yang mampu memberikan kontribusi positif di dunia kerja, khususnya di bidang administrasi, operasional bisnis, dan teknologi informasi.",
      philTag: "FILOSOFI PRIBADI",
      philQuote:
        "“Setiap kesempatan adalah peluang untuk belajar, setiap tantangan adalah ruang untuk bertumbuh, dan setiap langkah maju membawa saya lebih dekat pada tujuan.”",
      skillsTitle: "Keahlian & Kompetensi",
      skillsSub:
        "Perpaduan dasar teknologi informasi dan kebiasaan kerja administratif yang saya terapkan setiap hari.",
      projectsTitle: "Proyek Pilihan",
      projectsSub:
        "Karya akademik, personal, dan UI/UX dalam format studi kasus. Klik kartu proyek untuk melihat detailnya.",
      filterAll: "Semua",
      filterAcademic: "Akademik",
      filterPersonal: "Personal",
      filterUiux: "UI/UX",
      viewCase: "Lihat Detail →",
      expSectionTitle: "Pengalaman & Pendidikan",
      expSectionSub:
        "Memadukan pengalaman kerja administrasi langsung dengan studi Sistem Informasi.",
      eduHeading: "Pendidikan",
      workHeading: "Pengalaman Kerja",
      contactTitlePre: "Jalur Berbeda, ",
      contactTitleGrad: "Ambisi yang Sama.",
      contactSub:
        "Membangun masa depan melalui dedikasi, pengalaman, dan pembelajaran berkelanjutan.",
      contactTag: "KONTAK LANGSUNG",
      copyEmailBtn: "Salin Alamat Email",
      formTag: "KIRIM PESAN CEPAT",
      labelName: "Nama Anda",
      labelEmail: "Email Anda",
      labelMsg: "Pesan",
      sendBtn: "Kirim via Aplikasi Email →",
      formHint:
        "Tombol ini akan membuka aplikasi email Anda dengan pesan yang sudah terisi otomatis ke email Airin.",
      footerDesc:
        "Membangun masa depan melalui dedikasi, pengalaman, dan pembelajaran berkelanjutan.",
      typedWords: [
        "Mahasiswi Sistem Informasi",
        "Administrasi Keuangan & Teknologi",
        "Pengolahan Data & Dokumen",
        "Perancangan UI/UX"
      ],
      toastCopied: "Alamat email berhasil disalin!",
      toastMailOpen: "Membuka aplikasi email Anda...",
      modalProblemTitle: "Masalah & Konteks",
      modalHighlightsTitle: "Poin Utama",
      modalToolsTitle: "Alat & Metode"
    }
  };

  // ---------------------------------------------------------
  // 2. Project Case Study Data (for Interactive Modal)
  // ---------------------------------------------------------
  const projectDetails = {
    "student-dashboard": {
      category: { en: "Academic Project", id: "Proyek Akademik" },
      title: "Student Data Dashboard",
      summary: {
        en: "An information system concept that converts scattered student records into a clean, structured dashboard for academic monitoring and administrative reporting.",
        id: "Konsep sistem informasi yang mengubah catatan mahasiswa menjadi dasbor sederhana dan terstruktur untuk pemantauan akademik serta pelaporan."
      },
      problem: {
        en: "Academic records across attendance, grades, and administrative statuses are often tracked in separate sheets, slowing down routine reporting.",
        id: "Data akademik seperti kehadiran, nilai, dan status administrasi sering tersebar di lembar terpisah sehingga memperlambat pelaporan rutin."
      },
      highlights: {
        en: [
          "Designed normalized table structures in SQL for student profiles and academic records.",
          "Prepared Excel summary metrics for quick administrative filtering and reporting.",
          "Created clean dashboard visual layouts in Figma emphasizing scannable KPIs."
        ],
        id: [
          "Merancang struktur tabel SQL yang rapi untuk profil mahasiswa dan rekap akademik.",
          "Menyusun metrik ringkasan di Excel untuk penyaringan dan pelaporan administratif cepat.",
          "Membuat tata letak dasbor di Figma dengan fokus pada keterbacaan indikator utama."
        ]
      },
      tools: ["SQL", "Microsoft Excel", "Figma"]
    },
    "finance-tracker": {
      category: { en: "Personal System", id: "Sistem Personal" },
      title: "Finance Admin Tracker",
      summary: {
        en: "A structured spreadsheet workflow built to log daily financial transactions, cross-check supporting documents, and maintain accurate administrative archives.",
        id: "Sistem spreadsheet terstruktur untuk mencatat transaksi keuangan harian, mencocokkan dokumen pendukung, dan menjaga kerapian arsip administrasi."
      },
      problem: {
        en: "Manual transaction logs without standard categories or document checklists easily lead to mismatched records and time-consuming audits.",
        id: "Pencatatan transaksi manual tanpa kategori standar dan daftar cek dokumen rentan menimbulkan selisih data dan memperlama pengecekan."
      },
      highlights: {
        en: [
          "Built standardized transaction entry columns with automatic monthly totals and balance checks.",
          "Added document verification status tracking to keep invoices and receipts organized.",
          "Structured print-ready monthly summary tables to streamline administrative reviews."
        ],
        id: [
          "Menyusun kolom input transaksi terstandar dengan perhitungan total bulanan otomatis.",
          "Menambahkan status verifikasi dokumen agar bukti transaksi dan arsip selalu tertata.",
          "Menyiapkan tabel ringkasan bulanan siap cetak untuk mempermudah pengecekan administrasi."
        ]
      },
      tools: ["Microsoft Excel", "Data Entry", "Financial Documentation"]
    },
    "campus-app": {
      category: { en: "UI/UX Concept", id: "Konsep UI/UX" },
      title: "Campus Service App",
      summary: {
        en: "A mobile interface concept consolidating campus announcements, academic schedules, and student service requests into one intuitive mobile flow.",
        id: "Konsep antarmuka aplikasi mobile yang menyatukan informasi kampus, jadwal kuliah, dan layanan mahasiswa dalam navigasi yang jelas."
      },
      problem: {
        en: "Students frequently navigate multiple portals to check schedules, campus announcements, and administrative procedures.",
        id: "Mahasiswa sering harus membuka banyak portal berbeda untuk mengecek jadwal, pengumuman kampus, dan prosedur layanan administrasi."
      },
      highlights: {
        en: [
          "Mapped user flows and low-fidelity wireframes prioritizing two-tap access to key services.",
          "Designed high-contrast mobile cards and clean bottom navigation for readability.",
          "Built clickable Figma prototype screens demonstrating student self-service journeys."
        ],
        id: [
          "Menyusun alur pengguna dan wireframe dengan prioritas akses cepat ke layanan utama.",
          "Merancang kartu informasi mobile yang rapi dan navigasi sederhana agar mudah dibaca.",
          "Membuat prototipe interaktif di Figma untuk mensimulasikan layanan mandiri mahasiswa."
        ]
      },
      tools: ["Figma", "Wireframing", "Prototyping", "UI/UX Design"]
    }
  };

  let currentLang = "en";
  let typedWords = translations.en.typedWords;
  let wi = 0;
  let ci = 0;
  let deleting = false;
  let typedTimer = null;

  // ---------------------------------------------------------
  // 3. Language Toggle
  // ---------------------------------------------------------
  const langBtn = document.getElementById("langToggle");

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langBtn.textContent = lang === "en" ? "ID" : "EN";
    langBtn.setAttribute(
      "aria-label",
      lang === "en" ? "Switch to Indonesian" : "Ganti ke Bahasa Inggris"
    );

    typedWords = dict.typedWords;
    wi = 0;
    ci = 0;
    deleting = false;
    if (typedTimer) clearTimeout(typedTimer);
    runTypewriter();
  }

  langBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "id" : "en");
  });

  // ---------------------------------------------------------
  // 4. Typewriter Effect
  // ---------------------------------------------------------
  const tyEl = document.getElementById("ty");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function runTypewriter() {
    if (!tyEl) return;
    if (prefersReducedMotion) {
      tyEl.textContent = typedWords[0];
      return;
    }
    const word = typedWords[wi];
    ci += deleting ? -1 : 1;
    tyEl.textContent = word.slice(0, ci);

    let delay = deleting ? 36 : 72;
    if (!deleting && ci === word.length) {
      deleting = true;
      delay = 1400;
    } else if (deleting && ci === 0) {
      deleting = false;
      wi = (wi + 1) % typedWords.length;
      delay = 320;
    }
    typedTimer = setTimeout(runTypewriter, delay);
  }
  runTypewriter();

  // ---------------------------------------------------------
  // 5. Starfield Canvas (Battery-Friendly & Responsive)
  // ---------------------------------------------------------
  const canvas = document.getElementById("stars");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let stars = [];
    let rafId = null;

    function resizeStars() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(120, Math.floor((canvas.width * canvas.height) / 14000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.35 + 0.25,
        v: Math.random() * 0.16 + 0.03
      }));
    }

    function drawStars() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#cfd8ff";
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y += s.v;
        if (s.y > canvas.height) {
          s.y = 0;
          s.x = Math.random() * canvas.width;
        }
        ctx.globalAlpha = 0.35 + s.r / 2.2;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(drawStars);
    }

    resizeStars();
    window.addEventListener("resize", resizeStars);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(drawStars);
      }
    });
    rafId = requestAnimationFrame(drawStars);
  }

  // ---------------------------------------------------------
  // 6. Scroll Reveal, Active Nav & Progress Bar
  // ---------------------------------------------------------
  const reveals = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  const navLinks = document.querySelectorAll("nav.pill-nav a");
  const sections = document.querySelectorAll("main section[id]");
  const progressBar = document.getElementById("scrollProgress");
  const backTopBtn = document.getElementById("backTop");

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    if (backTopBtn) {
      backTopBtn.classList.toggle("show", scrollTop > 420);
    }

    let current = "home";
    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top < window.innerHeight * 0.42) {
        current = sec.id;
      }
    });

    navLinks.forEach((a) => {
      a.classList.toggle("on", a.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backTopBtn) {
    backTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  // ---------------------------------------------------------
  // 7. Project Category Filter Tabs
  // ---------------------------------------------------------
  const filterBtns = document.querySelectorAll(".tabs button[data-filter]");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        b.classList.remove("on");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("on");
      btn.setAttribute("aria-pressed", "true");

      projectCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const match = filter === "all" || cat === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // ---------------------------------------------------------
  // 8. Interactive Case Study Modal
  // ---------------------------------------------------------
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const mCat = document.getElementById("mCat");
  const mTitle = document.getElementById("mTitle");
  const mSummary = document.getElementById("mSummary");
  const mProblem = document.getElementById("mProblem");
  const mHighlights = document.getElementById("mHighlights");
  const mTools = document.getElementById("mTools");

  function openProjectModal(projectId) {
    const data = projectDetails[projectId];
    if (!data || !modal) return;

    mCat.textContent = data.category[currentLang];
    mTitle.textContent = data.title;
    mSummary.textContent = data.summary[currentLang];
    mProblem.textContent = data.problem[currentLang];

    mHighlights.innerHTML = "";
    data.highlights[currentLang].forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      mHighlights.appendChild(li);
    });

    mTools.innerHTML = "";
    data.tools.forEach((tool) => {
      const span = document.createElement("span");
      span.textContent = tool;
      mTools.appendChild(span);
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  projectCards.forEach((card) => {
    const id = card.getAttribute("data-project");
    card.addEventListener("click", () => openProjectModal(id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(id);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeProjectModal();
    }
  });

  // ---------------------------------------------------------
  // 9. Copy Email & Mailto Quick Contact Form
  // ---------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = "airinauliarachman90@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(translations[currentLang].toastCopied);
      } catch {
        const tmp = document.createElement("input");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
        showToast(translations[currentLang].toastCopied);
      }
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMsg").value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Airin,

${message}

Best regards,
${name}
(${email})`
      );

      showToast(translations[currentLang].toastMailOpen);
      window.location.href = `mailto:airinauliarachman90@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
