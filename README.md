# simak.ac.id
<Jovano Kakalang, S.Ak>
<html lang="id" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Portal Akademik, Administrasi Kelas & CBT Terintegrasi</title>
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Font Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <!-- Font Awesome Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: { sans: ['Inter', 'sans-serif'] },
          colors: {
            brand: {
              50: '#eff6ff',
              100: '#dbeafe',
              500: '#3b82f6',
              600: '#2563eb',
              700: '#1d4ed8',
              800: '#1e40af',
              900: '#1e3a8a',
            }
          }
        }
      }
    }
  </script>
  <style>
    /* Canvas Latar Belakang Animasi Halus */
    #bg-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: -1;
      background: linear-gradient(135deg, #f0f7ff 0%, #e0e7ff 45%, #f8fafc 100%);
    }
    /* Glassmorphism & Card Polish */
    .glass {
      background: rgba(255, 255, 255, 0.86);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.7);
    }
    .glass-dark {
      background: rgba(15, 23, 42, 0.92);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
    }
    /* Custom Scrollbar */
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 9999px; }
    ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }

    /* Print Styles untuk Kartu Login */
    @media print {
      body * { visibility: hidden !important; }
      #print-area, #print-area * { visibility: visible !important; }
      #print-area {
        position: fixed !important;
        left: 0 !important;
        top: 0 !important;
        width: 100% !important;
        background: white !important;
        padding: 20px !important;
        box-shadow: none !important;
      }
      .no-print { display: none !important; }
    }
    /* Animasi Transisi Halus */
    .fade-in { animation: fadeIn 0.25s ease-out forwards; }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    /* Hide scrollbar on mobile bottom nav */
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  </style>
</head>
<body class="font-sans text-slate-800 antialiased overflow-x-hidden min-h-screen">

  <!-- Animated Background Canvas -->
  <canvas id="bg-canvas"></canvas>

  <!-- Toast Notification Container -->
  <div id="toast-container" class="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] sm:w-auto pointer-events-none"></div>

  <!-- Generic Custom Modal (Menggantikan alert/confirm) -->
  <div id="custom-modal" class="fixed inset-0 z-[90] hidden items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden fade-in">
      <div class="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/80">
        <h3 id="modal-title" class="text-base sm:text-lg font-bold text-slate-800">Judul Modal</h3>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-200 flex items-center justify-center text-slate-500 transition">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div id="modal-body" class="p-5 overflow-y-auto flex-1 text-sm text-slate-700"></div>
      <div id="modal-footer" class="px-5 py-3 border-t border-slate-100 bg-slate-50/60 flex justify-end gap-2"></div>
    </div>
  </div>

  <!-- Print Area Khusus Kartu Login -->
  <div id="print-area" class="hidden"></div>

  <!-- Overlay Layar Terkunci CBT Anti-Cheat -->
  <div id="cbt-lock-overlay" class="fixed inset-0 z-[120] hidden items-center justify-center glass-dark p-4 text-white">
    <div class="max-w-md w-full bg-slate-900 border border-rose-500/60 rounded-3xl p-6 sm:p-8 text-center shadow-2xl fade-in">
      <div class="w-16 h-16 mx-auto rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center text-3xl mb-4 animate-pulse">
        <i class="fa-solid fa-shield-halved"></i>
      </div>
      <h2 class="text-xl sm:text-2xl font-extrabold text-white mb-2">UJIAN TERKUNCI!</h2>
      <p class="text-slate-300 text-sm mb-4">
        Sistem mendeteksi Anda <span class="text-rose-400 font-semibold">keluar dari tab atau layar ujian</span>. Pelanggaran ini telah dicatat ke server monitoring Admin/Pengawas.
      </p>
      <div class="bg-slate-800/80 rounded-xl p-3 mb-5 border border-slate-700 text-xs text-slate-300 flex items-center justify-between">
        <span>Total Pelanggaran:</span>
        <span id="lock-violation-count" class="text-rose-400 font-bold text-sm">1</span>
      </div>
      <div class="text-left mb-4">
        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Masukkan PIN Pengawas / Admin untuk Membuka:</label>
        <input id="unlock-pin-input" type="password" inputmode="numeric" placeholder="Contoh: 123456" class="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500 text-center tracking-widest text-lg" />
      </div>
      <button onclick="attemptUnlockCBT()" class="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold transition shadow-lg shadow-rose-900/50">
        <i class="fa-solid fa-unlock-keyhole mr-2"></i>Buka Kunci Ujian
      </button>
    </div>
  </div>

  <!-- ================= LOGIN SCREEN ================= -->
  <div id="login-view" class="min-h-screen flex flex-col justify-center items-center p-4 sm:p-6">
    <div class="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <!-- Kolom Kiri: Info & Berita Terbaru -->
      <div class="lg:col-span-7 glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl shadow-blue-900/5">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold border border-brand-100 mb-5">
            <i class="fa-solid fa-graduation-cap"></i>
            <span id="brand-school-badge">SMA / SMK Nusantara Digital</span>
          </div>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-3">
            Portal Akademik, <span class="text-brand-600">Administrasi Kelas</span> & CBT Terintegrasi
          </h1>
          <p class="text-slate-600 text-sm sm:text-base mb-6">
            Platform terpadu untuk Absensi Wajah ber-watermark, Ruang Belajar Digital, Monitoring SPP, Jurnal Guru, dan Ujian CBT Anti-Cheat dengan sinkronisasi Google Sheets.
          </p>

          <!-- Highlight Fitur -->
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            <div class="bg-white/80 rounded-2xl p-3 border border-slate-100">
              <div class="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-2"><i class="fa-solid fa-camera"></i></div>
              <div class="text-xs font-bold text-slate-800">Absensi Wajah</div>
              <div class="text-[11px] text-slate-500">Watermark & WA Ortu</div>
            </div>
            <div class="bg-white/80 rounded-2xl p-3 border border-slate-100">
              <div class="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-2"><i class="fa-solid fa-shield-cat"></i></div>
              <div class="text-xs font-bold text-slate-800">CBT Anti-Cheat</div>
              <div class="text-[11px] text-slate-500">5 Tipe Soal & PIN Lock</div>
            </div>
            <div class="bg-white/80 rounded-2xl p-3 border border-slate-100 col-span-2 sm:col-span-1">
              <div class="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-2"><i class="fa-solid fa-cloud-arrow-up"></i></div>
              <div class="text-xs font-bold text-slate-800">Cloud & Offline</div>
              <div class="text-[11px] text-slate-500">Google Sheets Sync</div>
            </div>
          </div>
        </div>

        <!-- Preview Berita Pendidikan -->
        <div class="border-t border-slate-200/70 pt-4">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <i class="fa-solid fa-newspaper text-brand-600"></i> Berita & Pengumuman Terkini
            </h3>
            <span class="text-[11px] text-slate-400" id="login-sync-status">Offline-First Aktif</span>
          </div>
          <div id="login-news-list" class="space-y-2 max-h-40 overflow-y-auto pr-1"></div>
        </div>
      </div>

      <!-- Kolom Kanan: Form Login (TANPA tombol demo) -->
      <div class="lg:col-span-5 glass rounded-3xl p-6 sm:p-8 flex flex-col justify-center shadow-xl shadow-blue-900/5">
        <div class="text-center mb-6">
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-600 to-indigo-700 text-white flex items-center justify-center text-2xl mx-auto shadow-lg shadow-brand-500/30 mb-3">
            <i class="fa-solid fa-school"></i>
          </div>
          <h2 class="text-xl font-extrabold text-slate-900">Masuk ke Portal</h2>
          <p class="text-xs text-slate-500 mt-1">Gunakan Username dan Password resmi dari sekolah</p>
        </div>

        <form id="login-form" onsubmit="handleLogin(event)" class="space-y-4">
          <div>
            <label for="login-username" class="block text-xs font-semibold text-slate-700 mb-1.5">Username</label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400"><i class="fa-solid fa-user"></i></span>
              <input id="login-username" type="text" required autocomplete="username" placeholder="Masukkan username" class="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition" />
            </div>
          </div>
          <div>
            <label for="login-password" class="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400"><i class="fa-solid fa-lock"></i></span>
              <input id="login-password" type="password" required autocomplete="current-password" placeholder="Masukkan password" class="w-full pl-10 pr-11 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition" />
              <button type="button" onclick="togglePasswordVisibility('login-password', this)" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600">
                <i class="fa-solid fa-eye"></i>
              </button>
            </div>
          </div>

          <div id="login-error" class="hidden text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5"></div>

          <button type="submit" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-brand-500/25 transition active:scale-[0.99]">
            <i class="fa-solid fa-right-to-bracket mr-2"></i>Masuk Sekarang
          </button>
        </form>

        <div class="mt-6 pt-4 border-t border-slate-200/70 text-center">
          <p class="text-[11px] text-slate-500 leading-relaxed">
            Akses akun Siswa, Orang Tua, Wali Kelas, dan Guru Mapel dibuat oleh Administrator Sekolah melalui kartu login resmi.
          </p>
        </div>
      </div>
    </div>
  </div>

  <!-- ================= MAIN APP SHELL ================= -->
  <div id="app-view" class="hidden min-h-screen flex flex-col lg:flex-row">
    <!-- Sidebar Desktop -->
    <aside class="hidden lg:flex lg:flex-col w-64 shrink-0 glass border-r border-white/80 min-h-screen sticky top-0 h-screen z-30">
      <div class="p-5 border-b border-slate-200/60 flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-indigo-700 text-white flex items-center justify-center text-lg shadow-md">
          <i class="fa-solid fa-school"></i>
        </div>
        <div class="min-w-0">
          <div class="text-sm font-extrabold text-slate-900 truncate" id="sidebar-school-name">Portal Akademik</div>
          <div class="text-[11px] text-slate-500 font-medium capitalize" id="sidebar-role-badge">Peran</div>
        </div>
      </div>
      <nav id="desktop-nav" class="flex-1 p-3 space-y-1 overflow-y-auto"></nav>
      <div class="p-3 border-t border-slate-200/60 space-y-2">
        <button onclick="syncWithGoogleSheets('both')" class="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold border border-emerald-200 transition">
          <i class="fa-solid fa-rotate"></i> Sinkron Cloud
        </button>
        <button onclick="handleLogout()" class="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold border border-rose-200 transition">
          <i class="fa-solid fa-right-from-bracket"></i> Keluar
        </button>
      </div>
    </aside>

    <!-- Area Konten Utama -->
    <div class="flex-1 flex flex-col min-w-0 pb-20 lg:pb-8">
      <!-- Top Header -->
      <header class="sticky top-0 z-20 glass border-b border-white/80 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <div class="lg:hidden w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-indigo-700 text-white flex items-center justify-center shrink-0">
            <i class="fa-solid fa-school text-sm"></i>
          </div>
          <div class="min-w-0">
            <h1 id="page-title" class="text-base sm:text-lg font-extrabold text-slate-900 truncate">Dashboard</h1>
            <p id="page-subtitle" class="text-[11px] text-slate-500 truncate hidden sm:block">Selamat datang di portal terintegrasi</p>
          </div>
        </div>
        <div class="flex items-center gap-2 sm:gap-3 shrink-0">
          <button onclick="syncWithGoogleSheets('both')" title="Sinkronisasi Google Sheets" class="lg:hidden w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center text-sm">
            <i class="fa-solid fa-rotate"></i>
          </button>
          <div class="hidden sm:flex items-center gap-2.5 bg-white/80 border border-slate-200/80 rounded-xl px-3 py-1.5">
            <div class="w-7 h-7 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold" id="header-avatar">A</div>
            <div class="leading-tight">
              <div id="header-user-name" class="text-xs font-bold text-slate-800 max-w-[140px] truncate">Nama</div>
              <div id="header-user-role" class="text-[10px] text-slate-500">Peran</div>
            </div>
          </div>
          <button onclick="handleLogout()" title="Keluar" class="lg:hidden w-9 h-9 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center text-sm">
            <i class="fa-solid fa-right-from-bracket"></i>
          </button>
        </div>
      </header>

      <!-- Main Dynamic Content -->
      <main id="main-content" class="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto fade-in"></main>
    </div>

    <!-- Bottom Navigation Mobile -->
    <nav id="mobile-nav" class="lg:hidden fixed bottom-0 inset-x-0 z-30 glass border-t border-slate-200/80 px-2 py-1.5 flex items-center justify-around overflow-x-auto no-scrollbar shadow-[0_-4px_20px_rgba(15,23,42,0.06)]"></nav>
  </div>

  <!-- ================= APPLICATION JAVASCRIPT ================= -->
  <script>
    /*************************************************************************
     * 1. KONFIGURASI & DEFAULT STATE (OFFLINE-FIRST)
     *************************************************************************/
    const STORAGE_KEY = 'SIMAK_PORTAL_STATE_V2';
    let currentUser = null;
    let currentTab = 'dashboard';
    let cbtCenterSubTab = 'assign';
    let clockInterval = null;
    let cameraStream = null;
    let capturedPhotoDataUrl = '';
    let cbtSession = {
      active: false,
      locked: false,
      examId: '',
      subject: '',
      remainingSec: 0,
      timerId: null,
      violations: 0,
      answers: {},
      orderedQuestions: []
    };

    function getDefaultState() {
      return {
        settings: {
          schoolName: 'SMA Nusantara Digital',
          academicYear: '2026/2027',
          gasUrl: '',
          lastSync: '',
          examToken: 'UJIAN2026',
          adminPin: '123456',
          defaultDuration: 60,
          openTime: '',
          closeTime: '',
          maxViolations: 3,
          shuffleQuestions: true,
          shuffleOptions: false,
          showScoreToStudent: true,
          autoSubmitOnMaxViolation: true,
          requireTokenReentry: true,
          requireSppPaid: false,
          enableFullscreen: true,
          blockCopyPaste: true,
          weights: { pg: 20, bs: 10, singkat: 15, menjodohkan: 25, essay: 30 }
        },
        users: [
          {
            id: 'u-admin',
            username: 'Admin',
            password: 'Admin12345',
            role: 'admin',
            name: 'Administrator Utama',
            kelas: '-',
            parentPhone: '-',
            active: true
          },
          {
            id: 'u-guru1',
            username: 'guru1',
            password: '12345',
            role: 'guru',
            name: 'Budi Santoso, S.Pd',
            kelas: 'X IPA 1',
            parentPhone: '-',
            active: true
          },
          {
            id: 'u-wali1',
            username: 'wali1',
            password: '12345',
            role: 'wali',
            name: 'Siti Aminah, S.Pd',
            kelas: 'X IPA 1',
            parentPhone: '-',
            active: true
          },
          {
            id: 'u-siswa1',
            username: 'siswa1',
            password: '12345',
            role: 'siswa',
            name: 'Andi Pratama',
            kelas: 'X IPA 1',
            parentPhone: '6281234567890',
            nisn: '0081234567',
            sppStatus: 'Lunas',
            sppMonth: 'Desember 2026',
            active: true
          },
          {
            id: 'u-ortu1',
            username: 'ortu1',
            password: '12345',
            role: 'ortu',
            name: 'Bapak Pratama',
            kelas: 'X IPA 1',
            childId: 'u-siswa1',
            parentPhone: '6281234567890',
            active: true
          }
        ],
        schedules: [
          { id: 'sc-1', day: 'Senin', time: '07:30 - 09:00', kelas: 'X IPA 1', room: 'R.101', subject: 'Matematika', teacher: 'Budi Santoso, S.Pd' },
          { id: 'sc-2', day: 'Selasa', time: '07:30 - 09:00', kelas: 'X IPA 1', room: 'Lab 1', subject: 'Fisika', teacher: 'Siti Aminah, S.Pd' },
          { id: 'sc-3', day: 'Rabu', time: '09:15 - 10:45', kelas: 'X IPA 1', room: 'R.102', subject: 'Bahasa Indonesia', teacher: 'Budi Santoso, S.Pd' }
        ],
        news: [
          {
            id: 'n-1',
            title: 'Pelaksanaan Ujian CBT Semester Ganjil',
            category: 'Akademik',
            content: 'Seluruh siswa diharapkan membawa kartu login resmi dan memastikan koneksi stabil sebelum ujian CBT dimulai.',
            date: '2026-12-22',
            author: 'Administrator Utama'
          },
          {
            id: 'n-2',
            title: 'Batas Akhir Konfirmasi Administrasi SPP',
            category: 'Administrasi',
            content: 'Orang tua/wali siswa dapat memantau status SPP secara langsung melalui portal SIMAK.',
            date: '2026-12-20',
            author: 'Administrator Utama'
          }
        ],
        materials: [
          {
            id: 'm-1',
            title: 'Modul Aljabar Linear',
            subject: 'Matematika',
            type: 'PDF',
            url: 'https://example.com',
            kelas: 'X IPA 1',
            description: 'Ringkasan materi dan latihan soal persamaan linear.',
            author: 'Budi Santoso, S.Pd',
            date: '2026-12-21'
          }
        ],
        exams: [
          {
            id: 'ex-1',
            subject: 'Matematika',
            teacher: 'Budi Santoso, S.Pd',
            kelas: 'X IPA 1',
            duration: 45,
            token: 'UJIAN2026',
            status: 'Aktif / Disetujui',
            showScore: true,
            shuffle: true,
            schedule: 'Hari Ini'
          },
          {
            id: 'ex-2',
            subject: 'Fisika',
            teacher: 'Siti Aminah, S.Pd',
            kelas: 'X IPA 1',
            duration: 60,
            token: 'FIS2026',
            status: 'Menunggu Persetujuan',
            showScore: true,
            shuffle: false,
            schedule: 'Besok'
          }
        ],
        questions: [
          {
            id: 'q-1',
            type: 'pg',
            subject: 'Matematika',
            prompt: 'Berapakah hasil dari 2x + 4 = 10? Nilai x adalah...',
            image: '',
            options: { A: '1', B: '2', C: '3', D: '4', E: '5' },
            answer: 'C'
          },
          {
            id: 'q-2',
            type: 'bs',
            subject: 'Matematika',
            prompt: 'Hasil dari 5 x 5 adalah 25.',
            image: '',
            options: {},
            answer: 'Benar'
          },
          {
            id: 'q-3',
            type: 'singkat',
            subject: 'Matematika',
            prompt: 'Apa ibukota Provinsi Sulawesi Utara?',
            image: '',
            options: {},
            answer: 'Manado'
          }
        ],
        attendance: [],
        grades: [
          { id: 'g-1', userId: 'u-siswa1', studentName: 'Andi Pratama', kelas: 'X IPA 1', subject: 'Matematika', type: 'Tugas Harian', score: 90, note: 'Sangat baik', date: '2026-12-18' }
        ],
        cbtResults: [],
        violations: [],
        journals: [],
        activityLogs: [
          { text: 'Sistem SIMAK & CBT siap digunakan.', icon: 'fa-circle-check', color: 'text-emerald-600 bg-emerald-100', time: new Date().toLocaleTimeString('id-ID') }
        ]
      };
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          return { ...getDefaultState(), ...parsed, settings: { ...getDefaultState().settings, ...(parsed.settings || {}) } };
        }
      } catch (e) {
        console.warn('Gagal memuat state lokal:', e);
      }
      return getDefaultState();
    }

    let state = loadState();

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.warn('Gagal menyimpan state lokal:', e);
      }
    }

    /*************************************************************************
     * 2. HELPER & UI UTILITIES
     *************************************************************************/
    function genId(prefix = 'id') {
      return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function addActivityLog(text, icon = 'fa-circle-info', color = 'text-brand-600 bg-brand-100') {
      if (!Array.isArray(state.activityLogs)) state.activityLogs = [];
      state.activityLogs.unshift({ text, icon, color, time: new Date().toLocaleTimeString('id-ID') });
      state.activityLogs = state.activityLogs.slice(0, 20);
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const colors = {
        success: 'bg-emerald-600 text-white',
        error: 'bg-rose-600 text-white',
        warning: 'bg-amber-500 text-white',
        info: 'bg-slate-900 text-white'
      };
      const el = document.createElement('div');
      el.className = `pointer-events-auto px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2 fade-in ${colors[type] || colors.info}`;
      el.innerHTML = `<span>${escapeHtml(message)}</span>`;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.25s';
        setTimeout(() => el.remove(), 260);
      }, 3200);
    }

    function openModal(title, bodyHtml, footerHtml = '') {
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').innerHTML = bodyHtml;
      document.getElementById('modal-footer').innerHTML = footerHtml;
      const m = document.getElementById('custom-modal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeModal() {
      const m = document.getElementById('custom-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function togglePasswordVisibility(inputId, btn) {
      const inp = document.getElementById(inputId);
      if (!inp) return;
      const isPass = inp.type === 'password';
      inp.type = isPass ? 'text' : 'password';
      if (btn) btn.innerHTML = `<i class="fa-solid ${isPass ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
    }

    /*************************************************************************
     * 3. RENDER PLACEHOLDER UNTUK SUB-HALAMAN PENDUKUNG
     *************************************************************************/
    function renderJadwal(el) {
      setHeader('Jadwal Pelajaran', 'Tersinkronisasi otomatis untuk seluruh peran');
      const canEdit = currentUser.role === 'admin' || currentUser.role === 'guru' || currentUser.role === 'wali';
      const list = (state.schedules || []).filter(s => currentUser.role !== 'siswa' || !currentUser.kelas || currentUser.kelas === '-' || s.kelas === currentUser.kelas);
      el.innerHTML = `
        <div class="glass rounded-2xl p-4 sm:p-5 space-y-4">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-slate-800">Daftar Jadwal (${list.length})</h3>
            ${canEdit ? `<button onclick="openScheduleModal()" class="px-3.5 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold"><i class="fa-solid fa-plus mr-1"></i>Tambah Jadwal</button>` : ''}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            ${list.length ? list.map(s => `
              <div class="p-4 rounded-xl bg-white/80 border border-slate-100 flex flex-col justify-between gap-2">
                <div>
                  <div class="flex justify-between text-[10px] mb-1">
                    <span class="font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">${escapeHtml(s.day)}</span>
                    <span class="text-slate-400 font-mono">${escapeHtml(s.time)}</span>
                  </div>
                  <div class="text-sm font-bold text-slate-900">${escapeHtml(s.subject)}</div>
                  <div class="text-[11px] text-slate-500">${escapeHtml(s.teacher)} • ${escapeHtml(s.kelas)} (${escapeHtml(s.room || '-')})</div>
                </div>
                ${canEdit ? `
                  <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button onclick="openScheduleModal('${s.id}')" class="text-[11px] font-semibold text-brand-600">Edit</button>
                    <button onclick="deleteSchedule('${s.id}')" class="text-[11px] font-semibold text-rose-600">Hapus</button>
                  </div>
                ` : ''}
              </div>
            `).join('') : `<div class="text-xs text-slate-400 md:col-span-3">Belum ada jadwal pelajaran.</div>`}
          </div>
        </div>
      `;
    }

    function renderOrtuAbsensi(el) {
      setHeader('Kehadiran Anak', 'Riwayat absensi wajah terbaru lengkap dengan foto');
      const child = state.users.find(u => u.id === currentUser.childId);
      const list = child ? state.attendance.filter(a => a.userId === child.id) : [];
      el.innerHTML = `
        <div class="glass rounded-2xl p-5 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-extrabold text-slate-800">
              <i class="fa-solid fa-camera text-brand-600 mr-1.5"></i>Foto Kehadiran ${child ? escapeHtml(child.name) : 'Anak'}
            </h3>
            <span class="text-[11px] text-slate-500">${list.length} catatan</span>
          </div>
          ${list.length ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${list.map(a => `
                <div class="bg-white/90 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  ${a.photoDataUrl
                    ? `<img src="${a.photoDataUrl}" alt="Foto absensi ${escapeHtml(a.name)}" class="w-full h-48 object-cover cursor-pointer" onclick="window.open('${a.photoDataUrl}','_blank')" />`
                    : `<div class="w-full h-48 bg-slate-100 flex items-center justify-center text-slate-400 text-xs">Tidak ada foto</div>`}
                  <div class="p-3.5">
                    <div class="flex items-center justify-between mb-1">
                      <span class="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">${escapeHtml(a.status)}</span>
                      <span class="text-[11px] text-slate-500">${escapeHtml(a.kelas || '-')}</span>
                    </div>
                    <div class="text-xs font-bold text-slate-800">${escapeHtml(a.name)}</div>
                    <div class="text-[11px] text-slate-500 mt-0.5"><i class="fa-regular fa-clock mr-1"></i>${escapeHtml(a.date)} • ${escapeHtml(a.time)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="text-xs text-slate-400 py-6 text-center">Belum ada foto absensi anak.</div>`}
        </div>
      `;
    }

    function renderDashboard(el) {
      setHeader('Dashboard Utama SIMAK', `${state.settings.schoolName} • Tahun Ajaran ${state.settings.academicYear}`);
      const siswaList = state.users.filter(u => u.role === 'siswa');
      const siswaCount = siswaList.length;
      const lunasCount = siswaList.filter(u => u.sppStatus === 'Lunas').length;
      const sppPercent = siswaCount ? Math.round((lunasCount / siswaCount) * 100) : 0;
      const todayStr = new Date().toISOString().split('T')[0];
      const attToday = state.attendance.filter(a => a.date === todayStr).length;
      const attPercent = siswaCount ? Math.min(100, Math.round((attToday / siswaCount) * 100)) : 0;
      const activeExams = (state.exams || []).filter(e => e.status === 'Aktif / Disetujui').length;
      const pendingExams = (state.exams || []).filter(e => e.status === 'Menunggu Persetujuan').length;
      const isOnline = navigator.onLine;
      const dateFull = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      const timeNow = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      const quickActions = currentUser.role === 'siswa' ? [
        { tab: 'absensi', label: 'Absen Wajah', icon: 'fa-camera', color: 'from-blue-600 to-indigo-600' },
        { tab: 'cbt_siswa', label: 'Ujian CBT', icon: 'fa-pen-to-square', color: 'from-emerald-600 to-teal-600' },
        { tab: 'materi', label: 'Ruang Belajar', icon: 'fa-book-open', color: 'from-amber-500 to-orange-500' },
        { tab: 'nilai', label: 'Nilai & SPP', icon: 'fa-award', color: 'from-purple-600 to-pink-600' }
      ] : currentUser.role === 'admin' ? [
        { tab: 'cbt_center', label: 'CBT Center', icon: 'fa-laptop-code', color: 'from-indigo-600 to-blue-600' },
        { tab: 'spp', label: 'Kelola SPP', icon: 'fa-money-check-dollar', color: 'from-emerald-600 to-teal-600' },
        { tab: 'users', label: 'Akun & Kartu', icon: 'fa-id-card', color: 'from-slate-800 to-slate-600' },
        { tab: 'news', label: 'Buat Berita', icon: 'fa-newspaper', color: 'from-amber-500 to-orange-500' }
      ] : [
        { tab: currentUser.role === 'guru' ? 'cbt_center' : 'wali_absensi', label: currentUser.role === 'guru' ? 'CBT Center' : 'Rekap Absen', icon: 'fa-laptop-code', color: 'from-indigo-600 to-blue-600' },
        { tab: currentUser.role === 'guru' ? 'materi' : 'jurnal', label: currentUser.role === 'guru' ? 'Input Materi' : 'Jurnal Kelas', icon: 'fa-cloud-arrow-up', color: 'from-emerald-600 to-teal-600' },
        { tab: currentUser.role === 'guru' ? 'guru_nilai' : 'jadwal', label: currentUser.role === 'guru' ? 'Input Nilai' : 'Jadwal', icon: 'fa-square-poll-vertical', color: 'from-amber-500 to-orange-500' },
        { tab: currentUser.role === 'ortu' ? 'ortu_nilai' : 'news_view', label: currentUser.role === 'ortu' ? 'Nilai & SPP' : 'Pengumuman', icon: 'fa-bullhorn', color: 'from-purple-600 to-pink-600' }
      ];

      el.innerHTML = `
        <!-- Hero Welcome Banner -->
        <div class="rounded-3xl p-5 sm:p-7 mb-5 text-white bg-gradient-to-r from-brand-700 via-indigo-700 to-slate-900 shadow-xl shadow-blue-900/15 relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10 blur-xl pointer-events-none"></div>
          <div class="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-2">
                <span class="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold">
                  <i class="fa-solid fa-user-shield mr-1"></i>${ROLE_LABELS[currentUser.role] || currentUser.role}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${isOnline ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-300/30' : 'bg-amber-400/20 text-amber-200 border border-amber-300/30'}">
                  <i class="fa-solid fa-circle text-[7px] mr-1 ${isOnline ? 'text-emerald-300 animate-pulse' : 'text-amber-300'}"></i>${isOnline ? 'Online' : 'Offline-First'}
                </span>
              </div>
              <h2 class="text-xl sm:text-3xl font-extrabold tracking-tight">Selamat Datang, ${escapeHtml(currentUser.name)}!</h2>
              <p class="text-xs sm:text-sm text-blue-100 mt-1">${dateFull} • ${escapeHtml(state.settings.schoolName)}</p>
            </div>
            <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 text-center shrink-0">
              <div id="live-wita-clock" class="text-xl sm:text-2xl font-mono font-extrabold tracking-wider">${timeNow}</div>
              <div class="text-[10px] uppercase tracking-widest text-blue-200 font-semibold">Waktu Indonesia Tengah (WITA)</div>
            </div>
          </div>
        </div>

        <!-- KPI Cards Grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-5">
          ${statCard('Siswa Aktif', siswaCount, 'fa-user-graduate', 'bg-blue-100 text-blue-600')}
          ${statCard('Ujian Aktif', activeExams, 'fa-laptop-code', 'bg-emerald-100 text-emerald-600')}
          ${statCard('Menunggu Acc', pendingExams, 'fa-hourglass-half', 'bg-amber-100 text-amber-600')}
          ${statCard('Absen Hari Ini', attToday, 'fa-camera', 'bg-indigo-100 text-indigo-600')}
          ${statCard('SPP Lunas', `${sppPercent}%`, 'fa-wallet', 'bg-teal-100 text-teal-600')}
          ${statCard('Berita Aktif', state.news.length, 'fa-newspaper', 'bg-rose-100 text-rose-600')}
        </div>

        <!-- Panel Akses Cepat -->
        <div class="glass rounded-2xl p-4 sm:p-5 mb-5">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-sm font-extrabold text-slate-800"><i class="fa-solid fa-bolt text-amber-500 mr-1.5"></i>Akses Cepat</h3>
            <span class="text-[11px] text-slate-400">Navigasi satu klik</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            ${quickActions.map(qa => `
              <button onclick="switchTab('${qa.tab}')" class="p-3.5 rounded-2xl text-white bg-gradient-to-br ${qa.color} shadow-md hover:shadow-lg hover:-translate-y-0.5 transition text-left">
                <i class="fa-solid ${qa.icon} text-lg mb-2 block opacity-90"></i>
                <div class="text-xs font-extrabold">${qa.label}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Grafik Progress, Jadwal & Live Log -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-5">
          <!-- Progress Bars -->
          <div class="glass rounded-2xl p-5 space-y-4">
            <h3 class="text-sm font-extrabold text-slate-800"><i class="fa-solid fa-chart-simple text-brand-600 mr-1.5"></i>Statistik Kehadiran & SPP</h3>
            <div>
              <div class="flex justify-between text-xs font-semibold mb-1.5">
                <span class="text-slate-600">Persentase Kehadiran Hari Ini</span>
                <span class="text-brand-700">${attPercent}% (${attToday}/${siswaCount})</span>
              </div>
              <div class="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500" style="width:${attPercent}%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-xs font-semibold mb-1.5">
                <span class="text-slate-600">Rasio Kelulusan SPP</span>
                <span class="text-emerald-700">${sppPercent}% (${lunasCount}/${siswaCount})</span>
              </div>
              <div class="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500" style="width:${sppPercent}%"></div>
              </div>
            </div>
            <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Bank Soal Tersedia:</span>
              <strong class="text-slate-800">${state.questions.length} Soal (5 Tipe)</strong>
            </div>
          </div>

          <!-- Jadwal & Agenda Ujian -->
          <div class="glass rounded-2xl p-5">
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-sm font-extrabold text-slate-800"><i class="fa-solid fa-calendar-day text-emerald-600 mr-1.5"></i>${currentUser.role === 'siswa' ? 'Jadwal Pelajaran' : 'Agenda Ujian & Jadwal'}</h3>
              <button onclick="switchTab('jadwal')" class="text-[11px] font-bold text-brand-600 hover:underline">Lihat Lengkap</button>
            </div>
            ${currentUser.role === 'siswa' ? `
              <div class="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                ${(state.schedules || []).filter(s => !currentUser.kelas || currentUser.kelas === '-' || s.kelas === currentUser.kelas).map(s => {
                  const todayName = new Date().toLocaleDateString('id-ID', { weekday: 'long' });
                  const isToday = (s.day || '').toLowerCase() === todayName.toLowerCase();
                  return `
                    <div class="p-3 rounded-xl border flex items-center justify-between gap-2 ${isToday ? 'bg-brand-50 border-brand-200' : 'bg-white/80 border-slate-100'}">
                      <div class="min-w-0">
                        <div class="text-xs font-bold text-slate-800 truncate">${escapeHtml(s.subject)} ${isToday ? '<span class="ml-1 text-[9px] bg-brand-600 text-white px-1.5 py-0.5 rounded-full">HARI INI</span>' : ''}</div>
                        <div class="text-[11px] text-slate-500">${escapeHtml(s.day)} • ${escapeHtml(s.time)} • ${escapeHtml(s.room || '-')}</div>
                      </div>
                      <span class="shrink-0 text-[10px] font-semibold text-slate-500 truncate max-w-[90px]">${escapeHtml(s.teacher)}</span>
                    </div>
                  `;
                }).join('') || `<div class="text-xs text-slate-400">Belum ada jadwal untuk kelas ${escapeHtml(currentUser.kelas)}.</div>`}
              </div>
            ` : `
              <div class="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                ${(state.exams || []).slice(0, 4).map(ex => `
                  <div class="p-3 rounded-xl bg-white/80 border border-slate-100 flex items-center justify-between gap-2">
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-slate-800 truncate">${escapeHtml(ex.subject)} (${escapeHtml(ex.kelas)})</div>
                      <div class="text-[11px] text-slate-500">${escapeHtml(ex.schedule || 'Sesuai Jadwal')} • ${ex.duration} mnt</div>
                    </div>
                    <span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${ex.status === 'Aktif / Disetujui' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">${escapeHtml(ex.status === 'Aktif / Disetujui' ? 'Aktif' : 'Pending')}</span>
                  </div>
                `).join('')}
              </div>
            `}
          </div>

          <!-- Aktivitas Terbaru (Live Log) -->
          <div class="glass rounded-2xl p-5">
            <h3 class="text-sm font-extrabold text-slate-800 mb-3"><i class="fa-solid fa-wave-square text-rose-500 mr-1.5"></i>Aktivitas Terbaru (Live Log)</h3>
            <div class="space-y-2.5 max-h-52 overflow-y-auto pr-1">
              ${(state.activityLogs || []).slice(0, 5).map(l => `
                <div class="flex items-start gap-2.5 text-xs">
                  <div class="w-7 h-7 rounded-lg ${l.color} flex items-center justify-center shrink-0 text-[11px]"><i class="fa-solid ${l.icon}"></i></div>
                  <div class="min-w-0">
                    <div class="text-slate-700 leading-snug">${escapeHtml(l.text)}</div>
                    <div class="text-[10px] text-slate-400">${escapeHtml(l.time)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Sorotan Berita & Pengumuman -->
        <div class="glass rounded-2xl p-5">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-sm font-extrabold text-slate-800"><i class="fa-solid fa-newspaper text-brand-600 mr-1.5"></i>Sorotan Berita & Pengumuman</h3>
            <button onclick="switchTab('${currentUser.role === 'admin' || currentUser.role === 'wali' ? 'news' : 'news_view'}')" class="text-xs font-bold text-brand-600 hover:underline">Lihat Semua</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            ${state.news.slice(0, 3).map(n => `
              <div class="p-4 rounded-2xl bg-white/80 border border-slate-100 hover:shadow-sm transition">
                <div class="flex justify-between text-[10px] mb-1.5">
                  <span class="font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">${escapeHtml(n.category)}</span>
                  <span class="text-slate-400">${escapeHtml(n.date)}</span>
                </div>
                <div class="text-xs font-extrabold text-slate-900 mb-1">${escapeHtml(n.title)}</div>
                <p class="text-[11px] text-slate-600 line-clamp-2">${escapeHtml(n.content)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      if (clockInterval) clearInterval(clockInterval);
      clockInterval = setInterval(() => {
        const clk = document.getElementById('live-wita-clock');
        if (clk) clk.textContent = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      }, 1000);
    }

    /*************************************************************************
     * 9. ADMIN: MANAJEMEN AKUN & CETAK KARTU LOGIN
     *************************************************************************/
    function renderAdminUsers(el) {
      setHeader('Manajemen Akun & Kartu Login', 'Kelola Siswa, Orang Tua, Wali Kelas, Guru Mapel & nomor WA orang tua');
      el.innerHTML = `
        <div class="glass rounded-2xl p-4 sm:p-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div class="text-sm font-bold text-slate-800">Daftar Pengguna (${state.users.length})</div>
            <div class="flex flex-wrap gap-2">
              <button onclick="openAddUserModal()" class="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition">
                <i class="fa-solid fa-user-plus mr-1.5"></i>Tambah Akun
              </button>
              <button onclick="printAllLoginCards()" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">
                <i class="fa-solid fa-print mr-1.5"></i>Cetak Semua Kartu
              </button>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b border-slate-200 text-slate-500 uppercase text-[10px]">
                  <th class="py-2.5 px-3">Nama</th>
                  <th class="py-2.5 px-3">Username</th>
                  <th class="py-2.5 px-3">Peran</th>
                  <th class="py-2.5 px-3">Kelas</th>
                  <th class="py-2.5 px-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${state.users.map(u => `
                  <tr>
                    <td class="py-2.5 px-3 font-semibold">${escapeHtml(u.name)}</td>
                    <td class="py-2.5 px-3 font-mono">${escapeHtml(u.username)}</td>
                    <td class="py-2.5 px-3">${escapeHtml(ROLE_LABELS[u.role] || u.role)}</td>
                    <td class="py-2.5 px-3">${escapeHtml(u.kelas || '-')}</td>
                    <td class="py-2.5 px-3 text-right space-x-1">
                      <button onclick="printSingleCard('${u.id}')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold">Kartu</button>
                      ${u.username !== 'Admin' ? `<button onclick="deleteUser('${u.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 text-[11px] font-semibold">Hapus</button>` : ''}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function renderWaliAbsensi(el) {
      setHeader('Rekap Kehadiran Siswa', 'Daftar absensi wajah siswa yang tersimpan otomatis');
      const list = state.attendance || [];
      el.innerHTML = `
        <div class="glass rounded-2xl p-5 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-extrabold text-slate-800">
              <i class="fa-solid fa-clipboard-user text-brand-600 mr-1.5"></i>Rekap Foto Kehadiran (${list.length})
            </h3>
          </div>
          ${list.length ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${list.map(a => `
                <div class="bg-white/90 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  ${a.photoDataUrl
                    ? `<img src="${a.photoDataUrl}" alt="Foto absensi ${escapeHtml(a.name)}" class="w-full h-48 object-cover cursor-pointer" onclick="window.open('${a.photoDataUrl}','_blank')" />`
                    : `<div class="w-full h-48 bg-slate-100 flex items-center justify-center text-slate-400 text-xs">Tidak ada foto</div>`}
                  <div class="p-3.5">
                    <div class="flex items-center justify-between mb-1">
                      <span class="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">${escapeHtml(a.status)}</span>
                      <span class="text-[11px] font-semibold text-slate-600">${escapeHtml(a.kelas || '-')}</span>
                    </div>
                    <div class="text-xs font-bold text-slate-800">${escapeHtml(a.name)}</div>
                    <div class="text-[11px] text-slate-500 mt-0.5"><i class="fa-regular fa-clock mr-1"></i>${escapeHtml(a.date)} • ${escapeHtml(a.time)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="text-xs text-slate-400 py-6 text-center">Belum ada data absensi hari ini.</div>`}
        </div>
      `;
    }

    function openAddUserModal() {
      const students = state.users.filter(u => u.role === 'siswa');
      const body = `
        <form id="add-user-form" class="space-y-3 text-xs">
          <div><label class="font-semibold">Nama Lengkap</label><input name="name" required class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
          <div class="grid grid-cols-2 gap-3">
            <div><label class="font-semibold">Username</label><input name="username" required class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
            <div><label class="font-semibold">Password</label><input name="password" value="12345" required class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div><label class="font-semibold">Peran</label>
              <select name="role" class="w-full mt-1 px-3 py-2 rounded-xl border bg-white">
                <option value="siswa">Siswa</option>
                <option value="ortu">Orang Tua</option>
                <option value="wali">Wali Kelas</option>
                <option value="guru">Guru Mapel</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div><label class="font-semibold">Kelas</label><input name="kelas" value="X IPA 1" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
          </div>
          <div><label class="font-semibold">No. WA Orang Tua (628...)</label><input name="parentPhone" placeholder="6281234567890" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
          <div><label class="font-semibold">Anak (khusus akun Orang Tua)</label>
            <select name="childId" class="w-full mt-1 px-3 py-2 rounded-xl border bg-white">
              <option value="">-- Pilih Siswa --</option>
              ${students.map(s => `<option value="${s.id}">${escapeHtml(s.name)} (${escapeHtml(s.kelas)})</option>`).join('')}
            </select>
          </div>
        </form>
      `;
      const footer = `
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-200 text-xs font-semibold">Batal</button>
        <button onclick="saveNewUser()" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold">Simpan Akun</button>
      `;
      openModal('Tambah Akun Baru', body, footer);
    }

    function saveNewUser() {
      const form = document.getElementById('add-user-form');
      const fd = new FormData(form);
      const username = (fd.get('username') || '').toString().trim();
      if (!username || !fd.get('name')) {
        showToast('Nama dan username wajib diisi.', 'error');
        return;
      }
      if (state.users.some(u => u.username === username)) {
        showToast('Username sudah digunakan!', 'error');
        return;
      }
      state.users.push({
        id: genId('u'),
        username,
        password: (fd.get('password') || '12345').toString(),
        role: fd.get('role').toString(),
        name: fd.get('name').toString().trim(),
        kelas: (fd.get('kelas') || '-').toString(),
        parentPhone: (fd.get('parentPhone') || '-').toString(),
        childId: (fd.get('childId') || '').toString(),
        nisn: '-',
        sppStatus: 'Belum Lunas',
        sppMonth: 'Desember 2026',
        active: true
      });
      saveState();
      closeModal();
      renderTab();
      showToast('Akun baru berhasil ditambahkan.', 'success');
    }

    function deleteUser(id) {
      state.users = state.users.filter(u => u.id !== id);
      saveState();
      renderTab();
      showToast('Akun dihapus.', 'info');
    }

    function buildCardHtml(u) {
      return `
        <div style="border:2px solid #1e3a8a; border-radius:14px; padding:14px; width:290px; font-family:Inter,sans-serif; background:#fff; page-break-inside:avoid;">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #cbd5e1; padding-bottom:6px; margin-bottom:8px;">
            <strong style="font-size:12px; color:#1e3a8a;">${escapeHtml(state.settings.schoolName)}</strong>
            <span style="font-size:10px; background:#dbeafe; color:#1d4ed8; padding:2px 6px; border-radius:99px; font-weight:700;">${ROLE_LABELS[u.role] || u.role}</span>
          </div>
          <div style="font-size:12px; font-weight:700; color:#0f172a; margin-bottom:4px;">${escapeHtml(u.name)}</div>
          <div style="font-size:11px; color:#475569; margin-bottom:6px;">Kelas: ${escapeHtml(u.kelas || '-')}</div>
          <div style="background:#f8fafc; border:1px dashed #94a3b8; padding:8px; border-radius:8px; font-size:11px;">
            <div>Username: <strong>${escapeHtml(u.username)}</strong></div>
            <div>Password: <strong>${escapeHtml(u.password)}</strong></div>
          </div>
        </div>
      `;
    }

    function printSingleCard(id) {
      const u = state.users.find(x => x.id === id);
      if (!u) return;
      const area = document.getElementById('print-area');
      area.innerHTML = `<div style="display:flex; gap:12px; flex-wrap:wrap;">${buildCardHtml(u)}</div>`;
      area.classList.remove('hidden');
      window.print();
      area.classList.add('hidden');
    }

    function printAllLoginCards() {
      const area = document.getElementById('print-area');
      area.innerHTML = `<div style="display:flex; gap:12px; flex-wrap:wrap;">${state.users.map(buildCardHtml).join('')}</div>`;
      area.classList.remove('hidden');
      window.print();
      area.classList.add('hidden');
    }

    /*************************************************************************
     * 10. ADMIN: PERSETUJUAN STATUS SPP + IMPORT CSV/EXCEL
     *************************************************************************/
    function renderAdminSPP(el) {
      setHeader('Persetujuan Status SPP', 'Input manual atau import CSV/Excel untuk memperbarui status SPP siswa');
      const students = state.users.filter(u => u.role === 'siswa');
      el.innerHTML = `
        <div class="glass rounded-2xl p-4 sm:p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="text-sm font-bold text-slate-800">Daftar Status SPP Siswa</div>
            <label class="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
              <i class="fa-solid fa-file-csv"></i> Import CSV SPP
              <input type="file" accept=".csv,.txt" class="hidden" onchange="importSPPCSV(event)" />
            </label>
          </div>
          <p class="text-[11px] text-slate-500">Format CSV: <code>username,status,bulan</code> (contoh: <code>siswa1,Lunas,Desember 2026</code>)</p>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b border-slate-200 text-slate-500 uppercase text-[10px]">
                  <th class="py-2.5 px-3">Siswa</th>
                  <th class="py-2.5 px-3">Kelas</th>
                  <th class="py-2.5 px-3">Bulan</th>
                  <th class="py-2.5 px-3">Status</th>
                  <th class="py-2.5 px-3 text-right">Ubah Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${students.map(s => `
                  <tr>
                    <td class="py-2.5 px-3 font-semibold">${escapeHtml(s.name)}</td>
                    <td class="py-2.5 px-3">${escapeHtml(s.kelas)}</td>
                    <td class="py-2.5 px-3">${escapeHtml(s.sppMonth || 'Desember 2026')}</td>
                    <td class="py-2.5 px-3">
                      <span class="px-2.5 py-0.5 rounded-full font-bold ${s.sppStatus === 'Lunas' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">
                        ${escapeHtml(s.sppStatus || 'Belum Lunas')}
                      </span>
                    </td>
                    <td class="py-2.5 px-3 text-right">
                      <button onclick="toggleSPP('${s.id}')" class="px-3 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-semibold hover:bg-slate-700">
                        ${s.sppStatus === 'Lunas' ? 'Set Belum Lunas' : 'Setujui Lunas'}
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function toggleSPP(userId) {
      const u = state.users.find(x => x.id === userId);
      if (!u) return;
      u.sppStatus = u.sppStatus === 'Lunas' ? 'Belum Lunas' : 'Lunas';
      saveState();
      renderTab();
      showToast(`Status SPP ${u.name} diperbarui menjadi ${u.sppStatus}.`, 'success');
    }

    function importSPPCSV(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const lines = ev.target.result.split(/\r?\n/).filter(Boolean);
        let updated = 0;
        lines.forEach(line => {
          const [uname, status, month] = line.split(',').map(s => (s || '').trim());
          const u = state.users.find(x => x.username === uname && x.role === 'siswa');
          if (u) {
            if (status) u.sppStatus = status;
            if (month) u.sppMonth = month;
            updated++;
          }
        });
        saveState();
        renderTab();
        showToast(`${updated} data SPP berhasil diimpor.`, 'success');
      };
      reader.readAsText(file);
    }

    /*************************************************************************
     * 11. BERITA & PENGUMUMAN
     *************************************************************************/
    function renderNewsManager(el, canEdit) {
      setHeader('Berita & Pengumuman Akademik', 'Informasi resmi sekolah untuk seluruh pengguna');
      el.innerHTML = `
        <div class="space-y-4">
          ${canEdit ? `
            <div class="glass rounded-2xl p-4 sm:p-5">
              <h3 class="text-sm font-bold text-slate-800 mb-3">Publikasikan Berita / Pengumuman Baru</h3>
              <form onsubmit="addNews(event)" class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input id="news-title" required placeholder="Judul pengumuman" class="sm:col-span-2 px-3 py-2 rounded-xl border bg-white text-xs" />
                <select id="news-cat" class="px-3 py-2 rounded-xl border bg-white text-xs">
                  <option value="Akademik">Akademik</option>
                  <option value="Administrasi">Administrasi</option>
                  <option value="Kegiatan">Kegiatan</option>
                </select>
                <textarea id="news-content" required rows="2" placeholder="Isi pengumuman..." class="sm:col-span-3 px-3 py-2 rounded-xl border bg-white text-xs"></textarea>
                <div class="sm:col-span-3 flex justify-end">
                  <button type="submit" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold hover:bg-brand-700">
                    <i class="fa-solid fa-paper-plane mr-1.5"></i>Terbitkan
                  </button>
                </div>
              </form>
            </div>
          ` : ''}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${state.news.map(n => `
              <div class="glass rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[10px] font-bold">${escapeHtml(n.category)}</span>
                    <span class="text-[11px] text-slate-400">${escapeHtml(n.date)}</span>
                  </div>
                  <h4 class="text-sm font-extrabold text-slate-900 mb-1">${escapeHtml(n.title)}</h4>
                  <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(n.content)}</p>
                </div>
                <div class="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Oleh: ${escapeHtml(n.author)}</span>
                  ${canEdit ? `<button onclick="deleteNews('${n.id}')" class="text-rose-600 hover:underline font-semibold">Hapus</button>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function addNews(e) {
      e.preventDefault();
      state.news.unshift({
        id: genId('n'),
        title: document.getElementById('news-title').value.trim(),
        category: document.getElementById('news-cat').value,
        content: document.getElementById('news-content').value.trim(),
        date: new Date().toISOString().split('T')[0],
        author: currentUser.name
      });
      saveState();
      renderTab();
      showToast('Pengumuman berhasil diterbitkan.', 'success');
    }

    function deleteNews(id) {
      state.news = state.news.filter(n => n.id !== id);
      saveState();
      renderTab();
    }

    /*************************************************************************
     * 12. CBT CENTER MANDIRI (ADMIN & GURU) - 4 SUB-TAB TERSTRUKTUR
     *************************************************************************/
    function setCBTCenterSubTab(sub) {
      cbtCenterSubTab = sub;
      renderTab();
    }

    function renderCBTCenter(el) {
      setHeader('CBT Center Terpadu', 'Kelola Persetujuan Mata Pelajaran, Pengaturan Ujian, Bank Soal & Monitoring Real-Time');
      const isAdmin = currentUser.role === 'admin';
      const tabs = [
        { id: 'assign', label: 'Assign & Persetujuan', icon: 'fa-clipboard-check' },
        { id: 'settings', label: 'Pengaturan Ujian', icon: 'fa-sliders' },
        { id: 'bank', label: 'Bank Soal', icon: 'fa-database' },
        { id: 'monitoring', label: 'Monitoring & Pelanggaran', icon: 'fa-shield-halved' }
      ];

      el.innerHTML = `
        <div class="glass rounded-2xl p-2 mb-5 flex flex-wrap gap-1.5">
          ${tabs.map(t => `
            <button onclick="setCBTCenterSubTab('${t.id}')" class="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
              cbtCenterSubTab === t.id ? 'bg-brand-600 text-white shadow-md' : 'text-slate-600 hover:bg-white'
            }">
              <i class="fa-solid ${t.icon}"></i><span>${t.label}</span>
            </button>
          `).join('')}
        </div>
        <div id="cbt-center-body"></div>
      `;

      const body = document.getElementById('cbt-center-body');
      if (cbtCenterSubTab === 'assign') renderCBTAssign(body, isAdmin);
      else if (cbtCenterSubTab === 'settings') renderCBTSettings(body, isAdmin);
      else if (cbtCenterSubTab === 'bank') renderCBTBank(body);
      else renderCBTMonitoring(body);
    }

    function renderCBTAssign(body, isAdmin) {
      const exams = state.exams || [];
      body.innerHTML = `
        <div class="space-y-4">
          <div class="glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 class="text-sm font-extrabold text-slate-800">Daftar Mata Pelajaran Ujian (${exams.length})</h3>
              <p class="text-[11px] text-slate-500">${isAdmin ? 'Setujui, tolak, atau atur ujian yang diajukan oleh Guru.' : 'Ajukan mata pelajaran baru untuk disetujui oleh Administrator.'}</p>
            </div>
            <button onclick="openAssignExamModal()" class="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md">
              <i class="fa-solid fa-plus mr-1.5"></i>${isAdmin ? 'Tambah / Assign Ujian' : 'Ajukan Ujian Baru'}
            </button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${exams.map(ex => {
              const badgeCls = ex.status === 'Aktif / Disetujui' ? 'bg-emerald-100 text-emerald-700'
                : ex.status === 'Menunggu Persetujuan' ? 'bg-amber-100 text-amber-700'
                : ex.status === 'Ditolak' ? 'bg-rose-100 text-rose-700' : 'bg-slate-200 text-slate-700';
              const qCount = state.questions.filter(q => (q.subject || '').toLowerCase() === ex.subject.toLowerCase()).length;
              return `
                <div class="glass rounded-2xl p-4 flex flex-col justify-between gap-3">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${badgeCls}">${escapeHtml(ex.status)}</span>
                      <span class="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-lg">${escapeHtml(ex.token)}</span>
                    </div>
                    <h4 class="text-base font-extrabold text-slate-900">${escapeHtml(ex.subject)}</h4>
                    <div class="text-xs text-slate-500 mt-0.5">${escapeHtml(ex.teacher)} • Kelas ${escapeHtml(ex.kelas)}</div>
                    <div class="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                      <div class="bg-white/80 rounded-lg p-2 border border-slate-100"><i class="fa-regular fa-clock text-brand-600 mr-1"></i>${ex.duration} menit</div>
                      <div class="bg-white/80 rounded-lg p-2 border border-slate-100"><i class="fa-solid fa-list-check text-indigo-600 mr-1"></i>${qCount} soal</div>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                    ${isAdmin && ex.status !== 'Aktif / Disetujui' ? `<button onclick="setExamStatus('${ex.id}','Aktif / Disetujui')" class="flex-1 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">Setujui & Aktifkan</button>` : ''}
                    ${isAdmin && ex.status === 'Menunggu Persetujuan' ? `<button onclick="setExamStatus('${ex.id}','Ditolak')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-[11px] font-bold">Tolak</button>` : ''}
                    ${isAdmin ? `<button onclick="deleteExam('${ex.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 text-[11px]" title="Hapus"><i class="fa-solid fa-trash"></i></button>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    function openAssignExamModal() {
      const isAdmin = currentUser.role === 'admin';
      const body = `
        <form id="assign-exam-form" class="space-y-3 text-xs">
          <div><label class="font-semibold">Mata Pelajaran</label><input name="subject" required placeholder="Contoh: Fisika" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
          <div class="grid grid-cols-2 gap-3">
            <div><label class="font-semibold">Kelas</label><input name="kelas" value="X IPA 1" required class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
            <div><label class="font-semibold">Durasi (menit)</label><input name="duration" type="number" min="5" value="45" required class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div><label class="font-semibold">Token Ujian</label><input name="token" value="EX${Math.floor(1000 + Math.random()*9000)}" required class="w-full mt-1 px-3 py-2 rounded-xl border font-mono uppercase" /></div>
            <div><label class="font-semibold">Jadwal</label><input name="schedule" value="Hari Ini" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
          </div>
        </form>
      `;
      const footer = `
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-200 text-xs font-semibold">Batal</button>
        <button onclick="saveAssignExam(${isAdmin})" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold">${isAdmin ? 'Simpan & Aktifkan' : 'Kirim Pengajuan'}</button>
      `;
      openModal(isAdmin ? 'Tambah / Assign Mata Pelajaran Ujian' : 'Ajukan Ujian Baru', body, footer);
    }

    function saveAssignExam(isAdmin) {
      const fd = new FormData(document.getElementById('assign-exam-form'));
      const subject = (fd.get('subject') || '').toString().trim();
      if (!subject) return;
      state.exams.unshift({
        id: genId('ex'),
        subject,
        teacher: currentUser.name,
        kelas: (fd.get('kelas') || 'X IPA 1').toString(),
        duration: Number(fd.get('duration') || 45),
        token: (fd.get('token') || 'UJIAN').toString().toUpperCase(),
        status: isAdmin ? 'Aktif / Disetujui' : 'Menunggu Persetujuan',
        showScore: state.settings.showScoreToStudent !== false,
        shuffle: !!state.settings.shuffleQuestions,
        schedule: (fd.get('schedule') || 'Hari Ini').toString()
      });
      addActivityLog(`${currentUser.name} ${isAdmin ? 'mengaktifkan' : 'mengajukan'} ujian ${subject}.`, 'fa-laptop-code', 'text-indigo-600 bg-indigo-100');
      saveState();
      closeModal();
      renderTab();
      showToast(isAdmin ? 'Ujian berhasil diaktifkan.' : 'Pengajuan ujian dikirim ke Admin.', 'success');
    }

    function setExamStatus(id, status) {
      const ex = state.exams.find(e => e.id === id);
      if (!ex) return;
      ex.status = status;
      addActivityLog(`Ujian ${ex.subject} diubah menjadi "${status}".`, 'fa-check-double', status === 'Aktif / Disetujui' ? 'text-emerald-600 bg-emerald-100' : 'text-rose-600 bg-rose-100');
      saveState();
      renderTab();
      showToast(`Status ujian ${ex.subject}: ${status}`, 'success');
    }

    function deleteExam(id) {
      state.exams = state.exams.filter(e => e.id !== id);
      saveState();
      renderTab();
    }

    function renderCBTSettings(body, isAdmin) {
      const w = state.settings.weights || { pg: 20, bs: 10, singkat: 15, menjodohkan: 25, essay: 30 };
      const totalW = Number(w.pg) + Number(w.bs) + Number(w.singkat) + Number(w.menjodohkan) + Number(w.essay);
      body.innerHTML = `
        <div class="glass rounded-2xl p-5 max-w-4xl space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label class="text-xs font-bold text-slate-700 block mb-1">Token Ujian Global</label>
              <div class="flex gap-2">
                <input id="cbt-token-input" value="${escapeHtml(state.settings.examToken)}" class="flex-1 px-3 py-2 rounded-xl border bg-white text-sm font-mono font-bold uppercase" />
                <button onclick="rotateExamToken()" class="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold" title="Rotasi Token Otomatis"><i class="fa-solid fa-shuffle"></i></button>
              </div>
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700 block mb-1">PIN Pengawas / Admin</label>
              <input id="cbt-pin-input" value="${escapeHtml(state.settings.adminPin)}" class="w-full px-3 py-2 rounded-xl border bg-white text-sm font-mono font-bold" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700 block mb-1">Durasi Default (menit)</label>
              <input id="cbt-default-dur" type="number" min="5" value="${state.settings.defaultDuration || 60}" class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700 block mb-1">Jadwal Buka Ujian</label>
              <input id="cbt-open-time" type="datetime-local" value="${escapeHtml(state.settings.openTime || '')}" class="w-full px-3 py-2 rounded-xl border bg-white text-xs" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700 block mb-1">Jadwal Tutup Ujian</label>
              <input id="cbt-close-time" type="datetime-local" value="${escapeHtml(state.settings.closeTime || '')}" class="w-full px-3 py-2 rounded-xl border bg-white text-xs" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700 block mb-1">Batas Maksimal Pelanggaran (1–5x)</label>
              <input id="cbt-max-viol" type="number" min="1" max="5" value="${state.settings.maxViolations || 3}" class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-3 border-t border-slate-200 text-xs font-semibold">
            <label class="flex items-center gap-2 cursor-pointer p-2 rounded-xl bg-white/70 border border-slate-100">
              <input id="cbt-shuffle" type="checkbox" ${state.settings.shuffleQuestions ? 'checked' : ''} class="w-4 h-4 rounded" /> Acak Urutan Soal
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-2 rounded-xl bg-white/70 border border-slate-100">
              <input id="cbt-shuffle-opt" type="checkbox" ${state.settings.shuffleOptions ? 'checked' : ''} class="w-4 h-4 rounded" /> Acak Opsi Jawaban (A-E)
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-2 rounded-xl bg-white/70 border border-slate-100">
              <input id="cbt-show-score" type="checkbox" ${state.settings.showScoreToStudent !== false ? 'checked' : ''} class="w-4 h-4 rounded" /> Tampilkan Nilai ke Siswa
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-2 rounded-xl bg-white/70 border border-slate-100">
              <input id="cbt-auto-submit" type="checkbox" ${state.settings.autoSubmitOnMaxViolation !== false ? 'checked' : ''} class="w-4 h-4 rounded" /> Auto-Submit Saat Pelanggaran Habis
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-2 rounded-xl bg-white/70 border border-slate-100">
              <input id="cbt-req-token-re" type="checkbox" ${state.settings.requireTokenReentry !== false ? 'checked' : ''} class="w-4 h-4 rounded" /> Wajib Token Masuk Kembali
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-2 rounded-xl bg-white/70 border border-slate-100">
              <input id="cbt-req-spp" type="checkbox" ${state.settings.requireSppPaid ? 'checked' : ''} class="w-4 h-4 rounded" /> Wajib SPP Lunas untuk Ujian
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-2 rounded-xl bg-white/70 border border-slate-100">
              <input id="cbt-fullscreen" type="checkbox" ${state.settings.enableFullscreen !== false ? 'checked' : ''} class="w-4 h-4 rounded" /> Mode Fullscreen Otomatis
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-2 rounded-xl bg-white/70 border border-slate-100">
              <input id="cbt-block-cp" type="checkbox" ${state.settings.blockCopyPaste !== false ? 'checked' : ''} class="w-4 h-4 rounded" /> Blokir Klik Kanan / Copy-Paste
            </label>
          </div>

          <div class="pt-3 border-t border-slate-200">
            <div class="flex items-center justify-between mb-3">
              <h4 class="text-xs font-extrabold text-slate-700 uppercase">Bobot Nilai 5 Tipe Soal (%)</h4>
              <span id="total-weight-badge" class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${totalW === 100 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">Total: ${totalW}%</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
              <div><label class="font-semibold">PG (A-E)</label><input id="w-pg" oninput="updateWeightTotal()" type="number" value="${w.pg}" class="w-full mt-1 px-2.5 py-1.5 rounded-lg border bg-white" /></div>
              <div><label class="font-semibold">Benar/Salah</label><input id="w-bs" oninput="updateWeightTotal()" type="number" value="${w.bs}" class="w-full mt-1 px-2.5 py-1.5 rounded-lg border bg-white" /></div>
              <div><label class="font-semibold">Singkat</label><input id="w-singkat" oninput="updateWeightTotal()" type="number" value="${w.singkat}" class="w-full mt-1 px-2.5 py-1.5 rounded-lg border bg-white" /></div>
              <div><label class="font-semibold">Jodohkan</label><input id="w-jodoh" oninput="updateWeightTotal()" type="number" value="${w.menjodohkan}" class="w-full mt-1 px-2.5 py-1.5 rounded-lg border bg-white" /></div>
              <div><label class="font-semibold">Uraian</label><input id="w-essay" oninput="updateWeightTotal()" type="number" value="${w.essay}" class="w-full mt-1 px-2.5 py-1.5 rounded-lg border bg-white" /></div>
            </div>
          </div>

          <div class="flex justify-end">
            <button onclick="saveAllCBTSettings()" class="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md">
              <i class="fa-solid fa-floppy-disk mr-1.5"></i>Simpan Semua Pengaturan CBT
            </button>
          </div>
        </div>
      `;
    }

    function updateWeightTotal() {
      const total = ['w-pg','w-bs','w-singkat','w-jodoh','w-essay'].reduce((sum, id) => sum + Number(document.getElementById(id)?.value || 0), 0);
      const badge = document.getElementById('total-weight-badge');
      if (badge) {
        badge.textContent = `Total: ${total}%`;
        badge.className = `text-[11px] font-bold px-2.5 py-0.5 rounded-full ${total === 100 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`;
      }
    }

    function rotateExamToken() {
      const token = 'CBT' + Math.floor(1000 + Math.random() * 9000);
      document.getElementById('cbt-token-input').value = token;
      state.settings.examToken = token;
      saveState();
      showToast(`Token dirotasi menjadi ${token}`, 'success');
    }

    function saveAllCBTSettings() {
      state.settings.examToken = document.getElementById('cbt-token-input').value.trim().toUpperCase() || 'UJIAN2026';
      state.settings.adminPin = document.getElementById('cbt-pin-input').value.trim() || '123456';
      state.settings.defaultDuration = Math.max(5, Number(document.getElementById('cbt-default-dur').value || 60));
      state.settings.openTime = document.getElementById('cbt-open-time').value;
      state.settings.closeTime = document.getElementById('cbt-close-time').value;
      state.settings.maxViolations = Math.min(5, Math.max(1, Number(document.getElementById('cbt-max-viol').value || 3)));
      state.settings.shuffleQuestions = document.getElementById('cbt-shuffle').checked;
      state.settings.shuffleOptions = document.getElementById('cbt-shuffle-opt').checked;
      state.settings.showScoreToStudent = document.getElementById('cbt-show-score').checked;
      state.settings.autoSubmitOnMaxViolation = document.getElementById('cbt-auto-submit').checked;
      state.settings.requireTokenReentry = document.getElementById('cbt-req-token-re').checked;
      state.settings.requireSppPaid = document.getElementById('cbt-req-spp').checked;
      state.settings.enableFullscreen = document.getElementById('cbt-fullscreen').checked;
      state.settings.blockCopyPaste = document.getElementById('cbt-block-cp').checked;
      state.settings.weights = {
        pg: Number(document.getElementById('w-pg').value || 20),
        bs: Number(document.getElementById('w-bs').value || 10),
        singkat: Number(document.getElementById('w-singkat').value || 15),
        menjodohkan: Number(document.getElementById('w-jodoh').value || 25),
        essay: Number(document.getElementById('w-essay').value || 30)
      };
      addActivityLog('Pengaturan lanjutan CBT Center diperbarui.', 'fa-sliders', 'text-brand-600 bg-brand-100');
      saveState();
      showToast('Seluruh pengaturan CBT berhasil disimpan & disinkronkan.', 'success');
    }

    function renderCBTBank(body) {
      body.innerHTML = `
        <div class="glass rounded-2xl p-4 sm:p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 class="text-sm font-extrabold text-slate-800">Bank Soal (${state.questions.length} Soal)</h3>
              <p class="text-[11px] text-slate-500">5 Tipe: PG (A-E), Menjodohkan, Singkat, Benar/Salah, Essay + Gambar JPG/PNG</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="openAddQuestionModal()" class="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"><i class="fa-solid fa-plus mr-1.5"></i>Tambah Soal</button>
              <label class="cursor-pointer px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                <i class="fa-solid fa-file-import mr-1"></i>Impor CSV/TXT
                <input type="file" accept=".csv,.txt" class="hidden" onchange="importQuestionsCSV(event)" />
              </label>
            </div>
          </div>
          <div class="space-y-2.5">
            ${state.questions.map((q, idx) => `
              <div class="p-3.5 rounded-xl bg-white/80 border border-slate-200 flex items-start justify-between gap-3">
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 uppercase">${escapeHtml(q.type)}</span>
                    <span class="text-[10px] text-slate-500 font-semibold">${escapeHtml(q.subject || 'Umum')}</span>
                  </div>
                  <div class="text-xs font-bold text-slate-800">${idx + 1}. ${escapeHtml(q.prompt)}</div>
                  ${q.image ? `<img src="${q.image}" class="mt-2 max-h-24 rounded-lg border" alt="Lampiran soal" />` : ''}
                  <div class="text-[11px] text-emerald-700 mt-1">Kunci: <strong>${escapeHtml(q.answer)}</strong></div>
                </div>
                <button onclick="deleteQuestion('${q.id}')" class="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"><i class="fa-solid fa-trash text-xs"></i></button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function renderCBTMonitoring(body) {
      const results = state.cbtResults || [];
      const violations = state.violations || [];
      body.innerHTML = `
        <div class="space-y-4">
          <div class="glass rounded-2xl p-4 sm:p-5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <h3 class="text-sm font-extrabold text-slate-800">Peserta & Hasil Ujian CBT (${results.length})</h3>
              <button onclick="exportCBTResultsCSV()" class="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"><i class="fa-solid fa-file-excel mr-1.5"></i>Ekspor Nilai CSV/Excel</button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="border-b text-[10px] uppercase text-slate-500">
                    <th class="py-2 px-3">Siswa</th>
                    <th class="py-2 px-3">Kelas</th>
                    <th class="py-2 px-3">Mata Pelajaran</th>
                    <th class="py-2 px-3">Skor</th>
                    <th class="py-2 px-3">Pelanggaran</th>
                    <th class="py-2 px-3">Waktu Submit</th>
                    <th class="py-2 px-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${results.length ? results.map(r => `
                    <tr>
                      <td class="py-2 px-3 font-semibold">${escapeHtml(r.name)}</td>
                      <td class="py-2 px-3">${escapeHtml(r.kelas)}</td>
                      <td class="py-2 px-3">${escapeHtml(r.subject || 'Umum')}</td>
                      <td class="py-2 px-3 font-bold text-brand-700">${r.scoreAuto}</td>
                      <td class="py-2 px-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${r.violations > 0 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}">${r.violations}x</span></td>
                      <td class="py-2 px-3 text-slate-500">${escapeHtml(r.submittedAt)}</td>
                      <td class="py-2 px-3 text-right"><button onclick="resetStudentResult('${r.id}')" class="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-[11px] font-semibold">Reset Login</button></td>
                    </tr>
                  `).join('') : `<tr><td colspan="7" class="py-4 text-center text-slate-400">Belum ada peserta menyelesaikan ujian.</td></tr>`}
                </tbody>
              </table>
            </div>
          </div>

          <div class="glass rounded-2xl p-4 sm:p-5">
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-sm font-extrabold text-slate-800">Log Detail Pelanggaran Anti-Cheat (${violations.length})</h3>
              <button onclick="state.violations=[];saveState();renderTab();" class="px-3 py-1.5 rounded-lg bg-slate-200 text-[11px] font-semibold">Bersihkan Log</button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead><tr class="border-b text-[10px] uppercase text-slate-500"><th class="py-2 px-3">Siswa</th><th class="py-2 px-3">Kelas</th><th class="py-2 px-3">Alasan</th><th class="py-2 px-3">Waktu</th></tr></thead>
                <tbody class="divide-y divide-slate-100">
                  ${violations.length ? violations.map(v => `
                    <tr>
                      <td class="py-2 px-3 font-semibold">${escapeHtml(v.name)}</td>
                      <td class="py-2 px-3">${escapeHtml(v.kelas)}</td>
                      <td class="py-2 px-3 text-rose-600 font-semibold">${escapeHtml(v.reason)}</td>
                      <td class="py-2 px-3 text-slate-500">${escapeHtml(v.timestamp)}</td>
                    </tr>
                  `).join('') : `<tr><td colspan="4" class="py-4 text-center text-slate-400">Belum ada pelanggaran tercatat.</td></tr>`}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    function resetStudentResult(id) {
      state.cbtResults = state.cbtResults.filter(r => r.id !== id);
      saveState();
      renderTab();
      showToast('Status ujian siswa direset, siswa dapat login ulang.', 'info');
    }

    function saveExamToken() {
      state.settings.examToken = document.getElementById('cbt-token-input').value.trim().toUpperCase() || 'UJIAN2026';
      saveState();
      showToast(`Token ujian diperbarui: ${state.settings.examToken}`, 'success');
    }

    function saveAdminPin() {
      state.settings.adminPin = document.getElementById('cbt-pin-input').value.trim() || '123456';
      saveState();
      showToast('PIN Pengawas/Admin berhasil disimpan.', 'success');
    }

    function openAddQuestionModal() {
      const body = `
        <form id="add-q-form" class="space-y-3 text-xs">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="font-semibold">Tipe Soal</label>
              <select name="type" class="w-full mt-1 px-3 py-2 rounded-xl border bg-white">
                <option value="pg">Pilihan Ganda (A-E)</option>
                <option value="bs">Benar / Salah</option>
                <option value="singkat">Jawaban Singkat</option>
                <option value="menjodohkan">Menjodohkan</option>
                <option value="essay">Uraian (Essay)</option>
              </select>
            </div>
            <div><label class="font-semibold">Mata Pelajaran</label><input name="subject" value="Umum" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
          </div>
          <div><label class="font-semibold">Pertanyaan</label><textarea name="prompt" required rows="2" class="w-full mt-1 px-3 py-2 rounded-xl border"></textarea></div>
          <div><label class="font-semibold">Gambar JPG/PNG (Opsional)</label><input id="q-img-input" type="file" accept="image/png,image/jpeg" class="w-full mt-1" /></div>
          <div class="grid grid-cols-2 gap-2">
            <input name="optA" placeholder="Opsi A (khusus PG)" class="px-2.5 py-1.5 rounded-lg border" />
            <input name="optB" placeholder="Opsi B" class="px-2.5 py-1.5 rounded-lg border" />
            <input name="optC" placeholder="Opsi C" class="px-2.5 py-1.5 rounded-lg border" />
            <input name="optD" placeholder="Opsi D" class="px-2.5 py-1.5 rounded-lg border" />
            <input name="optE" placeholder="Opsi E" class="px-2.5 py-1.5 rounded-lg border col-span-2" />
          </div>
          <div><label class="font-semibold">Kunci Jawaban</label><input name="answer" required placeholder="Contoh: A / Benar / Jakarta / A-3, B-1" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
        </form>
      `;
      const footer = `
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-200 text-xs font-semibold">Batal</button>
        <button onclick="saveNewQuestion()" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold">Simpan Soal</button>
      `;
      openModal('Tambah Soal CBT', body, footer);
    }

    function saveNewQuestion() {
      const form = document.getElementById('add-q-form');
      const fd = new FormData(form);
      const fileInp = document.getElementById('q-img-input');

      const finalize = (imgData) => {
        state.questions.push({
          id: genId('q'),
          type: fd.get('type').toString(),
          subject: (fd.get('subject') || 'Umum').toString(),
          prompt: fd.get('prompt').toString().trim(),
          image: imgData || '',
          options: {
            A: (fd.get('optA') || '').toString(),
            B: (fd.get('optB') || '').toString(),
            C: (fd.get('optC') || '').toString(),
            D: (fd.get('optD') || '').toString(),
            E: (fd.get('optE') || '').toString()
          },
          answer: fd.get('answer').toString().trim()
        });
        saveState();
        closeModal();
        renderTab();
        showToast('Soal berhasil ditambahkan ke Bank Soal.', 'success');
      };

      if (fileInp.files && fileInp.files[0]) {
        const reader = new FileReader();
        reader.onload = ev => finalize(ev.target.result);
        reader.readAsDataURL(fileInp.files[0]);
      } else {
        finalize('');
      }
    }

    function deleteQuestion(id) {
      state.questions = state.questions.filter(q => q.id !== id);
      saveState();
      renderTab();
    }

    function importQuestionsCSV(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const lines = ev.target.result.split(/\r?\n/).filter(Boolean);
        let added = 0;
        lines.forEach(line => {
          // Format: tipe|mapel|pertanyaan|kunci|A|B|C|D|E
          const parts = line.split(/[|;]/).map(s => s.trim());
          if (parts.length >= 4) {
            state.questions.push({
              id: genId('q'),
              type: (parts[0] || 'pg').toLowerCase(),
              subject: parts[1] || 'Umum',
              prompt: parts[2],
              answer: parts[3],
              image: '',
              options: { A: parts[4] || '', B: parts[5] || '', C: parts[6] || '', D: parts[7] || '', E: parts[8] || '' }
            });
            added++;
          }
        });
        saveState();
        renderTab();
        showToast(`${added} soal berhasil diimpor.`, 'success');
      };
      reader.readAsText(file);
    }

    function exportCBTResultsCSV() {
      const rows = [['Nama', 'Kelas', 'Skor Otomatis', 'Benar', 'Total Auto', 'Pelanggaran', 'Waktu']];
      state.cbtResults.forEach(r => rows.push([r.name, r.kelas, r.scoreAuto, r.correctCount, r.totalAuto, r.violations, r.submittedAt]));
      const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `Nilai_CBT_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      showToast('File CSV nilai CBT diunduh.', 'success');
    }

    /*************************************************************************
     * 13. ADMIN: MONITORING PELANGGARAN & PENGATURAN GAS
     *************************************************************************/
    function renderAdminViolations(el) {
      setHeader('Monitoring Pelanggaran CBT', 'Log deteksi keluar tab atau layar selama ujian berlangsung');
      el.innerHTML = `
        <div class="glass rounded-2xl p-4 sm:p-5">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-sm font-bold text-slate-800">Total Catatan: ${state.violations.length}</h3>
            <button onclick="state.violations=[];saveState();renderTab();" class="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-[11px] font-semibold">Bersihkan Log</button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead><tr class="border-b text-[10px] uppercase text-slate-500"><th class="py-2 px-3">Siswa</th><th class="py-2 px-3">Kelas</th><th class="py-2 px-3">Alasan</th><th class="py-2 px-3">Waktu</th></tr></thead>
              <tbody class="divide-y divide-slate-100">
                ${state.violations.length ? state.violations.map(v => `
                  <tr>
                    <td class="py-2 px-3 font-semibold">${escapeHtml(v.name)}</td>
                    <td class="py-2 px-3">${escapeHtml(v.kelas)}</td>
                    <td class="py-2 px-3 text-rose-600 font-semibold">${escapeHtml(v.reason)}</td>
                    <td class="py-2 px-3 text-slate-500">${escapeHtml(v.timestamp)}</td>
                  </tr>
                `).join('') : `<tr><td colspan="4" class="py-4 text-center text-slate-400">Belum ada pelanggaran tercatat.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function renderAdminSettings(el) {
      setHeader('Pengaturan Sistem & Google Apps Script', 'Konfigurasi nama sekolah dan endpoint sinkronisasi Google Sheets');
      el.innerHTML = `
        <div class="glass rounded-2xl p-5 max-w-2xl space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nama Sekolah / Instansi</label>
            <input id="set-school" value="${escapeHtml(state.settings.schoolName)}" class="w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Tahun Ajaran</label>
            <input id="set-year" value="${escapeHtml(state.settings.academicYear)}" class="w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">URL Web App Google Apps Script (Sinkronisasi Sheets)</label>
            <input id="set-gas" value="${escapeHtml(state.settings.gasUrl)}" placeholder="https://script.google.com/macros/s/.../exec" class="w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs font-mono" />
            <p class="text-[11px] text-slate-500 mt-1">Status sinkron terakhir: <strong>${escapeHtml(state.settings.lastSync || 'Belum pernah')}</strong></p>
          </div>
          <div class="flex flex-wrap gap-2 pt-2">
            <button onclick="saveSystemSettings()" class="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold">Simpan Pengaturan</button>
            <button onclick="syncWithGoogleSheets('both')" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"><i class="fa-solid fa-rotate mr-1.5"></i>Sinkronkan Semua</button>
          </div>
          <div class="pt-4 mt-4 border-t border-slate-200 flex flex-wrap gap-2">
            <button onclick="exportBackupJSON()" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"><i class="fa-solid fa-download mr-1.5"></i>Export Backup JSON</button>
            <label class="cursor-pointer px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold">
              <i class="fa-solid fa-upload mr-1.5"></i>Import Backup JSON
              <input type="file" accept=".json" class="hidden" onchange="importBackupJSON(event)" />
            </label>
          </div>
        </div>
      `;
    }

    function exportBackupJSON() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `SIMAK_Backup_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      showToast('Backup JSON berhasil diunduh.', 'success');
    }

    function importBackupJSON(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (parsed && parsed.users && parsed.settings) {
            state = { ...getDefaultState(), ...parsed };
            saveState();
            setupAppShell();
            renderTab();
            showToast('Backup JSON berhasil dipulihkan & disinkronkan.', 'success');
          } else {
            showToast('Format file JSON tidak valid.', 'error');
          }
        } catch (_) {
          showToast('Gagal membaca file JSON.', 'error');
        }
      };
      reader.readAsText(file);
    }

    function saveSystemSettings() {
      state.settings.schoolName = document.getElementById('set-school').value.trim() || 'SMA Nusantara Digital';
      state.settings.academicYear = document.getElementById('set-year').value.trim() || '2026/2027';
      state.settings.gasUrl = document.getElementById('set-gas').value.trim();
      saveState();
      setupAppShell();
      showToast('Pengaturan sistem berhasil disimpan.', 'success');
    }

    /*************************************************************************
     * 14. SISWA: ABSENSI WAJAH BER-WATERMARK & NOTIFIKASI WHATSAPP
     *************************************************************************/
    function renderSiswaAbsensi(el) {
      setHeader('Absensi Wajah & Notifikasi WA', 'Foto wajah ber-watermark otomatis tersimpan ke Orang Tua & Wali Kelas');
      capturedPhotoDataUrl = '';
      el.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div class="glass rounded-2xl p-4 sm:p-5 space-y-3">
            <div class="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video flex items-center justify-center">
              <video id="att-video" autoplay playsinline class="w-full h-full object-cover"></video>
              <canvas id="att-canvas" class="hidden w-full h-full object-cover"></canvas>
              <div id="att-placeholder" class="text-slate-400 text-xs text-center p-4">
                <i class="fa-solid fa-camera text-3xl mb-2 block"></i>
                Klik "Aktifkan Kamera" lalu "Ambil Foto" (otomatis tersimpan)
              </div>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="startCamera()" class="flex-1 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"><i class="fa-solid fa-video mr-1.5"></i>Aktifkan Kamera</button>
              <button onclick="captureAttendancePhoto()" class="flex-1 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold"><i class="fa-solid fa-camera mr-1.5"></i>Ambil Foto</button>
            </div>
            <div class="flex flex-wrap gap-2 pt-1">
              <button onclick="sendWhatsAppNotif()" class="w-full py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-bold"><i class="fa-brands fa-whatsapp mr-1.5"></i>Kirim ke Orang Tua (WhatsApp)</button>
            </div>
          </div>
          <div class="glass rounded-2xl p-4 sm:p-5">
            <h3 class="text-sm font-bold text-slate-800 mb-3">Riwayat Kehadiran Saya</h3>
            <div class="space-y-2.5 max-h-96 overflow-y-auto">
              ${state.attendance.filter(a => a.userId === currentUser.id).map(a => `
                <div class="flex items-center gap-3 p-2.5 rounded-xl bg-white/80 border border-slate-100">
                  <img src="${a.photoDataUrl}" class="w-16 h-12 rounded-lg object-cover border" alt="Foto absen" />
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-emerald-700">${escapeHtml(a.status)}</div>
                    <div class="text-[11px] text-slate-500">${escapeHtml(a.date)} • ${escapeHtml(a.time)}</div>
                  </div>
                </div>
              `).join('') || `<div class="text-xs text-slate-400">Belum ada riwayat absensi.</div>`}
            </div>
          </div>
        </div>
      `;
    }

    async function startCamera() {
      try {
        stopCamera();
        const video = document.getElementById('att-video');
        const canvas = document.getElementById('att-canvas');
        const placeholder = document.getElementById('att-placeholder');
        cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
        video.srcObject = cameraStream;
        video.classList.remove('hidden');
        canvas.classList.add('hidden');
        placeholder.classList.add('hidden');
      } catch (e) {
        showToast('Tidak dapat mengakses kamera. Pastikan izin kamera diberikan.', 'error');
      }
    }

    function stopCamera() {
      if (cameraStream) {
        cameraStream.getTracks().forEach(t => t.stop());
        cameraStream = null;
      }
    }

    function captureAttendancePhoto() {
      const video = document.getElementById('att-video');
      const canvas = document.getElementById('att-canvas');
      if (!cameraStream || !video.videoWidth) {
        showToast('Aktifkan kamera terlebih dahulu!', 'warning');
        return;
      }
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Watermark Timestamp
      const stamp = `${currentUser.name} | ${new Date().toLocaleString('id-ID')}`;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(0, canvas.height - 42, canvas.width, 42);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px Inter, sans-serif';
      ctx.fillText(stamp, 14, canvas.height - 15);

      capturedPhotoDataUrl = canvas.toDataURL('image/jpeg', 0.75);
      canvas.classList.remove('hidden');
      video.classList.add('hidden');
      stopCamera();

      // Otomatis simpan ke state (langsung tampil di Dashboard Orang Tua & Wali Kelas)
      const now = new Date();
      state.attendance.unshift({
        id: genId('att'),
        userId: currentUser.id,
        name: currentUser.name,
        kelas: currentUser.kelas,
        date: now.toISOString().split('T')[0],
        time: now.toLocaleTimeString('id-ID'),
        status: 'Hadir',
        photoDataUrl: capturedPhotoDataUrl,
        parentPhone: currentUser.parentPhone || ''
      });
      addActivityLog(`${currentUser.name} (${currentUser.kelas}) melakukan absensi wajah.`, 'fa-camera', 'text-emerald-600 bg-emerald-100');
      saveState();
      showToast('Foto wajah otomatis tersimpan! Silakan klik Kirim ke Orang Tua.', 'success');
      renderTab();
    }

    function renderSiswaNilaiSPP(el) {
      setHeader('Nilai Akademik & Status SPP', 'Status SPP bersifat read-only dan dikelola oleh Admin');
      const grades = state.grades.filter(g => g.userId === currentUser.id);
      el.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div class="glass rounded-2xl p-5">
            <h3 class="text-sm font-bold text-slate-800 mb-3">Status SPP (Read-Only)</h3>
            <div class="p-4 rounded-xl ${currentUser.sppStatus === 'Lunas' ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}">
              <div class="text-xs text-slate-600">Bulan: <strong>${escapeHtml(currentUser.sppMonth || 'Desember 2026')}</strong></div>
              <div class="text-2xl font-extrabold mt-1 ${currentUser.sppStatus === 'Lunas' ? 'text-emerald-700' : 'text-rose-700'}">${escapeHtml(currentUser.sppStatus || 'Belum Lunas')}</div>
            </div>
          </div>
          <div class="lg:col-span-2 glass rounded-2xl p-5">
            <h3 class="text-sm font-bold text-slate-800 mb-3">Daftar Nilai</h3>
            <table class="w-full text-left border-collapse text-xs">
              <thead><tr class="border-b text-[10px] uppercase text-slate-500"><th class="py-2">Mapel</th><th class="py-2">Jenis</th><th class="py-2">Nilai</th><th class="py-2">Catatan</th></tr></thead>
              <tbody class="divide-y divide-slate-100">
                ${grades.length ? grades.map(g => `<tr><td class="py-2 font-semibold">${escapeHtml(g.subject)}</td><td class="py-2">${escapeHtml(g.type)}</td><td class="py-2 font-bold text-brand-700">${g.score}</td><td class="py-2 text-slate-500">${escapeHtml(g.note)}</td></tr>`).join('') : `<tr><td colspan="4" class="py-4 text-center text-slate-400">Belum ada nilai.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    /*************************************************************************
     * 16. SISWA: PILIHAN MATA PELAJARAN UJIAN & CBT ANTI-CHEAT
     *************************************************************************/
    function formatTimer(sec) {
      const m = Math.floor(sec / 60).toString().padStart(2, '0');
      const s = Math.max(0, sec % 60).toString().padStart(2, '0');
      return `${m}:${s}`;
    }

    function renderSiswaCBT(el) {
      setHeader('Ujian CBT Anti-Cheat', 'Pilih mata pelajaran yang aktif dan masukkan token ujian');
      if (!cbtSession.active) {
        const activeExams = (state.exams || []).filter(e => e.status === 'Aktif / Disetujui');
        el.innerHTML = `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${activeExams.length ? activeExams.map(ex => {
              const qCount = state.questions.filter(q => (q.subject || '').toLowerCase() === ex.subject.toLowerCase()).length || state.questions.length;
              const myRes = state.cbtResults.find(r => r.userId === currentUser.id && (r.subject === ex.subject || r.examId === ex.id));
              return `
                <div class="glass rounded-2xl p-5 flex flex-col justify-between gap-4 border border-white/80 hover:shadow-lg transition">
                  <div>
                    <div class="flex items-center justify-between mb-2">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${myRes ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}">
                        ${myRes ? 'Selesai' : 'Siap Ujian'}
                      </span>
                      <span class="text-[11px] text-slate-400 font-semibold">${escapeHtml(ex.kelas)}</span>
                    </div>
                    <h3 class="text-base font-extrabold text-slate-900">${escapeHtml(ex.subject)}</h3>
                    <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(ex.teacher)}</p>
                    <div class="grid grid-cols-2 gap-2 mt-3 text-[11px]">
                      <div class="p-2 rounded-xl bg-white/80 border border-slate-100"><i class="fa-regular fa-clock text-brand-600 mr-1"></i>${ex.duration} menit</div>
                      <div class="p-2 rounded-xl bg-white/80 border border-slate-100"><i class="fa-solid fa-list-ol text-indigo-600 mr-1"></i>${qCount} soal</div>
                    </div>
                  </div>
                  ${myRes ? `
                    <div class="p-3 rounded-xl bg-blue-50 border border-blue-100 text-center">
                      <div class="text-[11px] text-blue-700 font-semibold">Sudah Dikerjakan</div>
                      ${state.settings.showScoreToStudent !== false ? `<div class="text-lg font-extrabold text-blue-900">Nilai: ${myRes.scoreAuto}</div>` : `<div class="text-xs text-blue-600">Menunggu pengumuman nilai</div>`}
                    </div>
                  ` : `
                    <button onclick="openTokenModalForExam('${ex.id}')" class="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md">
                      <i class="fa-solid fa-play mr-1.5"></i>Mulai Ujian
                    </button>
                  `}
                </div>
              `;
            }).join('') : `<div class="glass rounded-2xl p-6 text-center text-xs text-slate-500 md:col-span-3">Belum ada mata pelajaran ujian yang aktif saat ini.</div>`}
          </div>
        `;
        return;
      }

      const qs = cbtSession.orderedQuestions.length ? cbtSession.orderedQuestions : state.questions;
      el.innerHTML = `
        <div class="space-y-4">
          <div class="glass rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 border border-amber-200 sticky top-16 z-10">
            <div>
              <div class="text-xs font-extrabold text-slate-900">${escapeHtml(cbtSession.subject)} • Mode Anti-Cheat Aktif</div>
              <div class="text-[11px] text-rose-600 font-bold">Pelanggaran: ${cbtSession.violations}/${state.settings.maxViolations || 3}</div>
            </div>
            <div class="flex items-center gap-2 bg-slate-900 text-white px-3.5 py-2 rounded-xl font-mono text-sm font-bold">
              <i class="fa-regular fa-clock text-amber-400"></i>
              <span id="cbt-timer-display">${formatTimer(cbtSession.remainingSec)}</span>
            </div>
          </div>
          ${qs.map((q, i) => renderQuestionInput(q, i)).join('')}
          <div class="flex justify-end">
            <button onclick="submitCBTExam()" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg">
              <i class="fa-solid fa-paper-plane mr-2"></i>Kumpulkan Jawaban
            </button>
          </div>
        </div>
      `;
    }

    function saveCBTAnswer(qId, value) {
      cbtSession.answers[qId] = value;
      try {
        localStorage.setItem('SIMAK_CBT_AUTOSAVE_' + (currentUser ? currentUser.id : 'anon'), JSON.stringify(cbtSession.answers));
      } catch (_) {}
    }

    function renderQuestionInput(q, i) {
      const savedVal = cbtSession.answers[q.id] || '';
      const imgHtml = q.image ? `<img src="${q.image}" class="my-2.5 max-h-56 rounded-xl border border-slate-200 object-contain" alt="Gambar soal" />` : '';
      let inputHtml = '';

      if (q.type === 'pg') {
        const opts = q.options || {};
        inputHtml = `<div class="space-y-2 mt-3">${['A','B','C','D','E'].filter(k => opts[k]).map(k => `
          <label class="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-brand-50 cursor-pointer text-xs">
            <input type="radio" name="ans-${q.id}" value="${k}" ${savedVal === k ? 'checked' : ''} onchange="saveCBTAnswer('${q.id}', this.value)" class="w-4 h-4 text-brand-600" />
            <span class="font-bold text-brand-700">${k}.</span>
            <span>${escapeHtml(opts[k])}</span>
          </label>
        `).join('')}</div>`;
      } else if (q.type === 'bs') {
        inputHtml = `<div class="flex gap-3 mt-3">${['Benar','Salah'].map(v => `
          <label class="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-brand-50 cursor-pointer text-xs font-bold">
            <input type="radio" name="ans-${q.id}" value="${v}" ${savedVal === v ? 'checked' : ''} onchange="saveCBTAnswer('${q.id}', this.value)" class="w-4 h-4 text-brand-600" />
            <span>${v}</span>
          </label>
        `).join('')}</div>`;
      } else if (q.type === 'menjodohkan') {
        const left = Array.isArray(q.pairsLeft) ? q.pairsLeft.join(', ') : '';
        const right = Array.isArray(q.pairsRight) ? q.pairsRight.join(', ') : '';
        inputHtml = `
          <div class="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] space-y-1">
            ${left ? `<div><strong>Kolom Kiri:</strong> ${escapeHtml(left)}</div>` : ''}
            ${right ? `<div><strong>Kolom Kanan:</strong> ${escapeHtml(right)}</div>` : ''}
          </div>
          <input type="text" value="${escapeHtml(savedVal)}" oninput="saveCBTAnswer('${q.id}', this.value)" placeholder="Contoh: A-3, B-1, C-2" class="w-full mt-2.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs" />
        `;
      } else if (q.type === 'essay') {
        inputHtml = `<textarea rows="3" oninput="saveCBTAnswer('${q.id}', this.value)" placeholder="Tulis jawaban uraian Anda di sini..." class="w-full mt-3 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs">${escapeHtml(savedVal)}</textarea>`;
      } else {
        inputHtml = `<input type="text" value="${escapeHtml(savedVal)}" oninput="saveCBTAnswer('${q.id}', this.value)" placeholder="Ketik jawaban singkat..." class="w-full mt-3 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs" />`;
      }

      return `
        <div class="glass rounded-2xl p-4 sm:p-5">
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 uppercase">${escapeHtml(q.type)}</span>
            <span class="text-[10px] text-slate-400 font-semibold">${escapeHtml(q.subject || 'Umum')}</span>
          </div>
          <div class="text-xs sm:text-sm font-bold text-slate-800">${i + 1}. ${escapeHtml(q.prompt)}</div>
          ${imgHtml}
          ${inputHtml}
        </div>
      `;
    }

    function openScheduleModal(id = '') {
      const existing = id ? state.schedules.find(s => s.id === id) : null;
      const body = `
        <form id="schedule-form" class="space-y-3 text-xs">
          <input type="hidden" name="id" value="${escapeHtml(existing?.id || '')}" />
          <div class="grid grid-cols-2 gap-3">
            <div><label class="font-semibold">Hari</label>
              <select name="day" class="w-full mt-1 px-3 py-2 rounded-xl border bg-white">
                ${['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'].map(d => `<option ${existing?.day === d ? 'selected' : ''}>${d}</option>`).join('')}
              </select>
            </div>
            <div><label class="font-semibold">Jam</label><input name="time" required value="${escapeHtml(existing?.time || '07:30 - 09:00')}" placeholder="07:30 - 09:00" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
            <div><label class="font-semibold">Kelas</label><input name="kelas" required value="${escapeHtml(existing?.kelas || 'X IPA 1')}" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
            <div><label class="font-semibold">Ruang</label><input name="room" value="${escapeHtml(existing?.room || 'R.101')}" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
          </div>
          <div><label class="font-semibold">Mata Pelajaran</label><input name="subject" required value="${escapeHtml(existing?.subject || '')}" placeholder="Contoh: Matematika" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
          <div><label class="font-semibold">Guru Pengampu</label><input name="teacher" required value="${escapeHtml(existing?.teacher || currentUser.name)}" class="w-full mt-1 px-3 py-2 rounded-xl border" /></div>
        </form>
      `;
      const footer = `
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-200 text-xs font-semibold">Batal</button>
        <button onclick="saveSchedule()" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold">Simpan Jadwal</button>
      `;
      openModal(existing ? 'Edit Jadwal Pelajaran' : 'Tambah Jadwal Pelajaran', body, footer);
    }

    function saveSchedule() {
      const fd = new FormData(document.getElementById('schedule-form'));
      const id = (fd.get('id') || '').toString();
      const item = {
        id: id || genId('sc'),
        day: fd.get('day').toString(),
        time: fd.get('time').toString().trim(),
        kelas: fd.get('kelas').toString().trim(),
        room: (fd.get('room') || '-').toString().trim(),
        subject: fd.get('subject').toString().trim(),
        teacher: fd.get('teacher').toString().trim()
      };
      if (!item.subject || !item.time) {
        showToast('Mata pelajaran dan jam wajib diisi.', 'error');
        return;
      }
      if (id) {
        const idx = state.schedules.findIndex(s => s.id === id);
        if (idx >= 0) state.schedules[idx] = item;
      } else {
        state.schedules.push(item);
      }
      addActivityLog(`${currentUser.name} ${id ? 'memperbarui' : 'menambahkan'} jadwal ${item.subject} (${item.kelas}).`, 'fa-calendar-check', 'text-emerald-600 bg-emerald-100');
      saveState();
      closeModal();
      renderTab();
      showToast('Jadwal pelajaran disimpan & tersinkronisasi.', 'success');
    }

    function deleteSchedule(id) {
      state.schedules = state.schedules.filter(s => s.id !== id);
      saveState();
      renderTab();
      showToast('Jadwal pelajaran dihapus.', 'info');
    }

    function renderGuruNilai(el) {
      setHeader('Input & Kelola Nilai Siswa', 'Tambahkan nilai tugas, ulangan, atau ujian siswa');
      const students = state.users.filter(u => u.role === 'siswa');
      el.innerHTML = `<div class="space-y-4"><div class="glass rounded-2xl p-5"><form onsubmit="addGrade(event)" class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs"><select id="gr-student" class="px-3 py-2 rounded-xl border bg-white">${students.map(s => `<option value="${s.id}">${escapeHtml(s.name)} (${escapeHtml(s.kelas)})</option>`).join('')}</select><input id="gr-sub" required placeholder="Mata Pelajaran" class="px-3 py-2 rounded-xl border bg-white"/><input id="gr-type" value="Tugas Harian" class="px-3 py-2 rounded-xl border bg-white"/><input id="gr-score" type="number" min="0" max="100" required placeholder="Nilai (0-100)" class="px-3 py-2 rounded-xl border bg-white"/><input id="gr-note" placeholder="Catatan" class="sm:col-span-3 px-3 py-2 rounded-xl border bg-white"/><button class="px-4 py-2 rounded-xl bg-brand-600 text-white font-bold">Simpan Nilai</button></form></div><div class="glass rounded-2xl p-5 overflow-x-auto"><table class="w-full text-left text-xs"><thead><tr class="border-b text-[10px] uppercase text-slate-500"><th class="py-2">Siswa</th><th class="py-2">Mapel</th><th class="py-2">Jenis</th><th class="py-2">Nilai</th></tr></thead><tbody class="divide-y">${state.grades.map(g => `<tr><td class="py-2 font-semibold">${escapeHtml(g.studentName)}</td><td class="py-2">${escapeHtml(g.subject)}</td><td class="py-2">${escapeHtml(g.type)}</td><td class="py-2 font-bold text-brand-700">${g.score}</td></tr>`).join('')}</tbody></table></div></div>`;
    }

    function addGrade(e) {
      e.preventDefault();
      const s = state.users.find(u => u.id === document.getElementById('gr-student').value);
      if (!s) return;
      state.grades.unshift({ id: genId('g'), userId: s.id, studentName: s.name, kelas: s.kelas, subject: document.getElementById('gr-sub').value, type: document.getElementById('gr-type').value, score: Number(document.getElementById('gr-score').value), note: document.getElementById('gr-note').value, date: new Date().toISOString().split('T')[0] });
      saveState(); renderTab(); showToast('Nilai siswa berhasil disimpan.', 'success');
    }

    /*************************************************************************
     * 17. CORE LOGIN, NAVIGASI & RENDER BERITA LOGIN
     *************************************************************************/
    const ROLE_LABELS = {
      admin: 'Administrator',
      guru: 'Guru Mapel',
      wali: 'Wali Kelas',
      siswa: 'Siswa',
      ortu: 'Orang Tua'
    };

    function statCard(label, value, icon, colorClass) {
      return `
        <div class="glass rounded-2xl p-4 flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl ${colorClass} flex items-center justify-center shrink-0 text-sm">
            <i class="fa-solid ${icon}"></i>
          </div>
          <div class="min-w-0">
            <div class="text-lg font-extrabold text-slate-900 leading-tight">${value}</div>
            <div class="text-[11px] font-semibold text-slate-500 truncate">${escapeHtml(label)}</div>
          </div>
        </div>
      `;
    }

    function setHeader(title, subtitle = '') {
      const t = document.getElementById('page-title');
      const s = document.getElementById('page-subtitle');
      if (t) t.textContent = title;
      if (s) s.textContent = subtitle;
    }

    function renderLoginNews() {
      const badge = document.getElementById('brand-school-badge');
      if (badge) badge.textContent = state.settings.schoolName || 'SMA Nusantara Digital';

      const container = document.getElementById('login-news-list');
      if (!container) return;
      const items = (state.news || []).slice(0, 4);
      if (!items.length) {
        container.innerHTML = `<div class="text-xs text-slate-400">Belum ada pengumuman terbaru.</div>`;
        return;
      }
      container.innerHTML = items.map(n => `
        <div class="p-2.5 rounded-xl bg-white/80 border border-slate-100">
          <div class="flex items-center justify-between gap-2 mb-0.5">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">${escapeHtml(n.category || 'Umum')}</span>
            <span class="text-[10px] text-slate-400">${escapeHtml(n.date || '')}</span>
          </div>
          <div class="text-xs font-bold text-slate-800 truncate">${escapeHtml(n.title)}</div>
          <div class="text-[11px] text-slate-500 truncate">${escapeHtml(n.content)}</div>
        </div>
      `).join('');
    }

    function handleLogin(e) {
      e.preventDefault();
      const uname = document.getElementById('login-username').value.trim();
      const pass = document.getElementById('login-password').value;
      const errBox = document.getElementById('login-error');

      const user = state.users.find(u => u.username === uname && u.password === pass);
      if (!user) {
        errBox.textContent = 'Username atau password salah. Silakan periksa kembali kartu login Anda.';
        errBox.classList.remove('hidden');
        return;
      }
      errBox.classList.add('hidden');
      currentUser = user;
      currentTab = 'dashboard';
      document.getElementById('login-view').classList.add('hidden');
      document.getElementById('app-view').classList.remove('hidden');
      setupAppShell();
      renderTab();
      showToast(`Selamat datang, ${user.name}!`, 'success');
    }

    function handleLogout() {
      stopCamera();
      if (cbtSession.timerId) clearInterval(cbtSession.timerId);
      cbtSession.active = false;
      currentUser = null;
      document.getElementById('app-view').classList.add('hidden');
      document.getElementById('login-view').classList.remove('hidden');
      document.getElementById('login-form').reset();
      renderLoginNews();
      showToast('Anda telah keluar dari portal.', 'info');
    }

    function getNavItems(role) {
      const common = [{ id: 'dashboard', label: 'Dashboard', icon: 'fa-house' }];
      if (role === 'admin') {
        return [
          ...common,
          { id: 'cbt_center', label: 'CBT Center', icon: 'fa-laptop-code' },
          { id: 'users', label: 'Akun & Kartu', icon: 'fa-id-card' },
          { id: 'spp', label: 'Status SPP', icon: 'fa-wallet' },
          { id: 'jadwal', label: 'Jadwal', icon: 'fa-calendar-days' },
          { id: 'news', label: 'Berita', icon: 'fa-newspaper' },
          { id: 'settings', label: 'Pengaturan GAS', icon: 'fa-gear' }
        ];
      }
      if (role === 'guru') {
        return [
          ...common,
          { id: 'cbt_center', label: 'CBT Center', icon: 'fa-laptop-code' },
          { id: 'guru_nilai', label: 'Input Nilai', icon: 'fa-square-poll-vertical' },
          { id: 'jadwal', label: 'Jadwal', icon: 'fa-calendar-days' },
          { id: 'news_view', label: 'Berita', icon: 'fa-newspaper' }
        ];
      }
      if (role === 'wali') {
        return [
          ...common,
          { id: 'wali_absensi', label: 'Rekap Absen', icon: 'fa-clipboard-user' },
          { id: 'jadwal', label: 'Jadwal', icon: 'fa-calendar-days' },
          { id: 'news', label: 'Berita', icon: 'fa-newspaper' }
        ];
      }
      if (role === 'ortu') {
        return [
          ...common,
          { id: 'ortu_absensi', label: 'Kehadiran Anak', icon: 'fa-camera' },
          { id: 'jadwal', label: 'Jadwal', icon: 'fa-calendar-days' },
          { id: 'news_view', label: 'Berita', icon: 'fa-newspaper' }
        ];
      }
      return [
        ...common,
        { id: 'absensi', label: 'Absen Wajah', icon: 'fa-camera' },
        { id: 'cbt_siswa', label: 'Ujian CBT', icon: 'fa-pen-to-square' },
        { id: 'jadwal', label: 'Jadwal', icon: 'fa-calendar-days' },
        { id: 'nilai', label: 'Nilai & SPP', icon: 'fa-award' },
        { id: 'news_view', label: 'Berita', icon: 'fa-newspaper' }
      ];
    }

    function setupAppShell() {
      if (!currentUser) return;
      document.getElementById('sidebar-school-name').textContent = state.settings.schoolName || 'Portal Akademik';
      document.getElementById('sidebar-role-badge').textContent = ROLE_LABELS[currentUser.role] || currentUser.role;
      document.getElementById('header-user-name').textContent = currentUser.name;
      document.getElementById('header-user-role').textContent = ROLE_LABELS[currentUser.role] || currentUser.role;
      document.getElementById('header-avatar').textContent = (currentUser.name || 'U').charAt(0).toUpperCase();

      const items = getNavItems(currentUser.role);
      const desktopNav = document.getElementById('desktop-nav');
      const mobileNav = document.getElementById('mobile-nav');

      desktopNav.innerHTML = items.map(it => `
        <button onclick="switchTab('${it.id}')" class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
          currentTab === it.id ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20' : 'text-slate-600 hover:bg-white'
        }">
          <i class="fa-solid ${it.icon} w-4 text-center"></i>
          <span>${it.label}</span>
        </button>
      `).join('');

      mobileNav.innerHTML = items.map(it => `
        <button onclick="switchTab('${it.id}')" class="flex flex-col items-center justify-center min-w-[60px] px-2 py-1.5 rounded-xl text-[10px] font-bold transition ${
          currentTab === it.id ? 'text-brand-600 bg-brand-50' : 'text-slate-500'
        }">
          <i class="fa-solid ${it.icon} text-sm mb-0.5"></i>
          <span class="truncate max-w-[64px]">${it.label}</span>
        </button>
      `).join('');
    }

    function switchTab(tabId) {
      if (currentTab === 'absensi' && tabId !== 'absensi') stopCamera();
      currentTab = tabId;
      setupAppShell();
      renderTab();
    }

    function renderTab() {
      const el = document.getElementById('main-content');
      if (!el || !currentUser) return;
      switch (currentTab) {
        case 'dashboard': renderDashboard(el); break;
        case 'users': renderAdminUsers(el); break;
        case 'spp': renderAdminSPP(el); break;
        case 'news': renderNewsManager(el, true); break;
        case 'news_view': renderNewsManager(el, false); break;
        case 'cbt_center': renderCBTCenter(el); break;
        case 'settings': renderAdminSettings(el); break;
        case 'jadwal': renderJadwal(el); break;
        case 'absensi': renderSiswaAbsensi(el); break;
        case 'nilai': renderSiswaNilaiSPP(el); break;
        case 'cbt_siswa': renderSiswaCBT(el); break;
        case 'guru_nilai': renderGuruNilai(el); break;
        case 'wali_absensi': renderWaliAbsensi(el); break;
        case 'ortu_absensi': renderOrtuAbsensi(el); break;
        default: renderDashboard(el); break;
      }
    }

    function sendWhatsAppNotif() {
      const phone = (currentUser.parentPhone || '').replace(/\D/g, '');
      if (!phone) {
        showToast('Nomor WA Orang Tua belum diatur oleh Admin.', 'warning');
        return;
      }
      const msg = `Halo Bapak/Ibu, saya *${currentUser.name}* (${currentUser.kelas}) sudah melakukan absensi wajah di ${state.settings.schoolName} pada ${new Date().toLocaleString('id-ID')}.`;
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
    }

    async function syncWithGoogleSheets(mode = 'both') {
      const url = (state.settings.gasUrl || '').trim();
      if (!url) {
        showToast('URL Google Apps Script belum diisi di menu Pengaturan GAS.', 'warning');
        return;
      }
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: mode === 'pull' ? 'pull' : 'push',
            by: currentUser ? currentUser.name : 'System',
            data: state
          })
        });
        const json = await res.json();
        if (json.status === 'ok') {
          state.settings.lastSync = new Date().toLocaleString('id-ID');
          saveState();
          showToast(json.message || 'Sinkronisasi Google Sheets berhasil!', 'success');
        } else {
          showToast(json.message || 'Sinkronisasi gagal.', 'error');
        }
      } catch (err) {
        showToast('Gagal terhubung ke Google Sheets. Pastikan akses Web App disetel ke "Anyone".', 'error');
      }
    }

    // Inisialisasi awal saat halaman dimuat
    window.addEventListener('DOMContentLoaded', () => {
      renderLoginNews();
    });
  </script>
</body>
</html>
