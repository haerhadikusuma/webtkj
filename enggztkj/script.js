/* ==========================================
   TAXI - Teknik Aplikasi dan Jaringan Indonesia
   Main JavaScript File
   ========================================== */

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
        showToast('success', 'Selamat Datang! 🚕', 'Platform belajar TKJ siap digunakan.');
    }, 2200);
});

// ===== DARK MODE TOGGLE =====
const darkModeToggle = document.getElementById('dark-mode-toggle');
const savedTheme = localStorage.getItem('taxi-theme') || 'light';

if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

darkModeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('taxi-theme', 'light');
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        showToast('info', 'Mode Terang ☀️', 'Tampilan telah diubah ke mode terang.');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('taxi-theme', 'dark');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        showToast('info', 'Mode Gelap 🌙', 'Tampilan telah diubah ke mode gelap.');
    }
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// Scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Scroll to top button
    const scrollTopBtn = document.getElementById('scroll-top');
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }

    // Active nav link
    updateActiveNavLink();
});

// Hamburger menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
    });
});

// Active nav link based on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Scroll to top
document.getElementById('scroll-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== MATERI TABS =====
const tabButtons = document.querySelectorAll('.tab-btn');
const materiPanels = document.querySelectorAll('.materi-panel');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');

        // Update active tab
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show corresponding panel
        materiPanels.forEach(panel => panel.classList.remove('active'));
        document.getElementById(`panel-${tab}`).classList.add('active');
    });
});

// Switch tab from footer links
function switchTab(tabName) {
    setTimeout(() => {
        const btn = document.querySelector(`[data-tab="${tabName}"]`);
        if (btn) btn.click();
    }, 500);
}

// Toggle materi accordion
function toggleMateri(header) {
    const card = header.parentElement;
    card.classList.toggle('open');
}

// ===== COPY CODE =====
function copyCode(button) {
    const codeBlock = button.closest('.code-block');
    const code = codeBlock.querySelector('code').textContent;

    navigator.clipboard.writeText(code).then(() => {
        button.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-copy"></i>';
        }, 2000);
        showToast('success', 'Berhasil! 📋', 'Kode berhasil disalin ke clipboard.');
    }).catch(() => {
        showToast('error', 'Gagal!', 'Tidak bisa menyalin kode.');
    });
}

// ===== TOAST NOTIFICATIONS =====
function showToast(type, title, message) {
    const container = document.getElementById('toast-container');

    const icons = {
        success: '<i class="fas fa-check-circle"></i>',
        error: '<i class="fas fa-times-circle"></i>',
        info: '<i class="fas fa-info-circle"></i>',
        warning: '<i class="fas fa-exclamation-circle"></i>'
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;

    container.appendChild(toast);

    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ===== SIMULASI TOOLS =====

// --- 1. IP Address Validator ---
function validateIP() {
    const input = document.getElementById('ip-input').value.trim();
    const result = document.getElementById('ip-result');

    if (!input) {
        result.className = 'sim-result show error';
        result.innerHTML = '<i class="fas fa-times-circle"></i> Masukkan alamat IP terlebih dahulu.';
        return;
    }

    const parts = input.split('.');

    if (parts.length !== 4) {
        result.className = 'sim-result show error';
        result.innerHTML = `<i class="fas fa-times-circle"></i> <strong>INVALID!</strong><br>IP Address harus memiliki 4 oktet (contoh: 192.168.1.1)`;
        return;
    }

    for (let i = 0; i < parts.length; i++) {
        const num = parseInt(parts[i]);
        if (isNaN(num) || num < 0 || num > 255 || parts[i] !== num.toString()) {
            result.className = 'sim-result show error';
            result.innerHTML = `<i class="fas fa-times-circle"></i> <strong>INVALID!</strong><br>Oktet ke-${i + 1} ("${parts[i]}") tidak valid. Harus angka 0-255.`;
            return;
        }
    }

    // Determine IP class
    const firstOctet = parseInt(parts[0]);
    let ipClass = '';
    if (firstOctet >= 1 && firstOctet <= 126) ipClass = 'A';
    else if (firstOctet >= 128 && firstOctet <= 191) ipClass = 'B';
    else if (firstOctet >= 192 && firstOctet <= 223) ipClass = 'C';
    else if (firstOctet === 127) ipClass = 'Loopback';
    else if (firstOctet >= 224 && firstOctet <= 239) ipClass = 'D (Multicast)';
    else if (firstOctet >= 240) ipClass = 'E (Experimental)';

    // Check if private
    let isPrivate = false;
    if (firstOctet === 10) isPrivate = true;
    else if (firstOctet === 172 && parseInt(parts[1]) >= 16 && parseInt(parts[1]) <= 31) isPrivate = true;
    else if (firstOctet === 192 && parseInt(parts[1]) === 168) isPrivate = true;
    else if (firstOctet === 127) isPrivate = true;

    // Convert to binary
    const binary = parts.map(p => parseInt(p).toString(2).padStart(8, '0')).join('.');

    result.className = 'sim-result show success';
    result.innerHTML = `
        <i class="fas fa-check-circle"></i> <strong>VALID! ✅</strong><br><br>
        📦 <strong>IP Address:</strong> ${input}<br>
        🏷️ <strong>Kelas:</strong> ${ipClass}<br>
        🔒 <strong>Tipe:</strong> ${isPrivate ? 'Private' : 'Public'}<br>
        🔢 <strong>Binary:</strong> ${binary}<br>
        🔢 <strong>Decimal:</strong> ${(parseInt(parts[0]) * 16777216 + parseInt(parts[1]) * 65536 + parseInt(parts[2]) * 256 + parseInt(parts[3])).toLocaleString()}
    `;
}

// --- 2. Subnet Calculator ---
function calculateSubnet() {
    const ipInput = document.getElementById('subnet-ip').value.trim();
    const cidr = parseInt(document.getElementById('subnet-cidr').value);
    const result = document.getElementById('subnet-result');

    if (!ipInput) {
        result.className = 'sim-result show error';
        result.innerHTML = '<i class="fas fa-times-circle"></i> Masukkan IP Address terlebih dahulu.';
        return;
    }

    const parts = ipInput.split('.');
    if (parts.length !== 4 || parts.some(p => isNaN(p) || parseInt(p) < 0 || parseInt(p) > 255)) {
        result.className = 'sim-result show error';
        result.innerHTML = '<i class="fas fa-times-circle"></i> Format IP Address tidak valid!';
        return;
    }

    const ipNum = (parseInt(parts[0]) << 24) | (parseInt(parts[1]) << 16) | (parseInt(parts[2]) << 8) | parseInt(parts[3]);
    const mask = cidr === 0 ? 0 : (~0 << (32 - cidr));
    const network = ipNum & mask;
    const broadcast = network | (~mask & 0xFFFFFFFF);
    const firstHost = network + 1;
    const lastHost = broadcast - 1;
    const totalHosts = broadcast - network - 1;

    const toIP = (num) => {
        // Handle unsigned 32-bit
        num = num >>> 0;
        return `${(num >>> 24) & 255}.${(num >>> 16) & 255}.${(num >>> 8) & 255}.${num & 255}`;
    };

    const maskOctets = [];
    for (let i = 24; i >= 0; i -= 8) {
        maskOctets.push((mask >>> i) & 255);
    }

    result.className = 'sim-result show info';
    result.innerHTML = `
        📊 <strong>Hasil Kalkulasi Subnet:</strong><br><br>
        🌐 <strong>Network Address:</strong> ${toIP(network)}<br>
        🏠 <strong>Subnet Mask:</strong> ${maskOctets.join('.')} (/${cidr})<br>
        👤 <strong>Host Pertama:</strong> ${toIP(firstHost)}<br>
        👥 <strong>Host Terakhir:</strong> ${toIP(lastHost)}<br>
        📡 <strong>Broadcast:</strong> ${toIP(broadcast)}<br>
        💻 <strong>Total Host Tersedia:</strong> ${totalHosts > 0 ? totalHosts : 0}
    `;
}

// --- 3. Decimal ↔ Binary Converter ---
function decimalToBinary() {
    const input = document.getElementById('decimal-input').value;
    const result = document.getElementById('converter-result');

    if (input === '' || input < 0 || input > 255) {
        result.className = 'sim-result show error';
        result.innerHTML = '<i class="fas fa-times-circle"></i> Masukkan angka antara 0-255.';
        return;
    }

    const binary = parseInt(input).toString(2).padStart(8, '0');

    result.className = 'sim-result show success';
    result.innerHTML = `
        <strong>Hasil Konversi:</strong><br><br>
        Desimal: <strong>${input}</strong><br>
        Biner: <strong>${binary}</strong><br><br>
        <span style="opacity:0.7">Bit: ${binary.split('').map((b, i) => `<span style="color:${b === '1' ? '#60a5fa' : '#64748b'}">${b}</span>`).join(' ')}</span>
    `;
}

function binaryToDecimal() {
    const input = document.getElementById('binary-input').value.trim();
    const result = document.getElementById('converter-result');

    if (!/^[01]{1,8}$/.test(input)) {
        result.className = 'sim-result show error';
        result.innerHTML = '<i class="fas fa-times-circle"></i> Masukkan bilangan biner (hanya 0 dan 1, max 8 digit).';
        return;
    }

    const decimal = parseInt(input, 2);

    result.className = 'sim-result show success';
    result.innerHTML = `
        <strong>Hasil Konversi:</strong><br><br>
        Biner: <strong>${input}</strong><br>
        Desimal: <strong>${decimal}</strong>
    `;
}

// --- 4. Port Info ---
const portDatabase = {
    '20': { name: 'FTP Data', proto: 'TCP', desc: 'Transfer data FTP' },
    '21': { name: 'FTP Control', proto: 'TCP', desc: 'Kontrol koneksi FTP' },
    '22': { name: 'SSH', proto: 'TCP', desc: 'Secure Shell - Remote access terenkripsi' },
    '23': { name: 'Telnet', proto: 'TCP', desc: 'Remote access (tidak terenkripsi, tidak aman)' },
    '25': { name: 'SMTP', proto: 'TCP', desc: 'Simple Mail Transfer Protocol - Pengiriman email' },
    '53': { name: 'DNS', proto: 'TCP/UDP', desc: 'Domain Name System - Resolusi nama domain' },
    '67': { name: 'DHCP Server', proto: 'UDP', desc: 'Dynamic Host Configuration Protocol (server)' },
    '68': { name: 'DHCP Client', proto: 'UDP', desc: 'Dynamic Host Configuration Protocol (client)' },
    '80': { name: 'HTTP', proto: 'TCP', desc: 'HyperText Transfer Protocol - Web traffic' },
    '110': { name: 'POP3', proto: 'TCP', desc: 'Post Office Protocol v3 - Menerima email' },
    '143': { name: 'IMAP', proto: 'TCP', desc: 'Internet Message Access Protocol - Menerima email' },
    '443': { name: 'HTTPS', proto: 'TCP', desc: 'HTTP Secure - Web traffic terenkripsi (SSL/TLS)' },
    '3306': { name: 'MySQL', proto: 'TCP', desc: 'Database MySQL/MariaDB' },
    '3389': { name: 'RDP', proto: 'TCP', desc: 'Remote Desktop Protocol - Remote Windows' },
    '5432': { name: 'PostgreSQL', proto: 'TCP', desc: 'Database PostgreSQL' },
    '8080': { name: 'HTTP Proxy', proto: 'TCP', desc: 'Alternatif HTTP / Web proxy' }
};

function showPortInfo() {
    const port = document.getElementById('port-select').value;
    const result = document.getElementById('port-result');

    if (!port) {
        result.className = 'sim-result';
        result.innerHTML = '';
        return;
    }

    const info = portDatabase[port];
    result.className = 'sim-result show info';
    result.innerHTML = `
        🔌 <strong>Port ${port} - ${info.name}</strong><br><br>
        📋 <strong>Protokol:</strong> ${info.proto}<br>
        📝 <strong>Deskripsi:</strong> ${info.desc}
    `;
}

// --- 5. Ping Simulator ---
let pingInterval = null;

function simulatePing() {
    const target = document.getElementById('ping-target').value;
    const output = document.getElementById('ping-output');
    const btn = document.getElementById('ping-btn');

    output.className = 'ping-terminal show';
    output.innerHTML = `<div class="ping-line">Pinging ${target} with 32 bytes of data:</div>`;
    btn.disabled = true;

    let count = 0;
    const maxPings = 4;
    const isOffline = target === '192.168.1.100';

    pingInterval = setInterval(() => {
        count++;

        if (isOffline) {
            output.innerHTML += `<div class="ping-line timeout">Request timed out.</div>`;
        } else {
            const time = Math.floor(Math.random() * 30) + 1;
            const ttl = target.includes('192.168') ? 128 : (target === '8.8.8.8' ? 118 : 57);
            output.innerHTML += `<div class="ping-line">Reply from ${target}: bytes=32 time=${time}ms TTL=${ttl}</div>`;
        }

        output.scrollTop = output.scrollHeight;

        if (count >= maxPings) {
            clearInterval(pingInterval);
            pingInterval = null;
            btn.disabled = false;

            if (isOffline) {
                output.innerHTML += `<div class="ping-line summary">
                    Ping statistics for ${target}:<br>
                    &nbsp;&nbsp;&nbsp;&nbsp;Packets: Sent = 4, Received = 0, Lost = 4 (100% loss)
                </div>`;
            } else {
                output.innerHTML += `<div class="ping-line summary">
                    Ping statistics for ${target}:<br>
                    &nbsp;&nbsp;&nbsp;&nbsp;Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)
                </div>`;
            }

            output.scrollTop = output.scrollHeight;
        }
    }, 800);
}

function stopPing() {
    if (pingInterval) {
        clearInterval(pingInterval);
        pingInterval = null;
        document.getElementById('ping-btn').disabled = false;
        const output = document.getElementById('ping-output');
        output.innerHTML += `<div class="ping-line summary" style="color:#f59e0b;">Ping stopped.</div>`;
        output.scrollTop = output.scrollHeight;
    }
}

// ===== QUIZ SYSTEM =====
const quizQuestions = [
    {
        question: "Apa kepanjangan dari LAN?",
        options: [
            "Local Area Network",
            "Large Area Network",
            "Local Access Network",
            "Long Area Network"
        ],
        correct: 0,
        explanation: "LAN (Local Area Network) adalah jaringan komputer yang mencakup area kecil seperti rumah, kantor, atau gedung."
    },
    {
        question: "Layer OSI manakah yang bertanggung jawab untuk routing dan logical addressing?",
        options: [
            "Layer 2 - Data Link",
            "Layer 3 - Network",
            "Layer 4 - Transport",
            "Layer 5 - Session"
        ],
        correct: 1,
        explanation: "Layer 3 (Network) menangani routing dan logical addressing (IP Address). Router bekerja di layer ini."
    },
    {
        question: "Berapa jumlah host yang tersedia pada subnet /26?",
        options: [
            "126 host",
            "62 host",
            "30 host",
            "254 host"
        ],
        correct: 1,
        explanation: "Subnet /26 memiliki 6 bit host (32-26=6). Jumlah host = 2^6 - 2 = 64 - 2 = 62 host."
    },
    {
        question: "Protokol apa yang digunakan untuk menerjemahkan nama domain menjadi IP Address?",
        options: [
            "DHCP",
            "FTP",
            "DNS",
            "HTTP"
        ],
        correct: 2,
        explanation: "DNS (Domain Name System) menerjemahkan nama domain (contoh: google.com) menjadi alamat IP."
    },
    {
        question: "Perangkat jaringan manakah yang bekerja di Layer 3 OSI?",
        options: [
            "Hub",
            "Switch",
            "Router",
            "Repeater"
        ],
        correct: 2,
        explanation: "Router bekerja di Layer 3 (Network) dan menggunakan IP Address untuk routing antar jaringan."
    },
    {
        question: "Apa fungsi dari DHCP?",
        options: [
            "Mengamankan jaringan",
            "Memberikan IP Address secara otomatis",
            "Menerjemahkan nama domain",
            "Menghubungkan jaringan yang berbeda"
        ],
        correct: 1,
        explanation: "DHCP (Dynamic Host Configuration Protocol) secara otomatis memberikan konfigurasi IP kepada client."
    },
    {
        question: "Berapa subnet mask dari CIDR /24?",
        options: [
            "255.0.0.0",
            "255.255.0.0",
            "255.255.255.0",
            "255.255.255.128"
        ],
        correct: 2,
        explanation: "CIDR /24 berarti 24 bit untuk network, menghasilkan subnet mask 255.255.255.0."
    },
    {
        question: "Port berapa yang digunakan oleh protokol HTTPS?",
        options: [
            "Port 80",
            "Port 443",
            "Port 22",
            "Port 21"
        ],
        correct: 1,
        explanation: "HTTPS menggunakan port 443 dan menyediakan koneksi web yang terenkripsi menggunakan SSL/TLS."
    },
    {
        question: "Topologi jaringan manakah yang memiliki satu titik pusat (central node)?",
        options: [
            "Bus",
            "Ring",
            "Star",
            "Mesh"
        ],
        correct: 2,
        explanation: "Topologi Star memiliki semua node terhubung ke satu perangkat pusat (switch/hub)."
    },
    {
        question: "Apa proses 4 langkah DHCP (DORA)?",
        options: [
            "Discover, Offer, Request, Acknowledge",
            "Detect, Organize, Route, Allocate",
            "Define, Output, Read, Assign",
            "Download, Open, Run, Apply"
        ],
        correct: 0,
        explanation: "DORA = Discover (mencari server), Offer (server menawarkan IP), Request (client meminta), Acknowledge (server mengkonfirmasi)."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;
let correctCount = 0;
let wrongCount = 0;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;
    correctCount = 0;
    wrongCount = 0;

    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-game').style.display = 'block';

    loadQuestion();
}

function loadQuestion() {
    answered = false;
    const q = quizQuestions[currentQuestion];
    const total = quizQuestions.length;

    // Update progress
    document.getElementById('quiz-progress-fill').style.width = `${((currentQuestion) / total) * 100}%`;
    document.getElementById('quiz-progress-text').textContent = `Soal ${currentQuestion + 1} dari ${total}`;
    document.getElementById('current-score').textContent = score;

    // Load question
    document.getElementById('quiz-question').innerHTML = `${currentQuestion + 1}. ${q.question}`;

    // Load options
    const optionsContainer = document.getElementById('quiz-options');
    const letters = ['A', 'B', 'C', 'D'];
    optionsContainer.innerHTML = '';

    q.options.forEach((opt, index) => {
        const option = document.createElement('div');
        option.className = 'quiz-option';
        option.innerHTML = `
            <span class="quiz-option-letter">${letters[index]}</span>
            <span>${opt}</span>
        `;
        option.addEventListener('click', () => selectAnswer(index, option));
        optionsContainer.appendChild(option);
    });

    // Hide feedback and next button
    document.getElementById('quiz-feedback').className = 'quiz-feedback';
    document.getElementById('quiz-feedback').style.display = 'none';
    document.getElementById('quiz-next-btn').style.display = 'none';
}

function selectAnswer(index, option) {
    if (answered) return;
    answered = true;

    const q = quizQuestions[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    const feedback = document.getElementById('quiz-feedback');

    // Disable all options
    options.forEach(opt => opt.classList.add('disabled'));

    if (index === q.correct) {
        option.classList.add('correct');
        score += 10;
        correctCount++;
        feedback.className = 'quiz-feedback show correct';
        feedback.innerHTML = `<i class="fas fa-check-circle"></i> <strong>Benar!</strong> ${q.explanation}`;
        document.getElementById('current-score').textContent = score;
    } else {
        option.classList.add('wrong');
        options[q.correct].classList.add('correct');
        wrongCount++;
        feedback.className = 'quiz-feedback show wrong';
        feedback.innerHTML = `<i class="fas fa-times-circle"></i> <strong>Salah!</strong> ${q.explanation}`;
    }

    // Show next button or finish
    const nextBtn = document.getElementById('quiz-next-btn');
    if (currentQuestion < quizQuestions.length - 1) {
        nextBtn.innerHTML = 'Soal Berikutnya <i class="fas fa-arrow-right"></i>';
    } else {
        nextBtn.innerHTML = 'Lihat Hasil <i class="fas fa-trophy"></i>';
    }
    nextBtn.style.display = 'inline-flex';
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('quiz-game').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';

    const total = quizQuestions.length;
    const percentage = Math.round((correctCount / total) * 100);
    const passed = percentage >= 70;

    document.getElementById('result-icon').innerHTML = passed
        ? '<i class="fas fa-trophy" style="color: #f59e0b;"></i>'
        : '<i class="fas fa-redo" style="color: #3b82f6;"></i>';

    document.getElementById('result-title').textContent = passed
        ? '🎉 Selamat! Kamu Lulus!'
        : '📚 Terus Belajar!';

    document.getElementById('result-score').textContent = `${score}/${total * 10}`;
    document.getElementById('result-message').textContent = passed
        ? `Kamu menjawab ${correctCount} dari ${total} soal dengan benar (${percentage}%). Kerja bagus!`
        : `Kamu menjawab ${correctCount} dari ${total} soal dengan benar (${percentage}%). Skor minimal untuk lulus adalah 70%.`;

    document.getElementById('result-details').innerHTML = `
        <div class="result-detail-item">
            <span style="color: #22c55e;">${correctCount}</span>
            <small>Benar</small>
        </div>
        <div class="result-detail-item">
            <span style="color: #ef4444;">${wrongCount}</span>
            <small>Salah</small>
        </div>
        <div class="result-detail-item">
            <span style="color: var(--primary);">${percentage}%</span>
            <small>Skor</small>
        </div>
    `;

    document.getElementById('quiz-progress-fill').style.width = '100%';
}

function restartQuiz() {
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-start').style.display = 'block';
}

// ===== KONTAK FORM =====
function submitKontak(event) {
    event.preventDefault();

    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const pesan = document.getElementById('pesan').value;

    if (nama && email && pesan) {
        showToast('success', 'Pesan Terkirim! ✉️', `Terima kasih ${nama}, pesan kamu telah kami terima.`);
        document.getElementById('kontak-form').reset();
    } else {
        showToast('warning', 'Form Belum Lengkap', 'Mohon isi semua field yang diperlukan.');
    }
}

// ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .materi-card, .simulasi-card, .visi-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});