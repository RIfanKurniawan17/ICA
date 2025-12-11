// ... (Data memberData, momentsData, dll.)

// DATA BARU: Transfer List
const transferData = [
  {
    semester: "Semester 1",
    transfers: [
      {
        name: "Jefri",
        from: "Informatic A24",
        to: "free agent",
        type: "OUT",
      },
      {
        name: "Dicky Ahmad Yani",
        from: "Informatic A24",
        to: "free agent",
        type: "OUT",
      },
    ],
  },
  {
    semester: "Semester 2",
    transfers: [
      {
        name: "Muhammad Akyas Hubban Leki",
        from: "Informatic A24",
        to: "free agent",
        type: "OUT",
      },
      {
        name: "Safia Giska Eganayasyah",
        from: "Informatic A24",
        to: "Informatic D24",
        type: "OUT",
      },
      {
        name: "Mahrus Yuda Mu'thi",
        from: "Informatic B24",
        to: "Informatic A24",
        type: "IN",
      },
      {
        name: "Farhan Maulana Rofiki",
        from: "Informatic B24",
        to: "Informatic A24",
        type: "IN",
      },
      {
        name: "Arifah Ayu Maulidiyah",
        from: "Informatic C24",
        to: "Informatic A24",
        type: "IN",
      },
    ],
  },
  {
    semester: "Semester 3",
    transfers: [
      {
        name: "Ahmad Adi Yoga",
        from: "Informatic A24",
        to: "Informatic F23",
        type: "OUT",
      },
      {
        name: "Arifah Ayu Maulidiyah",
        from: "Informatic A24",
        to: "Informatic B24",
        type: "OUT",
      },
      {
        name: "Fitroh Husnayanti",
        from: "Informatic A",
        to: "Informatic F24",
        type: "OUT",
      },
      {
        name: "Farhan Maulana Rofiki",
        from: "Informatic A24",
        to: "free agent",
        type: "OUT",
      },
      {
        name: "Syakila Farah Dilla",
        from: "Informatic A24",
        to: "free agent",
        type: "OUT",
      },
      {
        name: "Salma",
        from: "Informatic A24",
        to: "free agent",
        type: "OUT",
      },
    ],
  },
];
// Data moment/gallery
const momentsData = [
  {
    id: 1,
    title: "First Picture ICA24",
    date: "18 September 2024",
    description:
      "Hari pertama kami di Informatika A24. Penuh semangat dan harapan baru!",
    image: "momen/momen2.jpg",
  },
  {
    id: 2,
    title: "Alpro With Mr. Yon Hokage",
    date: "04 November 2024",
    description:
      "Sesi Mata Kuliah Algoritma Pemrograman bersama Bapak Yon Hokage. Kage Bunshin No Jutstu!!!",
    image: "momen/momen3.jpg",
  },

  {
    id: 3,
    title: "Praktikum Program Design Method",
    date: "5 Desember 2024",
    description:
      "Praktikum Program Design Method bersama kakak asprak, sesi foto modul terakhir! .",
    image: "momen/momen5.jpg",
  },
  {
    id: 4,
    title: "Praktikum Programming Algoritm",
    date: "24 Desember 2024",
    description:
      "Final Projek + Laporan Akhir praktikum Programming Algoritm, new jurney has begin!",
    image: "momen/momen4.jpg",
  },
  {
    id: 5,
    title: "Bukber With Hokage",
    date: "13 Maret 2025",
    description:
      "Acara bukber kelas Informatic A24 bersama bapak Yon Hokage, Nostalgia Nich!!",
    image: "momen/momen6.jpg",
  },
  {
    id: 6,
    title: "Praktikum Organization And Computer Architecture",
    date: "05 juni 2025",
    description:
      "Final Project and Final Report Praktikum Aorcom ICA24, Cekrekkk!!!",
    image: "momen/momen7.jpg",
  },
  {
    id: 7,
    title: "Praktikum Data Structure",
    date: "09 juni 2025",
    description:
      "Last meet praktikum Dastruk with chill asprak, kasih keras boskuhhh!!!",
    image: "momen/momen8.jpg",
  },
  {
    id: 8,
    title: "Teknik Area",
    date: "17 Agustus 2025",
    description:
      "Boys ICA24 in Penyambutan Mahasiswa Informatika Angkatan25, Teknik Abiezzz!!!",
    image: "momen/momen9.jpg",
  },
];

// Data mahasiswa
const studentsData = [
  {
    id: 1,
    name: "Maulidiyah Rizqi Sugiyanti",
    nim: "2402310001",
    avatar: "profil/riris.jpg",
    instagram: "mldyhriz_",
  },
  {
    id: 2,
    name: "Ahmad Rofiqi Ja`far",
    nim: "2402310004",
    avatar: "profil/fiki2.jpg",
    instagram: "iqii______",
  },
  {
    id: 3,
    name: "Ahmad Muhlish",
    nim: "2402310006",
    avatar: "profil/muhlis.jpg",
    instagram: "ahmdmhls_",
  },
  {
    id: 4,
    name: "Ahmad Sayuti",
    nim: "2402310007",
    avatar: "profil/cayut.jpg",
    instagram: "dnftr_24",
  },
  {
    id: 5,
    name: "Ach. Muniri",
    nim: "2402310009",
    avatar: "profil/muniri.jpg",
    instagram: "riri_achmadd",
  },
  {
    id: 6,
    name: "Khoirul Fadli",
    nim: "2402310010",
    avatar: "profil/bung.jpg",
    instagram: "akufadliii_",
  },
  {
    id: 7,
    name: "Risal Maulana",
    nim: "2402310011",
    avatar: "profil/risal.jpg",
    instagram: "rysalmln",
  },
  {
    id: 8,
    name: "Lailatul Munawwaroh",
    nim: "2402310012",
    avatar: "https://via.placeholder.com/100/764ba2/ffffff?text=LM",
    instagram: "-",
  },
  {
    id: 9,
    name: "Ach. Rifan Kurniawan",
    nim: "2402310014",
    avatar: "profil/rifan.jpg",
    instagram: "jstiam",
  },
  {
    id: 10,
    name: "Moh. Musfiq",
    nim: "2402310015",
    avatar: "profil/lirik.jpg",
    instagram: "maz_radiet",
  },
  {
    id: 11,
    name: "Mahgfiratun Nafila",
    nim: "2402310016",
    avatar: "profil/ila.jpg",
    instagram: "_ngeleg",
  },
  {
    id: 12,
    name: "Fathul Qarib",
    nim: "2402310017",
    avatar: "profil/fathul.jpg",
    instagram: "fathoelzNa1828",
  },
  {
    id: 13,
    name: "Najmur Rabbani",
    nim: "2402310018",
    avatar: "profil/beni.jpg",
    instagram: "benivantastic",
  },
  {
    id: 14,
    name: "Rizky Prima Julianto",
    nim: "2402310021",
    avatar: "profil/furina.jpg",
    instagram: "antotable.pur",
  },
  {
    id: 15,
    name: "Syandi Arifin",
    nim: "2402310022",
    avatar: "profil/andi.jpg",
    instagram: "syannnn22",
  },
  {
    id: 16,
    name: "Rizki Nur Amaliah",
    nim: "2402310024",
    avatar: "profil/kiki.jpg",
    instagram: "_nuramaliah09",
  },
  {
    id: 17,
    name: "Devita Septia Vaulina",
    nim: "2402310026",
    avatar: "profil/mbog2.jpg",
    instagram: "Svaulyna",
  },
  {
    id: 18,
    name: "Muthmainnah",
    nim: "2402310027",
    avatar: "profil/iin.jpg",
    instagram: "Nowwayyy__",
  },
  {
    id: 19,
    name: "Dandi Prastiyo",
    nim: "2402310028",
    avatar: "profil/ikrom2.jpg",
    instagram: "dndiprsty_",
  },
  {
    id: 20,
    name: "M. Mufid Dzaki Arofiki",
    nim: "2402310029",
    avatar: "profil/dapit.jpg",
    instagram: "dzaki.ar_",
  },
  {
    id: 21,
    name: "Rima Virantika Revalya Hamzah",
    nim: "2402310030",
    avatar: "profil/mbog1.jpg",
    instagram: "rimvrlyahz._",
  },
  {
    id: 22,
    name: "Syamsiadi Usman",
    nim: "2402310034",
    avatar: "profil/karga.jpg",
    instagram: "drx_5p",
  },
  {
    id: 23,
    name: "Rizal Muhaimin",
    nim: "2402310035",
    avatar: "profil/rizal.jpg",
    instagram: "rzlmhaimin",
  },
  {
    id: 24,
    name: "Mahrus Yuda Mu`thi",
    nim: "2402310056",
    avatar: "profil/yuda.jpg",
    instagram: "Wonk.80",
  },
];

// Data jadwal kuliah per hari
const scheduleData = {
  0: [], // Minggu - tidak ada kuliah
  1: [
    // Senin
    {
      name: "English III",
      time: "08:20-09:10",
      room: "Campaka 2-6",
      sks: 1,
    },
    {
      name: "WEB Programming + Practice",
      time: "10:50-14:10",
      room: "Campaka 2-10",
      sks: 4,
    },
    {
      name: "Indonesian and Scientific Writing",
      time: "14:30-16.10",
      room: "Campaka 2-9",
      sks: 2,
    },
  ],
  2: [
    // Selasa
    {
      name: "Database + Practice",
      time: "11:40-15:00",
      room: "Campaka 2-7",
      sks: 4,
    },
    {
      name: "Algorithm Design and Analysis",
      time: "19:00-20:30",
      room: "Campaka 2-6",
      sks: 3,
    },
    {
      name: "Praktikum Operation System",
      time: "11:30-selesai",
      room: "Campaka 2-6",
      sks: 0,
    },
  ],
  3: [
    // Rabu
    {
      name: "Operation System + Practice",
      time: "09:00-12:20",
      room: "Campaka 2-5",
      sks: 4,
    },
    {
      name: "Praktikum Object Oriented Programming",
      time: "13:00-selesai",
      room: "Campaka 2-6",
      sks: 0,
    },
  ],
  4: [],
  5: [
    // jumat
    {
      name: "Statistic",
      time: "12:30-15:00",
      room: "Cempaka 2-6",
      sks: 3,
    },
  ],
  6: [
    // sabtu
    {
      name: "Object Oriented Programming + practice",
      time: "10:00-12:30",
      room: "Campaka 2-6",
      sks: 3,
    },
    {
      name: "Praktikum Web Programming",
      time: "13:00-selesai",
      room: "Campaka 2-5",
      sks: 0,
    },
  ],
};

// Nama hari dalam bahasa Indonesia
const dayNames = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

// Emoji untuk setiap hari
const dayEmojis = {
  0: "☀️",
  1: "📚",
  2: "📖",
  3: "✏️",
  4: "💻",
  5: "🕌",
  6: "🎮",
};

// Toggle Sidebar
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const mainContent = document.querySelector(".main-content");
  sidebar.classList.toggle("open");
  mainContent.classList.toggle("sidebar-open");
}
function toggleDarkMode() {
  const body = document.body;
  const icon = document.getElementById("darkModeIcon");

  body.classList.toggle("dark-mode");
  const isDarkMode = body.classList.contains("dark-mode");

  // Simpan preferensi pengguna ke localStorage
  localStorage.setItem("darkMode", isDarkMode);

  // Ganti ikon
  if (isDarkMode) {
    // Ikon Matahari untuk Light Mode
    icon.innerHTML = `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`;
  } else {
    // Ikon Bulan untuk Dark Mode
    icon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
  }
}

function loadDarkMode() {
  const isDarkMode = localStorage.getItem("darkMode") === "true";
  if (isDarkMode) {
    document.body.classList.add("dark-mode");
    // Update ikon secara manual saat memuat
    const icon = document.getElementById("darkModeIcon");
    if (icon) {
      icon.innerHTML = `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`;
    }
  }
}

// Search Members
function searchMembers() {
  const input = document.getElementById("searchInput");
  const filter = input.value.toLowerCase();
  const cards = document.querySelectorAll(".member-card");

  cards.forEach((card) => {
    const name = card.querySelector(".member-name").textContent.toLowerCase();
    const nim = card.querySelector(".member-nim").textContent.toLowerCase();

    if (name.includes(filter) || nim.includes(filter)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

// Show Profile Detail
function showProfileDetail(id, name, nim, avatar) {
  document.getElementById("profilSection").style.display = "none";
  document.getElementById("profileDetailSection").classList.add("active");
  document.getElementById("detailName").textContent = name;
  document.getElementById("detailNim").textContent = "NIM: " + nim;
  document.getElementById("detailAvatar").src = avatar;
  document.getElementById("pageTitle").textContent = "Detail Profil";
}

// Back to Profiles
function backToProfiles() {
  document.getElementById("profileDetailSection").classList.remove("active");
  document.getElementById("profilSection").style.display = "block";
  document.getElementById("pageTitle").textContent = "Profil Kelas";
}

// FUNGSI BARU: Render Transfer List
function renderTransferList() {
  const container = document.getElementById("transferListContainer");
  if (!container) return;

  let htmlContent = '<div class="transfer-list">';

  transferData.forEach((semesterGroup) => {
    htmlContent += `
      <div class="semester-group">
        <div class="semester-header">${semesterGroup.semester}</div>
        <div class="semester-content">
    `;

    semesterGroup.transfers.forEach((transfer) => {
      const typeClass = transfer.type.toLowerCase();
      let detailText = "";

      if (transfer.type === "OUT") {
        detailText = `→ ${transfer.to}`;
      } else if (transfer.type === "IN") {
        detailText = `${transfer.from} →`;
      }

      htmlContent += `
        <div class="transfer-item">
          <div class="transfer-detail">
            <span class="transfer-type type-${typeClass}">${transfer.type}</span>
            <span class="transfer-name">${transfer.name}</span>
          </div>
          <div class="transfer-destination">
            ${detailText}
          </div>
        </div>
      `;
    });

    htmlContent += `
        </div>
      </div>
    `;
  });

  htmlContent += "</div>";
  container.innerHTML = htmlContent;
}

// Show Section
function showSection(section) {
  // Update menu items
  const menuItems = document.querySelectorAll(".menu-item");
  menuItems.forEach((item) => item.classList.remove("active"));
  event.currentTarget.classList.add("active");

  // Update sections
  const dashboardSection = document.getElementById("dashboardSection");
  const jadwalSection = document.getElementById("jadwalSection");
  const profilSection = document.getElementById("profilSection");
  const momentSection = document.getElementById("momentSection");
  const transferSection = document.getElementById("transfer");
  const profileDetailSection = document.getElementById("profileDetailSection");
  const pageTitle = document.getElementById("pageTitle");

  // Hide all sections
  dashboardSection.style.display = "none";
  jadwalSection.style.display = "none";
  profilSection.style.display = "none";
  momentSection.style.display = "none";
  transferSection.style.display = "none";
  profileDetailSection.classList.remove("active");

  const activeMenuItem = document.querySelector(
    `.menu-item[onclick="showSection('${section}')"]`
  );
  if (activeMenuItem) {
    activeMenuItem.classList.add("active");
  }

  if (section === "dashboard") {
    dashboardSection.style.display = "block";
    pageTitle.textContent = "Dashboard";
  } else if (section === "jadwal") {
    jadwalSection.style.display = "block";
    pageTitle.textContent = "Jadwal Kuliah";
    renderWeekSchedule();
  } else if (section === "profil") {
    profilSection.style.display = "block";
    pageTitle.textContent = "Profil Kelas";
  } else if (section === "moment") {
    momentSection.style.display = "block";
    pageTitle.textContent = "Moment Kebersamaan";
  } else if (section === "transfer") {
    transferSection.style.display = "block";
    pageTitle.textContent = "Transfer List";
    renderTransferList(); // Panggil fungsi rendering data transfer
  }
  if (window.innerWidth <= 768) {
    toggleSidebar();
  }
}

// Render jadwal hari ini
function renderTodaySchedule() {
  const today = new Date().getDay();
  const todayScheduleContainer = document.getElementById(
    "todayScheduleContainer"
  );
  const todayScheduleTitle = document.getElementById("todayScheduleTitle");
  const todayClassCount = document.getElementById("todayClassCount");

  const todayClasses = scheduleData[today] || [];

  // Update judul dengan nama hari
  todayScheduleTitle.textContent = `Jadwal Hari Ini - ${dayEmojis[today]} ${dayNames[today]}`;

  // Update jumlah kelas hari ini
  todayClassCount.textContent = todayClasses.length;

  // Clear container
  todayScheduleContainer.innerHTML = "";

  if (todayClasses.length === 0) {
    todayScheduleContainer.innerHTML = `
      <div class="no-class-message">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="60" height="60">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
        </svg>
        <h3>Tidak Ada Kelas Hari Ini</h3>
        <p>Selamat menikmati hari libur! 🎉</p>
      </div>
    `;
  } else {
    const dayScheduleDiv = document.createElement("div");
    dayScheduleDiv.className = "day-schedule";

    todayClasses.forEach((cls) => {
      const classCard = createClassCard(cls);
      dayScheduleDiv.appendChild(classCard);
    });

    todayScheduleContainer.appendChild(dayScheduleDiv);
  }
}

// Render jadwal lengkap minggu ini
function renderWeekSchedule() {
  const weekScheduleContainer = document.getElementById(
    "weekScheduleContainer"
  );
  weekScheduleContainer.innerHTML = "";

  // Loop untuk setiap hari dalam seminggu (kecuali minggu)
  for (let day = 1; day <= 6; day++) {
    const dayClasses = scheduleData[day] || [];

    const dayScheduleDiv = document.createElement("div");
    dayScheduleDiv.className = "day-schedule";

    const dayHeader = document.createElement("div");
    dayHeader.className = "day-header";
    dayHeader.textContent = `${dayEmojis[day]} ${dayNames[day]}`;
    dayScheduleDiv.appendChild(dayHeader);

    if (dayClasses.length === 0) {
      const noClassDiv = document.createElement("div");
      noClassDiv.className = "class-card";
      noClassDiv.innerHTML = `
        <div class="class-name" style="color: #999;">Tidak ada kelas</div>
      `;
      dayScheduleDiv.appendChild(noClassDiv);
    } else {
      dayClasses.forEach((cls) => {
        const classCard = createClassCard(cls);
        dayScheduleDiv.appendChild(classCard);
      });
    }

    weekScheduleContainer.appendChild(dayScheduleDiv);
  }
}

// Helper function untuk membuat class card
function createClassCard(cls) {
  const classCard = document.createElement("div");
  classCard.className = "class-card";

  classCard.innerHTML = `
    <div class="class-name">${cls.name}</div>
    <div class="class-details">
      <div class="detail-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
        ${cls.time}
      </div>
      <div class="detail-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        ${cls.room}
      </div>
      <span class="sks-badge">${cls.sks} SKS</span>
    </div>
  `;

  return classCard;
}

// Render Member Cards
function renderMemberCards() {
  const membersGrid = document.getElementById("membersGrid");

  studentsData.forEach((student) => {
    const memberCard = document.createElement("div");
    memberCard.className = "member-card";
    memberCard.onclick = () =>
      showProfileDetail(student.id, student.name, student.nim, student.avatar);

    memberCard.innerHTML = `
      <div class="member-avatar">
        <img src="${student.avatar}" alt="${student.name}" />
      </div>
      <div class="member-name">${student.name}</div>
      <div class="member-nim">${student.nim}</div>
      <a
        href="https://instagram.com/${student.instagram}"
        target="_blank"
        class="instagram-link"
        onclick="event.stopPropagation()"
      >
        <svg class="instagram-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
        @${student.instagram}
      </a>
    `;

    membersGrid.appendChild(memberCard);
  });
}

// Render Moment Cards
function renderMomentCards() {
  const momentGallery = document.getElementById("momentGallery");

  if (!momentGallery) return;

  momentGallery.innerHTML = "";

  momentsData.forEach((moment) => {
    const momentCard = document.createElement("div");
    momentCard.className = "moment-card";

    momentCard.innerHTML = `
      <img src="${moment.image}" alt="${moment.title}" class="moment-image" />
      <div class="moment-content">
        <div class="moment-title">${moment.title}</div>
        <div class="moment-date">📅 ${moment.date}</div>
        <div class="moment-description">${moment.description}</div>
      </div>
    `;

    momentGallery.appendChild(momentCard);
  });
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  loadDarkMode();
  renderMemberCards();
  renderTodaySchedule();
  renderMomentCards();
  renderTransferList();
  showSection("dashboard");
});
