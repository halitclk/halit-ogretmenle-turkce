// Ortaokul Türkçe Öğretmeni Ders Materyalleri Verisi
// NOT: Kendi dosyalarınızı eklemek için "fileUrl" alanına dosyanızın yolunu yazın (Örn: "dosyalar/fiilimsiler.pdf" veya Google Drive linki)
const materialsData = [
    {
        id: "turkce-01",
        title: "8. Sınıf LGS Fiilimsiler (Eylemsiler) Renkli Şema & Çözümlü Test",
        category: "dil-bilgisi",
        categoryName: "Dil Bilgisi",
        grade: "8. Sınıf (LGS)",
        fileType: "PDF",
        fileSize: "2.8 MB",
        icon: "ph-file-pdf",
        color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40",
        downloads: 1240,
        description: "İsim-fiil, sıfat-fiil ve zarf-fiil ekleri, kalıcı isim tuzakları ve 25 adet MEB tarzı çıkmış soru analizi.",
        fileUrl: "" // Örnek: "dosyalar/fiilimsiler.pdf" veya Drive linki
    },
    {
        id: "turkce-02",
        title: "LGS Türkçe Yeni Nesil Paragraf & Sözel Mantık Çözüm Taktikleri",
        category: "lgs",
        categoryName: "LGS Hazırlık",
        grade: "8. Sınıf",
        fileType: "PDF Fasikül",
        fileSize: "4.5 MB",
        icon: "ph-exam",
        color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40",
        downloads: 2150,
        description: "Grafik-tablo yorumlama, şifreleme, akıl yürütme sorularında zaman kazandıran pratik soru çözme stratejileri.",
        fileUrl: ""
    },
    {
        id: "turkce-03",
        title: "Yazım Kuralları ve Noktalama İşaretleri Hızlı Başvuru Kartı",
        category: "dil-bilgisi",
        categoryName: "Dil Bilgisi",
        grade: "5, 6, 7 ve 8. Sınıf",
        fileType: "PDF (Özet)",
        fileSize: "1.2 MB",
        icon: "ph-article",
        color: "text-teal-600 bg-teal-50 dark:bg-teal-950/40",
        downloads: 3400,
        description: "Büyük harflerin yazımı, de/da ve ki'nin yazımı, kesme işareti ve iki nokta gibi en sık karıştırılan kuralların tek sayfalık özeti.",
        fileUrl: ""
    },
    {
        id: "turkce-04",
        title: "Kitap Tahlili Değerlendirme Formu & Okuma Günlüğü Şablonu",
        category: "okuma-yazma",
        categoryName: "Okuma & Tahlil",
        grade: "Tüm Ortaokul",
        fileType: "PDF Yazdırılabilir",
        fileSize: "1.9 MB",
        icon: "ph-books",
        color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40",
        downloads: 980,
        description: "Karakter analizi, ana fikir, yer/zaman incelemesi ve öğrencinin kendi düşüncelerini yazabileceği estetik tahlil kağıdı.",
        fileUrl: ""
    },
    {
        id: "turkce-05",
        title: "8. Sınıf Cümlenin Ögeleri & Cümle Türleri Akıl Haritası",
        category: "dil-bilgisi",
        categoryName: "Dil Bilgisi",
        grade: "8. Sınıf (LGS)",
        fileType: "PDF Görsel",
        fileSize: "3.1 MB",
        icon: "ph-tree-structure",
        color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40",
        downloads: 1450,
        description: "Yüklem merkezli öge bulma yöntemi, tamlamaları bölmeme kuralı ve ara sözlerin şematik gösterimi.",
        fileUrl: ""
    },
    {
        id: "turkce-06",
        title: "5 ve 6. Sınıflar İçin Yaratıcı Yazarlık & Hikaye Tamamlama Atölyesi",
        category: "okuma-yazma",
        categoryName: "Yazarlık & Etkinlik",
        grade: "5 ve 6. Sınıf",
        fileType: "PDF Çalışma Kağıdı",
        fileSize: "2.3 MB",
        icon: "ph-pencil-circle",
        color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40",
        downloads: 870,
        description: "Yarım bırakılmış sürükleyici olay örgüleri, betimleme ipuçları ve kelime kutucuklarıyla yazma şevki aşılayan etkinlik seti.",
        fileUrl: ""
    }
];

// DOM Elemanları
const materialsGrid = document.getElementById('materialsGrid');
const filterButtons = document.querySelectorAll('.mat-filter');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const materialModal = document.getElementById('materialModal');
const modalMaterialTitle = document.getElementById('modalMaterialTitle');
const modalMaterialDesc = document.getElementById('modalMaterialDesc');
const closeMatModal = document.getElementById('closeMatModal');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

let currentFilter = 'all';

// Materyalleri Ekrana Basma
function renderMaterials() {
    if (!materialsGrid) return;

    const filtered = materialsData.filter(item => {
        return currentFilter === 'all' || item.category === currentFilter;
    });

    materialsGrid.innerHTML = filtered.map(item => `
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300 flex flex-col justify-between group">
            <div>
                <!-- Üst Etiketler -->
                <div class="flex items-center justify-between gap-2 mb-4">
                    <div class="w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                        <i class="ph-bold ${item.icon}"></i>
                    </div>
                    <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/40">
                        ${item.grade}
                    </span>
                </div>

                <span class="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">${item.categoryName}</span>
                <h3 class="text-base font-bold text-slate-900 dark:text-white mt-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-2">
                    ${item.title}
                </h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    ${item.description}
                </p>
            </div>

            <!-- Alt Kısım -->
            <div class="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                <div class="text-[11px] text-slate-400 font-medium flex items-center gap-2">
                    <span>${item.fileType}</span>
                    <span>•</span>
                    <span>${item.fileSize}</span>
                </div>

                <button onclick="downloadMaterial('${item.id}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-600 text-amber-700 dark:text-amber-300 hover:text-white text-xs font-bold transition-all shadow-sm">
                    <i class="ph-bold ph-download-simple"></i>
                    PDF İndir
                </button>
            </div>
        </div>
    `).join('');
}

// İndirme İşlemi
window.downloadMaterial = function(id) {
    const item = materialsData.find(m => m.id === id);
    if (!item) return;

    // Eğer gerçek dosya veya web/Drive bağlantısı atanmışsa doğrudan indir/aç
    if (item.fileUrl && item.fileUrl.trim() !== '') {
        const a = document.createElement('a');
        a.href = item.fileUrl;
        a.download = item.fileUrl.split('/').pop() || 'calisma-materyali';
        if (item.fileUrl.startsWith('http')) {
            a.target = '_blank';
        }
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
    }

    // Dosya yolu henüz boş ise bilgilendirici modalı aç
    modalMaterialTitle.innerText = `${item.title}`;
    modalMaterialDesc.innerText = `Format: ${item.fileType} (${item.fileSize}) — Bu materyal için henüz gerçek bir dosya bağlanmadı. Dosyanızı "dosyalar/" klasörüne atıp app.js içindeki "fileUrl" alanına adını yazarak veya Google Drive linki ekleyerek hemen aktif edebilirsiniz.`;
    materialModal.classList.remove('hidden');
};

if (closeMatModal) {
    closeMatModal.addEventListener('click', () => {
        materialModal.classList.add('hidden');
    });
}

if (materialModal) {
    materialModal.addEventListener('click', (e) => {
        if (e.target === materialModal) materialModal.classList.add('hidden');
    });
}

// Filtre Butonları
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
            b.classList.remove('active', 'bg-amber-600', 'text-white', 'shadow-sm', 'shadow-amber-600/30');
            b.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
        });
        btn.classList.add('active', 'bg-amber-600', 'text-white', 'shadow-sm', 'shadow-amber-600/30');
        btn.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');

        currentFilter = btn.dataset.filter;
        renderMaterials();
    });
});

// Koyu / Açık Tema Yönetimi
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.classList.add('dark');
        if (themeIcon) themeIcon.classList.replace('ph-moon', 'ph-sun');
    } else {
        document.documentElement.classList.remove('dark');
        if (themeIcon) themeIcon.classList.replace('ph-sun', 'ph-moon');
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        if (themeIcon) themeIcon.classList.replace(isDark ? 'ph-moon' : 'ph-sun', isDark ? 'ph-sun' : 'ph-moon');
    });
}

// Mobil Menü
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// İletişim & Veli Randevu Formu
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formSuccess.classList.remove('hidden');
        contactForm.reset();
        setTimeout(() => {
            formSuccess.classList.add('hidden');
        }, 5000);
    });
}

// Başlat
initTheme();
renderMaterials();

// Eğitici Oyunlar Veritabanı ve Değiştirme Mantığı
const educationalGames = {
    genel: {
        title: "🎯 Genel Anlamlı Kelimeler Macerası",
        badge: "5 ve 6. Sınıf • Sözcükte Anlam",
        desc: "Genel ve özel anlamlı sözcükleri macera dolu adımlarla ayırt etmeyi sağlayan, doğru eşleştirmelerle puan toplayıp görevleri tamamlayabileceğiniz interaktif öğrenme oyunu.",
        url: "https://sites.google.com/view/genel-anlaml-kelimeler-maceras/full-page-embed",
        frameTitle: "Genel Anlamlı Kelimeler Macerası — Oyun Ekranı"
    },
    ozet: {
        title: "📖 Özet Çıkarma Macerası — Hikâye Oyunu",
        badge: "Tüm Sınıflar • Paragraf & Metin Çözümleme",
        desc: "Sürükleyici hikâyeleri okuyup ana düşünceyi, olay örgüsünü ve kritik detayları yakalayarak doğru özet adımlarını keşfedeceğiniz interaktif Türkçe oyunu.",
        url: "https://sites.google.com/view/ozetckarmamacerasi-hikye-oyunu/full-page-embed",
        frameTitle: "Özet Çıkarma Macerası — Oyun Ekranı"
    },
    deyim: {
        title: "🧩 Boşluğu Doldur: Deyim & Atasözü Ustası",
        badge: "Tüm Sınıflar • Deyimler & Atasözleri",
        desc: "Atasözleri ve deyimlerdeki eksik sözcükleri doğru seçeneklerle tamamlayarak puan toplayacağınız, anlamlarını pekiştiren eğlenceli Türkçe oyunu.",
        url: "bosluk-doldur-deyim-atasozu.html",
        frameTitle: "Boşluğu Doldur: Deyim & Atasözü Ustası — Oyun Ekranı"
    }
};

window.switchGame = function(gameKey) {
    const game = educationalGames[gameKey];
    if (!game) return;

    const titleEl = document.getElementById('activeGameTitle');
    const badgeEl = document.getElementById('activeGameBadge');
    const descEl = document.getElementById('activeGameDesc');
    const fsEl = document.getElementById('activeGameFullscreen');
    const openTabEl = document.getElementById('activeGameOpenTab');
    const frameTitleEl = document.getElementById('activeGameFrameTitle');
    const frameEl = document.getElementById('activeGameFrame');

    if (titleEl) titleEl.innerText = game.title;
    if (badgeEl) badgeEl.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> ${game.badge}`;
    if (descEl) descEl.innerText = game.desc;
    if (fsEl) fsEl.href = game.url;
    if (openTabEl) openTabEl.href = game.url;
    if (frameTitleEl) frameTitleEl.innerText = game.frameTitle;
    if (frameEl) frameEl.src = game.url;

    // Seçici butonların görsel aktiflik durumu (tüm oyunlar için dinamik)
    Object.keys(educationalGames).forEach(key => {
        const btn = document.getElementById('game-btn-' + key);
        if (!btn) return;
        const stat = btn.querySelector('.game-status-label');
        if (key === gameKey) {
            btn.className = "game-select-btn text-left p-5 rounded-2xl border-2 transition-all duration-300 border-amber-600 bg-amber-50/70 dark:bg-amber-950/40 shadow-md";
            if (stat) {
                stat.innerHTML = `<i class="ph-bold ph-play-circle text-base"></i> Aktif Oyun`;
                stat.className = "game-status-label text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1";
            }
        } else {
            btn.className = "game-select-btn text-left p-5 rounded-2xl border-2 transition-all duration-300 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-amber-400";
            if (stat) {
                stat.innerHTML = `<i class="ph-bold ph-arrow-circle-right text-base"></i> Oynamak İçin Seç`;
                stat.className = "game-status-label text-xs font-bold text-slate-400 flex items-center gap-1";
            }
        }
    });
};

// ============================================================
// YOUTUBE VİDEO DERSLER (SINIF FİLTRELİ VİDEO GALERİSİ)
// ============================================================
const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@halitclk";
const YOUTUBE_PLAYLIST_URL = "https://youtube.com/playlist?list=PL-1gVdjOZwl1g_08irkx36l6KsggZyj0o";

// Kanalınızdaki "Derslerimiz" oynatma listesinden aktarılan videolar
// Yeni video eklemek için listenin en başına yeni bir blok eklemeniz yeterlidir.
const videosData = [
    {
        id: "vid-7DkSMW-FbSA",
        title: "Sıfatlar: Kelimelerin Makyaj Sanatçıları 🎧🎸🎵",
        grades: ["6", "7", "sarki"],
        gradeLabel: "6. Sınıf",
        topic: "Dil Bilgisi",
        tag: "🎵 Şarkılı Ders",
        gradient: "from-purple-500 to-rose-600",
        description: "Sıfatları müzikle, ritimle ve eğlenceli örneklerle hem eğlenerek hem kalıcı şekilde öğreniyoruz.",
        youtubeUrl: "https://www.youtube.com/watch?v=7DkSMW-FbSA"
    },
    {
        id: "vid-1ASLY4xZSG8",
        title: "Söz Sanatları — Buraya Bir BAKKT! 🎵🎶",
        grades: ["5", "6", "7", "8", "sarki"],
        gradeLabel: "Tüm Sınıflar",
        topic: "Söz Sanatları",
        tag: "🎵 Şarkılı Ders",
        gradient: "from-amber-500 to-rose-600",
        description: "Eğlenceli 'BAKKT' kodlamasıyla Benzetme, Abartma, Kişileştirme, Konuşturma ve Tezat şarkısı.",
        youtubeUrl: "https://www.youtube.com/watch?v=1ASLY4xZSG8"
    },
    {
        id: "vid-K2EEjCOitLA",
        title: "Büyük Harflerin Şarkısı 🎵🎶🎵",
        grades: ["5", "6", "7", "8", "sarki"],
        gradeLabel: "Tüm Sınıflar",
        topic: "Yazım Kuralları",
        tag: "🎵 Şarkılı Ders",
        gradient: "from-teal-500 to-indigo-600",
        description: "Büyük harfler ve özel isimlerin nasıl yazıldığını dinleyerek, eğlenerek öğrenmek artık çok kolay.",
        youtubeUrl: "https://www.youtube.com/watch?v=K2EEjCOitLA"
    },
    {
        id: "vid-T4dsCTPl7aM",
        title: "Kelime Görevleri: 'İyi' Sözcüğü Örneği",
        grades: ["6", "7", "8"],
        gradeLabel: "6, 7 ve 8. Sınıf",
        topic: "Sözcük Türleri",
        tag: "📘 Konu Anlatımı",
        gradient: "from-indigo-500 to-blue-600",
        description: "Bir kelimenin cümle içinde isim, sıfat, zarf gibi farklı görevlerde nasıl kullanıldığını 'iyi' sözcüğüyle keşfediyoruz.",
        youtubeUrl: "https://www.youtube.com/watch?v=T4dsCTPl7aM"
    },
    {
        id: "vid-OaQnXnfeQJ8",
        title: "KİTAP OKURSAM NE OLUR?",
        grades: ["5", "6", "7", "8"],
        gradeLabel: "Tüm Sınıflar",
        topic: "Okuma Kültürü",
        tag: "📖 Rehberlik",
        gradient: "from-emerald-500 to-teal-600",
        description: "Niçin kitap okumalıyız, bize ne faydası var? Okuyan ve okumayan arasındaki farkı birlikte inceliyoruz.",
        youtubeUrl: "https://www.youtube.com/watch?v=OaQnXnfeQJ8"
    },
    {
        id: "vid-LQgbciqRWQU",
        title: "İSİM Mİ, FİİL Mİ?",
        grades: ["5", "6", "7"],
        gradeLabel: "5 ve 6. Sınıf",
        topic: "Dil Bilgisi",
        tag: "📘 Konu Anlatımı",
        gradient: "from-amber-500 to-orange-600",
        description: "Bu videoyu izledikten sonra isim ve fiil arasındaki farkı karıştırmadan kolayca anlayacaksın.",
        youtubeUrl: "https://www.youtube.com/watch?v=LQgbciqRWQU"
    },
    {
        id: "vid-eT8hUimAcJo",
        title: "Özet Nasıl Çıkarılır? (Örnekli)",
        grades: ["5", "6", "7", "8"],
        gradeLabel: "Tüm Sınıflar",
        topic: "Anlama & Özet",
        tag: "📘 Konu Anlatımı",
        gradient: "from-rose-500 to-orange-500",
        description: "Ortaokul öğrencileri için adım adım, örnek metin üzerinden etkili özet çıkarma rehberi.",
        youtubeUrl: "https://www.youtube.com/watch?v=eT8hUimAcJo"
    },
    {
        id: "vid-8kxnXXg7DKQ",
        title: "Ek Fiil (Ek Eylem)",
        grades: ["7", "8"],
        gradeLabel: "7. Sınıf",
        topic: "Dil Bilgisi",
        tag: "📘 Konu Anlatımı",
        gradient: "from-cyan-500 to-blue-600",
        description: "7. Sınıf Türkçe dersi Ek Fiil (Ek Eylem) görevleri ve pratik ayırt etme yolları.",
        youtubeUrl: "https://www.youtube.com/watch?v=8kxnXXg7DKQ"
    },
    {
        id: "vid-GFlUEpneImc",
        title: "3 Adımda Fiilimsiler...",
        grades: ["8"],
        gradeLabel: "8. Sınıf / LGS",
        topic: "Fiilimsiler",
        tag: "📘 LGS Konu",
        gradient: "from-indigo-600 to-purple-600",
        description: "İsim-fiil, sıfat-fiil ve zarf-fiil konusunu sadece 3 pratik adımda eksiksiz öğreniyoruz.",
        youtubeUrl: "https://www.youtube.com/watch?v=GFlUEpneImc"
    },
    {
        id: "vid-37HiGFwOX70",
        title: "Sadece Meraklısına Çok Zor Yazım Yanlışı Soruları...",
        grades: ["7", "8"],
        gradeLabel: "7 ve 8. Sınıf",
        topic: "Yazım Kuralları",
        tag: "📝 Soru Çözümü",
        gradient: "from-rose-600 to-amber-600",
        description: "Yazım yanlışı konusunda kendine güvenenler için seçilmiş, dikkat gerektiren zorlayıcı sorular.",
        youtubeUrl: "https://www.youtube.com/watch?v=37HiGFwOX70"
    },
    {
        id: "vid-0Kyd_AvLNx8",
        title: "De/da Eki ve Bağlacının Farkı",
        grades: ["5", "6", "7", "8"],
        gradeLabel: "Tüm Sınıflar",
        topic: "Yazım Kuralları",
        tag: "📘 Konu Anlatımı",
        gradient: "from-teal-600 to-emerald-600",
        description: "En çok karıştırılan konulardan de/da eki ile bağlacının yazılışını kalıcı örneklerle öğreniyoruz.",
        youtubeUrl: "https://www.youtube.com/watch?v=0Kyd_AvLNx8"
    },
    {
        id: "vid-fygSIEkHCw0",
        title: "Cümle Nedir? Ne Değildir?",
        grades: ["5", "6", "7", "8"],
        gradeLabel: "Tüm Sınıflar",
        topic: "Cümle Bilgisi",
        tag: "📘 Konu Anlatımı",
        gradient: "from-blue-500 to-indigo-600",
        description: "Cümlenin temel mantığını, ne zaman cümle olduğunu ve ne zaman olmadığını sade örneklerle kavrıyoruz.",
        youtubeUrl: "https://www.youtube.com/watch?v=fygSIEkHCw0"
    },
    {
        id: "vid-_Q3ZbMq8Oew",
        title: "Büyük Harflerin Şarkısı (Tanıtım)",
        grades: ["5", "6", "sarki"],
        gradeLabel: "5 ve 6. Sınıf",
        topic: "Yazım Kuralları",
        tag: "🎬 Tanıtım",
        gradient: "from-amber-500 to-pink-600",
        description: "Büyük Harflerin Şarkısı ders videomuzun kısa tanıtımı.",
        youtubeUrl: "https://www.youtube.com/watch?v=_Q3ZbMq8Oew"
    },
    {
        id: "vid-qeL9oy8UTu0",
        title: "8. Sınıflar İçin 3 Adımda Fiilimsiler (Tanıtım)",
        grades: ["8"],
        gradeLabel: "8. Sınıf / LGS",
        topic: "Fiilimsiler",
        tag: "🎬 Tanıtım",
        gradient: "from-slate-600 to-indigo-700",
        description: "Fiilimsiler hiç bu kadar kolay olmamıştı! 3 Adımda Fiilimsiler serisinin tanıtım videosu.",
        youtubeUrl: "https://www.youtube.com/watch?v=qeL9oy8UTu0"
    }
];

// Her türlü YouTube linkinden (watch, youtu.be, shorts, embed) 11 haneli video ID'sini çıkarır
function extractYouTubeId(url) {
    if (!url) return "";
    const trimmed = url.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const match = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : "";
}

const videosGrid = document.getElementById('videosGrid');
const noVideoResults = document.getElementById('noVideoResults');
const videoFilterBtns = document.querySelectorAll('.vid-filter');
const videoModal = document.getElementById('videoModal');
const videoModalTitle = document.getElementById('videoModalTitle');
const videoModalGrade = document.getElementById('videoModalGrade');
const videoModalDesc = document.getElementById('videoModalDesc');
const videoModalPlayerWrap = document.getElementById('videoModalPlayerWrap');
const videoModalYoutubeBtn = document.getElementById('videoModalYoutubeBtn');
const closeVideoModalBtn = document.getElementById('closeVideoModalBtn');
const youtubeChannelLink = document.getElementById('youtubeChannelLink');

if (youtubeChannelLink && YOUTUBE_CHANNEL_URL) {
    youtubeChannelLink.href = YOUTUBE_CHANNEL_URL;
}

let currentVideoGrade = 'all';

function renderVideos() {
    if (!videosGrid) return;

    const filtered = videosData.filter(v => {
        if (currentVideoGrade === 'all') return true;
        return Array.isArray(v.grades) && v.grades.includes(currentVideoGrade);
    });

    if (filtered.length === 0) {
        videosGrid.innerHTML = '';
        if (noVideoResults) noVideoResults.classList.remove('hidden');
        return;
    }

    if (noVideoResults) noVideoResults.classList.add('hidden');

    videosGrid.innerHTML = filtered.map(v => {
        const ytId = extractYouTubeId(v.youtubeUrl);
        const thumbHtml = ytId
            ? `<img src="https://img.youtube.com/vi/${ytId}/hqdefault.jpg" alt="${v.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">`
            : `<div class="w-full h-full bg-gradient-to-br ${v.gradient} flex flex-col items-center justify-center p-4 text-white text-center relative">
                    <i class="ph-fill ph-youtube-logo text-4xl opacity-25 absolute top-3 right-3"></i>
                    <span class="text-[11px] font-bold uppercase tracking-widest opacity-90">${v.topic}</span>
                    <span class="text-sm font-extrabold mt-1 line-clamp-2 max-w-[90%]">${v.title}</span>
               </div>`;

        return `
        <div onclick="openVideoModal('${v.id}')" class="cursor-pointer group rounded-3xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 hover:border-rose-500/50 hover:shadow-xl hover:shadow-rose-500/10 transition-all duration-300 overflow-hidden flex flex-col justify-between">
            <div>
                <!-- 16:9 Kapak Görseli + Oynat Butonu -->
                <div class="relative aspect-video overflow-hidden bg-slate-900">
                    ${thumbHtml}
                    <div class="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center">
                        <div class="w-14 h-14 rounded-full bg-rose-600/95 text-white flex items-center justify-center shadow-lg shadow-rose-900/40 group-hover:scale-110 transition-transform">
                            <i class="ph-fill ph-play text-2xl ml-0.5"></i>
                        </div>
                    </div>
                    <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-950/75 text-white backdrop-blur-sm">
                        ${v.gradeLabel}
                    </span>
                    <span class="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-slate-950/80 text-white backdrop-blur-sm">
                        ${v.tag}
                    </span>
                </div>

                <!-- Kart İçeriği -->
                <div class="p-5">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">${v.topic}</span>
                    <h3 class="text-base font-bold text-slate-900 dark:text-white mt-1 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors line-clamp-2">
                        ${v.title}
                    </h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                        ${v.description}
                    </p>
                </div>
            </div>

            <!-- Kart Alt Satır -->
            <div class="px-5 pb-5 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs">
                <span class="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                    <i class="ph-bold ph-play-circle text-rose-500 text-base"></i>
                    Hemen İzle
                </span>
                <span class="font-bold text-rose-600 dark:text-rose-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    Dersi Aç <i class="ph-bold ph-arrow-right"></i>
                </span>
            </div>
        </div>
        `;
    }).join('');
}

window.openVideoModal = function(id) {
    const video = videosData.find(v => v.id === id);
    if (!video || !videoModal) return;

    const ytId = extractYouTubeId(video.youtubeUrl);

    if (videoModalTitle) videoModalTitle.innerText = video.title;
    if (videoModalGrade) videoModalGrade.innerText = `${video.gradeLabel} • ${video.topic}`;
    if (videoModalDesc) videoModalDesc.innerText = video.description;

    if (ytId) {
        videoModalPlayerWrap.innerHTML = `
            <iframe class="w-full h-full border-0"
                src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0"
                title="${video.title}"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
            </iframe>`;
        if (videoModalYoutubeBtn) {
            videoModalYoutubeBtn.href = `https://www.youtube.com/watch?v=${ytId}`;
            videoModalYoutubeBtn.classList.remove('hidden');
        }
    } else {
        videoModalPlayerWrap.innerHTML = `
            <div class="text-center p-8 max-w-md mx-auto text-slate-200">
                <div class="w-16 h-16 rounded-2xl bg-rose-600/20 border border-rose-500/40 text-rose-400 flex items-center justify-center mx-auto text-4xl mb-4">
                    <i class="ph-fill ph-youtube-logo"></i>
                </div>
                <h4 class="text-lg font-bold text-white">YouTube Linki Henüz Eklenmedi</h4>
                <p class="text-xs text-slate-400 mt-2 leading-relaxed">
                    Bu ders kartına kendi YouTube video bağlantınızı eklemek için <code class="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">app.js</code> dosyasındaki <code class="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">videosData</code> listesinde ilgili videonun <code class="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">youtubeUrl</code> alanına linki yapıştırmanız yeterlidir.
                </p>
            </div>`;
        if (videoModalYoutubeBtn) {
            videoModalYoutubeBtn.href = YOUTUBE_CHANNEL_URL;
        }
    }

    videoModal.classList.remove('hidden');
};

function closeVideoModal() {
    if (!videoModal) return;
    videoModal.classList.add('hidden');
    if (videoModalPlayerWrap) videoModalPlayerWrap.innerHTML = ''; // Videoyu ve sesi anında durdur
}

if (closeVideoModalBtn) {
    closeVideoModalBtn.addEventListener('click', closeVideoModal);
}
if (videoModal) {
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) closeVideoModal();
    });
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal && !videoModal.classList.contains('hidden')) {
        closeVideoModal();
    }
});

videoFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        videoFilterBtns.forEach(b => {
            b.classList.remove('active', 'bg-rose-600', 'text-white', 'shadow-sm', 'shadow-rose-600/30');
            b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
        });
        btn.classList.add('active', 'bg-rose-600', 'text-white', 'shadow-sm', 'shadow-rose-600/30');
        btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');

        currentVideoGrade = btn.dataset.grade;
        renderVideos();
    });
});

// Video galerisini başlat
renderVideos();
