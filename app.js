// ============================================================
// HALİT ÖĞRETMENLE TÜRKÇE — ANA UYGULAMA BETİĞİ (app.js)
// ============================================================

// 1. DERS MATERYALLERİ VERİTABANI
// NOT: Kendi dosyalarınızı eklemek için "fileUrl" alanına yol yazın (Örn: "dosyalar/fiilimsi-hazirlik.docx" veya Drive linki)
const materialsData = [
    {
        id: "turkce-01",
        title: "8. Sınıf LGS Fiilimsiler (Eylemsiler) Hazırlık Çalışması",
        category: "dil-bilgisi",
        categoryName: "Dil Bilgisi",
        grade: "8. Sınıf (LGS)",
        fileType: "Word (.docx)",
        fileSize: "72 KB",
        icon: "ph-file-doc",
        color: "text-[#9A6F0F] bg-[#FFF3D6] dark:bg-amber-950/40",
        description: "İsim-fiil, sıfat-fiil ve zarf-fiil ekleri, kalıcı isim tuzakları ve 8. sınıf fiilimsi hazırlık etkinlikleri.",
        fileUrl: "dosyalar/fiilimsi-hazirlik.docx"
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
        color: "text-rose-700 bg-rose-50 dark:bg-rose-950/40",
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
        color: "text-teal-700 bg-teal-50 dark:bg-teal-950/40",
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
        color: "text-indigo-700 bg-indigo-50 dark:bg-indigo-950/40",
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
        color: "text-[#9A6F0F] bg-[#FFF3D6] dark:bg-amber-950/40",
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
        color: "text-rose-700 bg-rose-50 dark:bg-rose-950/40",
        description: "Yarım bırakılmış sürükleyici olay örgüleri, betimleme ipuçları ve kelime kutucuklarıyla yazma şevki aşılayan etkinlik seti.",
        fileUrl: ""
    }
];

// 2. EĞİTİCİ OYUNLAR VERİTABANI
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
    },
    meydan: {
        title: "🏆 Türkçe Oyun Meydanı (4'ü 1 Arada Yarışma)",
        badge: "5. Sınıf • 2 Kişilik Akıllı Tahta Etkinlikleri",
        desc: "Kelime Avcıları, Hikâye Tamamlama, Kelime Zinciri ve Kelime Tamamlama etkinlikleriyle iki arkadaşın aynı ekranda yarışabildiği 4'ü 1 arada Türkçe oyun alanı.",
        url: "turkce-oyun-meydani.html",
        frameTitle: "Türkçe Oyun Meydanı — 4'ü 1 Arada Yarışma Ekranı"
    },
    fiilimsi: {
        title: "🏹 LGS Fiilimsi Avı",
        badge: "8. Sınıf • LGS Dil Bilgisi",
        desc: "Cümledeki vurgulanmış fiilimsinin türünü (isim-fiil, sıfat-fiil veya zarf-fiil) hızlıca tespit edip puan toplayabileceğiniz etkileşimli LGS hazırlık oyunu.",
        url: "lgs-fiilimsi-av-oyunu.html",
        frameTitle: "LGS Fiilimsi Avı — Oyun Ekranı"
    }
};

// 3. CANLI ARAMA İNDEKSİ (Videolar, Oyunlar, Materyaller, Araçlar, Kitaplar)
const siteSearchIndex = [
    // 14 Video Ders
    { type: "Video Ders", icon: "🎬", title: "Sıfatlar: Kelimelerin Makyaj Sanatçıları 🎧🎸🎵", keywords: "sıfatlar sıfat şarkı müzik dil bilgisi 6. sınıf", action: () => openSiteVideo('7DkSMW-FbSA', 'Sıfatlar: Kelimelerin Makyaj Sanatçıları 🎧🎸🎵', 'Hem eğlen hem öğren... Sıfatları müzikle ve eğlenceli örneklerle keşfedin.') },
    { type: "Video Ders", icon: "🎬", title: "Söz Sanatları — Buraya Bir BAKKT! 🎵🎶", keywords: "söz sanatları benzetme abartma kişileştirme konuşturma tezat bakkt şarkı", action: () => openSiteVideo('1ASLY4xZSG8', 'Söz Sanatları — Buraya Bir BAKKT! 🎵🎶', 'Eğlenceli Söz Sanatları BAKKT Şarkımız yayında.') },
    { type: "Video Ders", icon: "🎬", title: "Büyük Harflerin Şarkısı 🎵🎶🎵", keywords: "büyük harfler özel isimler yazım kuralları şarkı", action: () => openSiteVideo('K2EEjCOitLA', 'Büyük Harflerin Şarkısı 🎵🎶🎵', 'Büyük harfler ve özel isimlerin nasıl yazıldığını dinleyerek, eğlenerek öğrenmek çok kolay.') },
    { type: "Video Ders", icon: "🎬", title: "Kelime Görevleri: İyi Sözcüğü Örneği", keywords: "kelime görevleri sözcük türleri iyi isim sıfat zarf", action: () => openSiteVideo('T4dsCTPl7aM', 'Kelime Görevleri: İyi Sözcüğü Örneği', 'Kelimenin görevlerini iyi kelimesi ile anlayın.') },
    { type: "Video Ders", icon: "🎬", title: "KİTAP OKURSAM NE OLUR?", keywords: "kitap okuma faydası okuyan okumayan rehberlik", action: () => openSiteVideo('OaQnXnfeQJ8', 'KİTAP OKURSAM NE OLUR?', 'Niçin kitap okumalıyız, bize ne faydası var? Okuyan ve okumayan farkı ne?') },
    { type: "Video Ders", icon: "🎬", title: "İSİM Mİ FİİL Mİ?", keywords: "isim fiil eylem ad farkı dil bilgisi", action: () => openSiteVideo('LQgbciqRWQU', 'İSİM Mİ FİİL Mİ?', 'Bu videoyu izledikten sonra isim ve fiil farkını kolayca anlayacaksın.') },
    { type: "Video Ders", icon: "🎬", title: "Özet Nasıl Çıkarılır? (Örnekli)", keywords: "özet çıkarma paragraf ana fikir metin", action: () => openSiteVideo('eT8hUimAcJo', 'Özet Nasıl Çıkarılır? (Örnekli)', 'Daha çok ortaokul öğrencileri için hazırladığım örnekli özet çıkarma videosu.') },
    { type: "Video Ders", icon: "🎬", title: "Ek Fiil (Ek Eylem)", keywords: "ek fiil ek eylem 7. sınıf dil bilgisi", action: () => openSiteVideo('8kxnXXg7DKQ', 'Ek Fiil (Ek Eylem)', 'Ek Fiil (Ek Eylem) konu anlatımı ve pratik örnekler.') },
    { type: "Video Ders", icon: "🎬", title: "3 Adımda Fiilimsiler...", keywords: "fiilimsiler eylemsiler isim fiil sıfat fiil zarf fiil 8. sınıf lgs", action: () => openSiteVideo('GFlUEpneImc', '3 Adımda Fiilimsiler...', 'Bu videoda fiilimsileri 3 pratik adımda işliyoruz.') },
    { type: "Video Ders", icon: "🎬", title: "Sadece Meraklısına Çok Zor Yazım Yanlışı Soruları...", keywords: "yazım yanlışı kuralları zor sorular soru çözümü", action: () => openSiteVideo('37HiGFwOX70', 'Sadece Meraklısına Çok Zor Yazım Yanlışı Soruları...', 'Yazım yanlışı konusunda kendinize güveniyorsanız bu videoya bir göz atın.') },
    { type: "Video Ders", icon: "🎬", title: "De/da Eki ve Bağlacının Farkı", keywords: "de da eki bağlacı bağlaç yazım kuralları", action: () => openSiteVideo('0Kyd_AvLNx8', 'De/da Eki ve Bağlacının Farkı', 'Bu videoda de/da eki ve bağlacı hakkında bilgiler edineceksiniz.') },
    { type: "Video Ders", icon: "🎬", title: "Cümle Nedir? Ne Değildir?", keywords: "cümle nedir yargı yüklem temel", action: () => openSiteVideo('fygSIEkHCw0', 'Cümle Nedir? Ne Değildir?', 'İlkokul, ortaokul ve lise öğrencileri için Cümle Nedir Ne Değildir ders videosu.') },
    { type: "Video Ders", icon: "🎬", title: "Büyük Harflerin Şarkısı (Tanıtım)", keywords: "büyük harfler tanıtım şarkı", action: () => openSiteVideo('_Q3ZbMq8Oew', 'Büyük Harflerin Şarkısı (Tanıtım)', 'Büyük Harflerin Şarkısı ders videomuzun tanıtımı.') },
    { type: "Video Ders", icon: "🎬", title: "8. Sınıflar İçin 3 Adımda Fiilimsiler (Tanıtım)", keywords: "fiilimsiler 8. sınıf tanıtım", action: () => openSiteVideo('qeL9oy8UTu0', '8. Sınıflar İçin 3 Adımda Fiilimsiler (Tanıtım)', 'Fiilimsiler hiç bu kadar kolay olmamıştı! 3 Adımda Fiilimsiler tanıtımı.') },

    // 5 Eğitici Oyun
    { type: "Türkçe Oyunu", icon: "🎯", title: "Genel Anlamlı Kelimeler Macerası", keywords: "oyun genel özel anlamlı kelimeler sözcükte anlam 5 6 sınıf", action: () => { switchGame('genel'); scrollToSection('oyunlar'); } },
    { type: "Türkçe Oyunu", icon: "📖", title: "Özet Çıkarma Macerası — Hikâye Oyunu", keywords: "oyun özet çıkarma hikaye metin paragraf", action: () => { switchGame('ozet'); scrollToSection('oyunlar'); } },
    { type: "Türkçe Oyunu", icon: "🧩", title: "Boşluğu Doldur: Deyim & Atasözü Ustası", keywords: "oyun deyim atasözü boşluk doldur söz varlığı", action: () => { switchGame('deyim'); scrollToSection('oyunlar'); } },
    { type: "Türkçe Oyunu", icon: "🏆", title: "Türkçe Oyun Meydanı (4'ü 1 Arada Yarışma)", keywords: "oyun meydanı kelime avcıları hikaye tamamlama kelime zinciri kelime tamamlama 5. sınıf 2 kişilik yarışma", action: () => { switchGame('meydan'); scrollToSection('oyunlar'); } },
    { type: "Türkçe Oyunu", icon: "🏹", title: "LGS Fiilimsi Avı", keywords: "oyun fiilimsi eylemsi isim fiil sıfat fiil zarf fiil 8. sınıf lgs", action: () => { switchGame('fiilimsi'); scrollToSection('oyunlar'); } },

    // Dijital Araçlar & Portallar
    { type: "Öğretmen Kasası", icon: "🔒", title: "Öğretmen Özel (Parolalı Ders Oyunları ve Uygulama Kasası)", keywords: "öğretmen özel parola şifre harf rakam oyun yükle html uygulama ders kasası gizli", action: () => { window.location.href = 'ogretmen-ozel.html'; } },
    { type: "Gelişim Paneli", icon: "🚀", title: "5–7. Sınıf Gelişim ve Başarı Kontrol Paneli (Şifreli)", keywords: "5 6 7 sınıf kontrol paneli yazılı tarama görevler konu takibi şifreli öğrenci öğretmen", action: () => { window.location.href = 'ortaokul-kontrol-paneli.html'; } },
    { type: "Performans Paneli", icon: "📊", title: "LGS Deneme ve Soru Takip Kontrol Paneli (Şifreli)", keywords: "lgs 8. sınıf kontrol paneli deneme net puan soru takip grafik şifreli öğrenci öğretmen", action: () => { window.location.href = 'lgs-kontrol-paneli.html'; } },
    { type: "Akıllı Tahta Aracı", icon: "📲", title: "Tahtaya At (Telefondan Fotoğraf, PDF, Video Gönder)", keywords: "tahtaya at qr fotoğraf pdf video akıllı tahta telefon", action: () => { window.location.href = 'tahtaya-at.html'; } },
    { type: "Okuma Portalı", icon: "📚", title: "Okuma Yolculuğum (Öğrenci & Öğretmen Takip)", keywords: "okuma yolculuğum kitap rafı rozet takip hedef", action: () => scrollToSection('okuma-yolculugum') },
    { type: "Sınıf Aracı", icon: "🎯", title: "Rastgele Öğrenci Seçici (Sözlü & Tahta Çarkı)", keywords: "rastgele öğrenci seçici çark kura sınıf araçları", action: () => openClassTool('picker') },
    { type: "Sınıf Aracı", icon: "⏱️", title: "Okuma & Etkinlik Sayacı (Geri Sayım)", keywords: "sayaç kronometre süre okuma saati paragraf zamanlayıcı", action: () => openClassTool('timer') },
    { type: "Sınıf Aracı", icon: "👥", title: "Otomatik Grup Oluşturucu (Münazara / Etkinlik)", keywords: "grup yap oluşturucu münazara takım bölme", action: () => openClassTool('groups') },
    { type: "Sınıf Aracı", icon: "✨", title: "Günün Kelimesi & Deyimi Kartı", keywords: "günün kelimesi deyimi sözlük kelime dağarcığı deyimler", action: () => openClassTool('word') },
    { type: "Sınıf Aracı", icon: "📜", title: "Günün Atasözü Kartı", keywords: "günün atasözü atasözleri atasözü anlamı", action: () => openClassTool('proverb') },
    { type: "Portal", icon: "🟢", title: "ClassDojo'ya Git", keywords: "classdojo class dojo sınıf puanı veli", action: () => window.open('https://www.classdojo.com/tr-tr/', '_blank', 'noopener,noreferrer') },
    { type: "Portal", icon: "🔵", title: "EBA'ya Git", keywords: "eba eğitim bilişim ağı meb", action: () => window.open('https://eba.gov.tr/', '_blank', 'noopener,noreferrer') },
    { type: "Portal", icon: "🔴", title: "e-Okul'a Git", keywords: "e-okul eokul meb not devamsızlık", action: () => window.open('https://e-okul.meb.gov.tr/', '_blank', 'noopener,noreferrer') },

    // Materyaller (Dinamik eklenir)
    ...materialsData.map(m => ({
        type: "Çalışma Kağıdı",
        icon: "📄",
        title: m.title,
        keywords: `${m.categoryName} ${m.grade} ${m.description} ${m.fileType} indir pdf word çalışma kağıdı`,
        action: () => { scrollToSection('materyaller'); setTimeout(() => downloadMaterial(m.id), 450); }
    })),

    // Kitap Önerileri
    { type: "Kitap Önerisi", icon: "📕", title: "Küçük Prens — Antoine de Saint-Exupéry", keywords: "kitap küçük prens 5 6 sınıf okuma", action: () => scrollToSection('kitap-onerileri') },
    { type: "Kitap Önerisi", icon: "📗", title: "Kraliçeyi Kurtarmak — Vladimir Tumanov", keywords: "kitap kraliçeyi kurtarmak 6 7 sınıf okuma", action: () => scrollToSection('kitap-onerileri') },
    { type: "Kitap Önerisi", icon: "📙", title: "Şeker Portakalı — José Mauro de Vasconcelos", keywords: "kitap şeker portakalı zeze 7 8 sınıf okuma", action: () => scrollToSection('kitap-onerileri') },
    { type: "Kitap Önerisi", icon: "📘", title: "Yankılı Kayalar — Ahmet Yılmaz Boyunağa", keywords: "kitap yankılı kayalar 8 sınıf lgs okuma", action: () => scrollToSection('kitap-onerileri') }
];

// Türkçe karakter duyarsız normalize fonksiyonu
function trNorm(str) {
    return String(str || '').toLocaleLowerCase('tr').trim();
}

function searchSite(query) {
    const q = trNorm(query);
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return siteSearchIndex.filter(item => {
        const hay = trNorm(item.title + ' ' + item.keywords + ' ' + item.type);
        return tokens.every(t => hay.includes(t));
    });
}

window.scrollToSection = function(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// ============================================================
// 4. HERO CANLI ARAMA KUTUSU
// ============================================================
const heroSearchInput = document.getElementById('heroSearchInput');
const heroSearchDropdown = document.getElementById('heroSearchDropdown');
const heroSearchForm = document.getElementById('heroSearchForm');

let lastHeroResults = [];

function renderHeroSearchResults(q) {
    if (!heroSearchDropdown) return;
    if (!q || q.trim().length < 2) {
        heroSearchDropdown.classList.add('hidden');
        heroSearchDropdown.innerHTML = '';
        return;
    }

    lastHeroResults = searchSite(q);
    if (lastHeroResults.length === 0) {
        heroSearchDropdown.innerHTML = `
            <div class="p-4 text-center text-xs text-[#6F6862] dark:text-slate-400">
                "<strong>${q}</strong>" için eşleşen içerik bulunamadı. Farklı bir kelime deneyebilirsiniz (örn. <em>fiilimsiler</em>, <em>deyim</em>, <em>söz sanatları</em>).
            </div>`;
    } else {
        heroSearchDropdown.innerHTML = lastHeroResults.slice(0, 7).map((item, idx) => `
            <button type="button" onclick="triggerHeroResult(${idx})" class="w-full text-left px-4 py-3 hover:bg-[#FFF3D6]/70 dark:hover:bg-slate-700/70 flex items-center gap-3 border-b border-[#E4DED2]/60 dark:border-slate-700/60 last:border-0 transition-colors">
                <span class="text-xl shrink-0">${item.icon}</span>
                <div class="min-w-0 flex-1">
                    <div class="text-[10px] font-extrabold uppercase tracking-wider text-[#9A6F0F] dark:text-amber-400">${item.type}</div>
                    <div class="text-sm font-bold text-[#1A1815] dark:text-white truncate">${item.title}</div>
                </div>
                <i class="ph-bold ph-arrow-right text-[#9A6F0F] shrink-0"></i>
            </button>
        `).join('') + (lastHeroResults.length > 7 ? `<div class="px-4 py-2 text-[11px] text-center font-bold text-[#6F6862] bg-[#FBFAF7] dark:bg-slate-800">Toplam ${lastHeroResults.length} sonuç bulundu</div>` : '');
    }
    heroSearchDropdown.classList.remove('hidden');
}

window.triggerHeroResult = function(idx) {
    const item = lastHeroResults[idx];
    if (heroSearchDropdown) heroSearchDropdown.classList.add('hidden');
    if (item && typeof item.action === 'function') item.action();
};

window.quickSearch = function(term) {
    if (!heroSearchInput) return;
    heroSearchInput.value = term;
    heroSearchInput.focus();
    renderHeroSearchResults(term);
};

if (heroSearchInput) {
    heroSearchInput.addEventListener('input', (e) => renderHeroSearchResults(e.target.value));
    heroSearchInput.addEventListener('focus', (e) => {
        if (e.target.value.trim().length >= 2) renderHeroSearchResults(e.target.value);
    });
}
if (heroSearchForm) {
    heroSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (lastHeroResults.length > 0) {
            window.triggerHeroResult(0);
        } else if (heroSearchInput) {
            renderHeroSearchResults(heroSearchInput.value);
        }
    });
}
document.addEventListener('click', (e) => {
    if (heroSearchDropdown && !heroSearchDropdown.contains(e.target) && e.target !== heroSearchInput && !e.target.closest('[data-quick-search]')) {
        heroSearchDropdown.classList.add('hidden');
    }
});

// ============================================================
// 5. MATERYALLER FİLTRELEME VE İNDİRME
// ============================================================
const materialsGrid = document.getElementById('materialsGrid');
const filterButtons = document.querySelectorAll('.mat-filter');
const materialModal = document.getElementById('materialModal');
const modalMaterialTitle = document.getElementById('modalMaterialTitle');
const modalMaterialDesc = document.getElementById('modalMaterialDesc');
const closeMatModal = document.getElementById('closeMatModal');

let currentFilter = 'all';

function renderMaterials() {
    if (!materialsGrid) return;

    const filtered = materialsData.filter(item => currentFilter === 'all' || item.category === currentFilter);

    materialsGrid.innerHTML = filtered.map(item => `
        <div class="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-[#E4DED2] dark:border-slate-700 hover:border-[#C9962B] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
            <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                    <div class="w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                        <i class="ph-bold ${item.icon}"></i>
                    </div>
                    <span class="px-3 py-1 rounded-full text-[11px] font-extrabold bg-[#FFF3D6] dark:bg-amber-950/50 text-[#9A6F0F] dark:text-amber-300 border border-[#E0C989]/70 dark:border-amber-800/40">
                        ${item.grade}
                    </span>
                </div>

                <span class="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F0F] dark:text-amber-400">${item.categoryName}</span>
                <h3 class="text-base font-extrabold text-[#1A1815] dark:text-white mt-1 group-hover:text-[#9A6F0F] dark:group-hover:text-amber-400 transition-colors line-clamp-2">
                    ${item.title}
                </h3>
                <p class="text-xs text-[#6F6862] dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    ${item.description}
                </p>
            </div>

            <div class="mt-6 pt-4 border-t border-[#E4DED2]/70 dark:border-slate-700/60 flex items-center justify-between">
                <div class="text-[11px] text-[#6F6862] dark:text-slate-400 font-semibold flex items-center gap-2">
                    <span>${item.fileType}</span>
                    <span>•</span>
                    <span>${item.fileSize}</span>
                </div>

                ${item.fileUrl && item.fileUrl.trim() !== ''
                    ? `<a href="${encodeURI(item.fileUrl)}" ${item.fileUrl.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : 'download'} class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold transition-all shadow-sm">
                           <i class="ph-bold ph-download-simple"></i>
                           İndir
                       </a>`
                    : `<button onclick="downloadMaterial('${item.id}')" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#F6ECD4] dark:bg-amber-950/60 hover:bg-[#C9962B] text-[#9A6F0F] dark:text-amber-300 hover:text-white text-xs font-extrabold transition-all">
                           <i class="ph-bold ph-download-simple"></i>
                           İndir
                       </button>`
                }
            </div>
        </div>
    `).join('');
}

window.downloadMaterial = function(id) {
    const item = materialsData.find(m => m.id === id);
    if (!item) return;

    if (item.fileUrl && item.fileUrl.trim() !== '') {
        const a = document.createElement('a');
        a.href = encodeURI(item.fileUrl);
        a.download = item.fileUrl.split('/').pop() || 'calisma-materyali';
        if (item.fileUrl.startsWith('http')) a.target = '_blank';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
    }

    if (modalMaterialTitle) modalMaterialTitle.innerText = item.title;
    if (modalMaterialDesc) modalMaterialDesc.innerText = `Format: ${item.fileType} (${item.fileSize}) — Bu materyal için dosya henüz eklenmedi. Dosyanızı "dosyalar/" klasörüne atıp app.js içindeki "fileUrl" alanına adını yazarak hemen aktif edebilirsiniz.`;
    if (materialModal) materialModal.classList.remove('hidden');
};

if (closeMatModal) closeMatModal.addEventListener('click', () => materialModal.classList.add('hidden'));
if (materialModal) materialModal.addEventListener('click', (e) => { if (e.target === materialModal) materialModal.classList.add('hidden'); });

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
            b.classList.remove('active', 'bg-[#1A1815]', 'text-white', 'dark:bg-amber-600');
            b.classList.add('bg-white', 'dark:bg-slate-800', 'text-[#6F6862]', 'dark:text-slate-300');
        });
        btn.classList.add('active', 'bg-[#1A1815]', 'text-white', 'dark:bg-amber-600');
        btn.classList.remove('bg-white', 'dark:bg-slate-800', 'text-[#6F6862]', 'dark:text-slate-300');

        currentFilter = btn.dataset.filter;
        renderMaterials();
    });
});

// ============================================================
// 6. EĞİTİCİ OYUN SEÇİCİ
// ============================================================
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

    Object.keys(educationalGames).forEach(key => {
        const btn = document.getElementById('game-btn-' + key);
        if (!btn) return;
        const stat = btn.querySelector('.game-status-label');
        if (key === gameKey) {
            btn.className = "game-select-btn text-left p-5 rounded-2xl border-2 transition-all duration-300 border-[#C9962B] bg-[#FFFDF7] dark:bg-amber-950/40 shadow-md";
            if (stat) {
                stat.innerHTML = `<i class="ph-bold ph-play-circle text-base"></i> Aktif Oyun`;
                stat.className = "game-status-label text-xs font-extrabold text-[#9A6F0F] dark:text-amber-400 flex items-center gap-1";
            }
        } else {
            btn.className = "game-select-btn text-left p-5 rounded-2xl border-2 transition-all duration-300 border-[#E4DED2] dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#C9962B]";
            if (stat) {
                stat.innerHTML = `<i class="ph-bold ph-arrow-circle-right text-base"></i> Oynamak İçin Seç`;
                stat.className = "game-status-label text-xs font-bold text-[#6F6862] dark:text-slate-400 flex items-center gap-1";
            }
        }
    });
};

// ============================================================
// 7. DİJİTAL SINIF ARAÇLARI (SEÇİCİ, SAYAÇ, GRUP, GÜNÜN KELİMESİ)
// ============================================================
const dailyWordsPool = [
    { word: "Mütevazı", type: "Sözcük", meaning: "Alçak gönüllü, gösterişten uzak olan kimse.", example: "Büyük başarısına rağmen her zaman mütevazı bir tutum sergiledi." },
    { word: "İhtimam", type: "Sözcük", meaning: "Bir işe gösterilen özen, dikkat ve titizlik.", example: "Defterini büyük bir ihtimamla süsleyip düzenlemişti." },
    { word: "Etekleri zil çalmak", type: "Deyim", meaning: "Çok sevinmek, coşkuyla heyecanlanmak.", example: "Yarışmada birinci olduğunu duyunca etekleri zil çaldı." },
    { word: "Kılı kırk yarmak", type: "Deyim", meaning: "Bir işi en ince ayrıntısına kadar titizlikle incelemek.", example: "Şiirini dergiye göndermeden önce kılı kırk yararak gözden geçirdi." },
    { word: "Ahenk", type: "Sözcük", meaning: "Uyum, düzen ve ses bütünlüğü.", example: "Şairin dizelerindeki ahenk tüm sınıfı etkiledi." },
    { word: "Göz kulak olmak", type: "Deyim", meaning: "Bakmak, korumak, gözetmek.", example: "Kütüphanedeki yeni kitaplara nöbetçi öğrenciler göz kulak oldu." },
    { word: "Münazara", type: "Sözcük", meaning: "İki grubun bir konu üzerinde karşılıklı tezlerini kanıtlarla savunduğu tartışma.", example: "Cuma günü 7. sınıflar arasında harika bir münazara düzenledik." },
    { word: "İğneyle kuyu kazmak", type: "Deyim", meaning: "Çok zor ve yavaş ilerleyen bir işi büyük sabırla yapmaya çalışmak.", example: "Bu kadar uzun metni tek tek çözümlemek adeta iğneyle kuyu kazmaktı." },
    { word: "Sürükleyici", type: "Sözcük", meaning: "Okuyucunun ilgisini baştan sona canlı tutan, elden bırakılamayan.", example: "Öylesine sürükleyici bir romandı ki bir haftada bitirdim." },
    { word: "İncir çekirdeğini doldurmamak", type: "Deyim", meaning: "Çok önemsiz, değersiz ve küçük bir konu olmak.", example: "İncir çekirdeğini doldurmayacak bir sebeple tartışmaya gerek yok." },
    ...(Array.isArray(window.DEYIMLER_DATA) ? window.DEYIMLER_DATA.map(([word, meaning]) => ({ word, type: "Deyim", meaning })) : [])
];

const dailyProverbsPool = Array.isArray(window.ATASOZLERI_DATA)
    ? window.ATASOZLERI_DATA.map(([word, meaning]) => ({ word, type: "Atasözü", meaning }))
    : [];

let currentWordIdx = new Date().getDate() % dailyWordsPool.length;
let currentProverbIdx = dailyProverbsPool.length ? (new Date().getDate() % dailyProverbsPool.length) : 0;
let wordFilterType = 'all';
let timerInterval = null;
let timerRemaining = 15 * 60;
let timerRunning = false;
let pickedStudents = new Set();

const classToolModal = document.getElementById('classToolModal');
const classToolTitle = document.getElementById('classToolTitle');
const classToolBody = document.getElementById('classToolBody');

function playSoftBell() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.2);
    } catch (e) {}
}

function getSavedClassList() {
    return localStorage.getItem('halit_sinif_listesi') || "Ahmet\nAyşe\nBurak\nDefne\nEce\nEmir\nElif\nKerem\nMehmet\nNehir\nÖmer\nZeynep";
}

function saveClassList(val) {
    localStorage.setItem('halit_sinif_listesi', val);
}

window.openClassTool = function(tool) {
    if (!classToolModal || !classToolBody) return;
    clearInterval(timerInterval);
    timerRunning = false;

    if (tool === 'picker') {
        classToolTitle.textContent = "🎯 Rastgele Öğrenci Seçici";
        classToolBody.innerHTML = `
            <div class="space-y-4">
                <div id="pickerDisplay" class="p-8 rounded-2xl bg-[#FFFDF7] dark:bg-slate-800 border-2 border-[#E0C989] dark:border-amber-700/60 text-center">
                    <div class="text-xs font-extrabold uppercase tracking-wider text-[#9A6F0F] dark:text-amber-400">Seçilen Öğrenci</div>
                    <div id="pickerWinner" class="text-3xl sm:text-4xl font-black text-[#1A1815] dark:text-white mt-2">Hazır!</div>
                    <div id="pickerRemainingInfo" class="text-xs text-[#6F6862] dark:text-slate-400 mt-2">Aşağıdaki listeden rastgele seçim yapılır</div>
                </div>
                <div class="flex flex-wrap gap-2">
                    <button onclick="runStudentPicker()" class="flex-1 py-3 px-5 rounded-xl bg-[#C9962B] hover:bg-[#9A6F0F] text-white font-extrabold text-sm transition-colors shadow-sm">
                        🎲 Rastgele Seç
                    </button>
                    <button onclick="resetPickedStudents()" class="py-3 px-4 rounded-xl bg-[#F6ECD4] dark:bg-slate-800 hover:bg-[#EADBB5] text-[#1A1815] dark:text-slate-200 font-bold text-xs transition-colors">
                        Sıfırla
                    </button>
                </div>
                <div>
                    <label class="block text-xs font-extrabold text-[#6F6862] dark:text-slate-400 mb-1">Sınıf Listesi (Her satıra bir isim — otomatik kaydedilir)</label>
                    <textarea id="pickerListInput" rows="5" oninput="savePickerList(this.value)" class="w-full p-3 rounded-xl bg-[#FBFAF7] dark:bg-slate-800 border border-[#E4DED2] dark:border-slate-700 text-sm focus:border-[#C9962B] focus:outline-none">${getSavedClassList()}</textarea>
                </div>
            </div>`;
    } else if (tool === 'timer') {
        classToolTitle.textContent = "⏱️ Okuma & Etkinlik Sayacı";
        timerRemaining = 15 * 60;
        classToolBody.innerHTML = `
            <div class="space-y-5 text-center">
                <div class="flex flex-wrap justify-center gap-2">
                    <button onclick="setClassTimer(5)" class="px-3.5 py-2 rounded-xl bg-[#F6ECD4] dark:bg-slate-800 hover:bg-[#EADBB5] text-xs font-extrabold text-[#1A1815] dark:text-slate-200">5 dk</button>
                    <button onclick="setClassTimer(10)" class="px-3.5 py-2 rounded-xl bg-[#F6ECD4] dark:bg-slate-800 hover:bg-[#EADBB5] text-xs font-extrabold text-[#1A1815] dark:text-slate-200">10 dk</button>
                    <button onclick="setClassTimer(15)" class="px-3.5 py-2 rounded-xl bg-[#FFF3D6] dark:bg-amber-950/60 border border-[#C9962B] text-xs font-extrabold text-[#9A6F0F] dark:text-amber-300">15 dk Okuma</button>
                    <button onclick="setClassTimer(20)" class="px-3.5 py-2 rounded-xl bg-[#F6ECD4] dark:bg-slate-800 hover:bg-[#EADBB5] text-xs font-extrabold text-[#1A1815] dark:text-slate-200">20 dk Paragraf</button>
                    <button onclick="setClassTimer(40)" class="px-3.5 py-2 rounded-xl bg-[#F6ECD4] dark:bg-slate-800 hover:bg-[#EADBB5] text-xs font-extrabold text-[#1A1815] dark:text-slate-200">40 dk Ders</button>
                </div>
                <div class="py-8 px-6 rounded-3xl bg-[#1A1815] text-[#FBFAF7] shadow-inner">
                    <div id="timerClockDisplay" class="text-6xl sm:text-7xl font-black font-mono tracking-wider">15:00</div>
                    <div id="timerStatusLabel" class="text-xs text-[#E0C989] font-bold mt-2">Başlamak için Başlat'a dokunun</div>
                </div>
                <div class="flex items-center justify-center gap-3">
                    <button id="timerStartBtn" onclick="toggleClassTimer()" class="px-8 py-3.5 rounded-2xl bg-[#C9962B] hover:bg-[#9A6F0F] text-white font-extrabold text-sm transition-colors shadow-md">▶ Başlat</button>
                    <button onclick="resetClassTimer()" class="px-5 py-3.5 rounded-2xl bg-[#F6ECD4] dark:bg-slate-800 hover:bg-[#EADBB5] text-[#1A1815] dark:text-slate-200 font-extrabold text-sm transition-colors">↺ Sıfırla</button>
                </div>
            </div>`;
    } else if (tool === 'groups') {
        classToolTitle.textContent = "👥 Münazara & Etkinlik Grup Oluşturucu";
        classToolBody.innerHTML = `
            <div class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                    <div class="sm:col-span-2">
                        <label class="block text-xs font-extrabold text-[#6F6862] dark:text-slate-400 mb-1">Kaç gruba bölünsün?</label>
                        <select id="groupCountSelect" class="w-full px-3.5 py-2.5 rounded-xl bg-[#FBFAF7] dark:bg-slate-800 border border-[#E4DED2] dark:border-slate-700 text-sm font-bold">
                            <option value="2">2 Grup (Münazara İçin İdeal)</option>
                            <option value="3" selected>3 Grup</option>
                            <option value="4">4 Grup</option>
                            <option value="5">5 Grup</option>
                            <option value="6">6 Grup</option>
                        </select>
                    </div>
                    <button onclick="generateClassGroups()" class="py-2.5 px-4 rounded-xl bg-[#C9962B] hover:bg-[#9A6F0F] text-white font-extrabold text-sm transition-colors">
                        Grupları Dağıt
                    </button>
                </div>
                <div>
                    <label class="block text-xs font-extrabold text-[#6F6862] dark:text-slate-400 mb-1">Öğrenci Listesi (Her satıra bir isim)</label>
                    <textarea id="groupListInput" rows="4" oninput="savePickerList(this.value)" class="w-full p-3 rounded-xl bg-[#FBFAF7] dark:bg-slate-800 border border-[#E4DED2] dark:border-slate-700 text-sm focus:border-[#C9962B] focus:outline-none">${getSavedClassList()}</textarea>
                </div>
                <div id="groupsResultGrid" class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"></div>
            </div>`;
        setTimeout(window.generateClassGroups, 50);
    } else if (tool === 'word') {
        classToolTitle.textContent = "✨ Günün Kelimesi & Deyimi";
        renderDailyWordCard();
    } else if (tool === 'proverb') {
        classToolTitle.textContent = "📜 Günün Atasözü";
        renderDailyProverbCard();
    }

    classToolModal.classList.remove('hidden');
};

window.closeClassTool = function() {
    if (classToolModal) classToolModal.classList.add('hidden');
    clearInterval(timerInterval);
    timerRunning = false;
};

window.savePickerList = function(val) { saveClassList(val); };

window.resetPickedStudents = function() {
    pickedStudents.clear();
    const w = document.getElementById('pickerWinner');
    const info = document.getElementById('pickerRemainingInfo');
    if (w) w.textContent = 'Liste Sıfırlandı';
    if (info) info.textContent = 'Tüm öğrenciler yeniden seçilebilir';
};

window.runStudentPicker = function() {
    const raw = (document.getElementById('pickerListInput')?.value || '').split('\n').map(s => s.trim()).filter(Boolean);
    if (raw.length === 0) return;
    let pool = raw.filter(name => !pickedStudents.has(name));
    if (pool.length === 0) {
        pickedStudents.clear();
        pool = raw;
    }
    const winnerEl = document.getElementById('pickerWinner');
    const infoEl = document.getElementById('pickerRemainingInfo');
    let ticks = 0;
    const anim = setInterval(() => {
        winnerEl.textContent = pool[Math.floor(Math.random() * pool.length)];
        ticks++;
        if (ticks >= 12) {
            clearInterval(anim);
            const chosen = pool[Math.floor(Math.random() * pool.length)];
            pickedStudents.add(chosen);
            winnerEl.textContent = "🌟 " + chosen;
            infoEl.textContent = `Kalan öğrenci: ${raw.length - pickedStudents.size} / ${raw.length}`;
            playSoftBell();
        }
    }, 65);
};

function formatTimerClock(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

let timerBaseMinutes = 15;
window.setClassTimer = function(mins) {
    clearInterval(timerInterval);
    timerRunning = false;
    timerBaseMinutes = mins;
    timerRemaining = mins * 60;
    const disp = document.getElementById('timerClockDisplay');
    const btn = document.getElementById('timerStartBtn');
    const lbl = document.getElementById('timerStatusLabel');
    if (disp) disp.textContent = formatTimerClock(timerRemaining);
    if (btn) btn.textContent = '▶ Başlat';
    if (lbl) lbl.textContent = mins + ' dakikalık süre ayarlandı';
};

window.toggleClassTimer = function() {
    const btn = document.getElementById('timerStartBtn');
    const disp = document.getElementById('timerClockDisplay');
    const lbl = document.getElementById('timerStatusLabel');
    if (timerRunning) {
        clearInterval(timerInterval);
        timerRunning = false;
        if (btn) btn.textContent = '▶ Devam Et';
        if (lbl) lbl.textContent = 'Duraklatıldı';
    } else {
        if (timerRemaining <= 0) timerRemaining = timerBaseMinutes * 60;
        timerRunning = true;
        if (btn) btn.textContent = '⏸ Duraklat';
        if (lbl) lbl.textContent = 'Süre işliyor...';
        timerInterval = setInterval(() => {
            timerRemaining--;
            if (disp) disp.textContent = formatTimerClock(Math.max(0, timerRemaining));
            if (timerRemaining <= 0) {
                clearInterval(timerInterval);
                timerRunning = false;
                if (btn) btn.textContent = '▶ Başlat';
                if (lbl) lbl.textContent = '🔔 Süre doldu!';
                playSoftBell();
            }
        }, 1000);
    }
};

window.resetClassTimer = function() { window.setClassTimer(timerBaseMinutes); };

window.generateClassGroups = function() {
    const raw = (document.getElementById('groupListInput')?.value || '').split('\n').map(s => s.trim()).filter(Boolean);
    const count = parseInt(document.getElementById('groupCountSelect')?.value || '3', 10);
    const grid = document.getElementById('groupsResultGrid');
    if (!grid || raw.length === 0) return;

    const shuffled = raw.slice().sort(() => Math.random() - 0.5);
    const groups = Array.from({ length: count }, () => []);
    shuffled.forEach((name, idx) => groups[idx % count].push(name));

    grid.innerHTML = groups.map((members, i) => `
        <div class="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-slate-800 border border-[#E0C989] dark:border-slate-700">
            <div class="text-xs font-black uppercase tracking-wider text-[#9A6F0F] dark:text-amber-400 mb-2">${i + 1}. Grup (${members.length} kişi)</div>
            <ul class="space-y-1 text-sm font-bold text-[#1A1815] dark:text-white">
                ${members.map(m => `<li>• ${m}</li>`).join('')}
            </ul>
        </div>
    `).join('');
};

function getFilteredWordsPool() {
    if (wordFilterType === 'all') return dailyWordsPool;
    return dailyWordsPool.filter(x => x.type === wordFilterType);
}

window.setWordFilterType = function(t) {
    wordFilterType = t;
    currentWordIdx = 0;
    window.renderDailyWordCard();
};

window.renderDailyWordCard = function() {
    const pool = getFilteredWordsPool();
    if (!pool.length) return;
    if (currentWordIdx >= pool.length) currentWordIdx = 0;
    const item = pool[currentWordIdx];
    const exHtml = item.example ? `<div class="mt-4 p-3.5 rounded-2xl bg-[#F6ECD4]/70 dark:bg-slate-900 text-xs sm:text-sm text-[#6F6862] dark:text-slate-300 italic">“${item.example}”</div>` : '';
    classToolBody.innerHTML = `
        <div class="space-y-4 text-center">
            <div class="flex flex-wrap justify-center gap-1.5">
                <button onclick="setWordFilterType('all')" class="px-3 py-1 rounded-full text-xs font-extrabold ${wordFilterType==='all' ? 'bg-[#1A1815] dark:bg-amber-600 text-white' : 'bg-[#F6ECD4] dark:bg-slate-800 text-[#6F6862] dark:text-slate-300'}">Tümü (${dailyWordsPool.length})</button>
                <button onclick="setWordFilterType('Sözcük')" class="px-3 py-1 rounded-full text-xs font-extrabold ${wordFilterType==='Sözcük' ? 'bg-[#1A1815] dark:bg-amber-600 text-white' : 'bg-[#F6ECD4] dark:bg-slate-800 text-[#6F6862] dark:text-slate-300'}">Sözcükler</button>
                <button onclick="setWordFilterType('Deyim')" class="px-3 py-1 rounded-full text-xs font-extrabold ${wordFilterType==='Deyim' ? 'bg-[#1A1815] dark:bg-amber-600 text-white' : 'bg-[#F6ECD4] dark:bg-slate-800 text-[#6F6862] dark:text-slate-300'}">Deyimler (${dailyWordsPool.filter(x=>x.type==='Deyim').length})</button>
            </div>
            <div class="p-7 rounded-3xl bg-[#FFFDF7] dark:bg-slate-800 border-2 border-[#E0C989] dark:border-amber-700/60">
                <span class="inline-block px-3 py-1 rounded-full bg-[#FFF3D6] dark:bg-amber-950/60 text-[#9A6F0F] dark:text-amber-300 text-xs font-extrabold uppercase">${item.type} • ${currentWordIdx + 1}/${pool.length}</span>
                <h4 class="text-2xl sm:text-3xl font-black text-[#1A1815] dark:text-white mt-3">${item.word}</h4>
                <p class="text-sm sm:text-base text-[#1A1815] dark:text-slate-200 font-semibold mt-3 leading-relaxed">${item.meaning}</p>
                ${exHtml}
            </div>
            <div class="flex flex-wrap justify-center gap-2">
                <button onclick="randomDailyWord()" class="px-5 py-3 rounded-2xl bg-[#C9962B] hover:bg-[#9A6F0F] text-white font-extrabold text-sm transition-colors inline-flex items-center gap-2">
                    <i class="ph-bold ph-shuffle"></i> Rastgele Getir
                </button>
                <button onclick="nextDailyWord()" class="px-5 py-3 rounded-2xl bg-[#1A1815] hover:bg-[#9A6F0F] text-white font-extrabold text-sm transition-colors inline-flex items-center gap-2">
                    Sıradaki →
                </button>
            </div>
        </div>`;
};

window.nextDailyWord = function() {
    const pool = getFilteredWordsPool();
    if (!pool.length) return;
    currentWordIdx = (currentWordIdx + 1) % pool.length;
    window.renderDailyWordCard();
};

window.randomDailyWord = function() {
    const pool = getFilteredWordsPool();
    if (!pool.length) return;
    currentWordIdx = Math.floor(Math.random() * pool.length);
    window.renderDailyWordCard();
};

window.renderDailyProverbCard = function() {
    if (!dailyProverbsPool.length) return;
    if (currentProverbIdx >= dailyProverbsPool.length) currentProverbIdx = 0;
    const item = dailyProverbsPool[currentProverbIdx];
    classToolBody.innerHTML = `
        <div class="space-y-4 text-center">
            <div class="p-7 rounded-3xl bg-[#FFFDF7] dark:bg-slate-800 border-2 border-[#E0C989] dark:border-amber-700/60">
                <span class="inline-block px-3 py-1 rounded-full bg-[#FFF3D6] dark:bg-amber-950/60 text-[#9A6F0F] dark:text-amber-300 text-xs font-extrabold uppercase">Atasözü • ${currentProverbIdx + 1}/${dailyProverbsPool.length}</span>
                <h4 class="text-2xl sm:text-3xl font-black text-[#1A1815] dark:text-white mt-3 leading-snug">${item.word}</h4>
                <p class="text-sm sm:text-base text-[#1A1815] dark:text-slate-200 font-semibold mt-3 leading-relaxed">${item.meaning}</p>
            </div>
            <div class="flex flex-wrap justify-center gap-2">
                <button onclick="randomDailyProverb()" class="px-5 py-3 rounded-2xl bg-[#C9962B] hover:bg-[#9A6F0F] text-white font-extrabold text-sm transition-colors inline-flex items-center gap-2">
                    <i class="ph-bold ph-shuffle"></i> Rastgele Atasözü
                </button>
                <button onclick="nextDailyProverb()" class="px-5 py-3 rounded-2xl bg-[#1A1815] hover:bg-[#9A6F0F] text-white font-extrabold text-sm transition-colors inline-flex items-center gap-2">
                    Sıradaki →
                </button>
            </div>
        </div>`;
};

window.nextDailyProverb = function() {
    if (!dailyProverbsPool.length) return;
    currentProverbIdx = (currentProverbIdx + 1) % dailyProverbsPool.length;
    window.renderDailyProverbCard();
};

window.randomDailyProverb = function() {
    if (!dailyProverbsPool.length) return;
    currentProverbIdx = Math.floor(Math.random() * dailyProverbsPool.length);
    window.renderDailyProverbCard();
};

if (classToolModal) {
    classToolModal.addEventListener('click', (e) => {
        if (e.target === classToolModal) window.closeClassTool();
    });
}

// ============================================================
// 8. SAĞ ALT KÖŞE MASKOT ASİSTAN (BİLGE BAYKUŞ)
// ============================================================
const owlBtn = document.getElementById('owlBtn');
const owlBubble = document.getElementById('owlBubble');
const owlChat = document.getElementById('owlChat');
const owlInput = document.getElementById('owlInput');
const owlResults = document.getElementById('owlResults');

let lastOwlResults = [];

window.toggleOwlChat = function(forceOpen) {
    if (!owlChat) return;
    const isHidden = owlChat.classList.contains('hidden');
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : isHidden;

    if (shouldOpen) {
        owlChat.classList.remove('hidden');
        if (owlBubble) owlBubble.classList.add('hidden');
        if (owlInput) setTimeout(() => owlInput.focus(), 100);
    } else {
        owlChat.classList.add('hidden');
    }
};

window.owlQuickAsk = function(term) {
    if (!owlInput) return;
    owlInput.value = term;
    runOwlSearch(term);
};

function runOwlSearch(q) {
    if (!owlResults) return;
    if (!q || !q.trim()) {
        owlResults.innerHTML = `<div class="text-xs text-[#6F6862] dark:text-slate-400 p-2">Aramak istediğiniz konuyu yazın ya da yukarıdaki önerilerden birine dokunun!</div>`;
        return;
    }
    lastOwlResults = searchSite(q);
    if (lastOwlResults.length === 0) {
        owlResults.innerHTML = `<div class="text-xs text-[#6F6862] dark:text-slate-400 p-3 text-center">Bunu bulamadım 🤔 <strong>fiilimsiler</strong>, <strong>deyim</strong>, <strong>söz sanatları</strong> veya <strong>sayaç</strong> yazmayı deneyebilirsin!</div>`;
        return;
    }
    owlResults.innerHTML = lastOwlResults.slice(0, 6).map((item, idx) => `
        <button type="button" onclick="triggerOwlResult(${idx})" class="w-full text-left p-2.5 rounded-xl bg-[#FFFDF7] dark:bg-slate-800 hover:bg-[#FFF3D6] dark:hover:bg-slate-700 border border-[#E4DED2] dark:border-slate-700 flex items-center gap-2.5 transition-colors">
            <span class="text-lg shrink-0">${item.icon}</span>
            <div class="min-w-0 flex-1">
                <div class="text-[10px] font-extrabold text-[#9A6F0F] dark:text-amber-400 uppercase">${item.type}</div>
                <div class="text-xs font-bold text-[#1A1815] dark:text-white truncate">${item.title}</div>
            </div>
            <i class="ph-bold ph-arrow-right text-xs text-[#9A6F0F]"></i>
        </button>
    `).join('');
}

window.triggerOwlResult = function(idx) {
    const item = lastOwlResults[idx];
    window.toggleOwlChat(false);
    if (item && typeof item.action === 'function') item.action();
};

if (owlInput) {
    owlInput.addEventListener('input', (e) => runOwlSearch(e.target.value));
}
const owlForm = document.getElementById('owlForm');
if (owlForm) {
    owlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (lastOwlResults.length > 0) window.triggerOwlResult(0);
    });
}

// Karşılama balonunu 7 saniye sonra nazikçe gizle
if (owlBubble) {
    setTimeout(() => {
        owlBubble.classList.add('opacity-0', 'pointer-events-none');
        setTimeout(() => owlBubble.classList.add('hidden'), 400);
    }, 7500);
}

// ============================================================
// 9. ÜST MENÜ "DAHA FAZLA" AÇILIR MENÜ + MOBİL MENÜ + TEMA + FORM
// ============================================================
const moreMenuBtn = document.getElementById('moreMenuBtn');
const moreMenuDropdown = document.getElementById('moreMenuDropdown');
if (moreMenuBtn && moreMenuDropdown) {
    moreMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        moreMenuDropdown.classList.toggle('hidden');
    });
    document.addEventListener('click', (e) => {
        if (!moreMenuDropdown.contains(e.target) && e.target !== moreMenuBtn) {
            moreMenuDropdown.classList.add('hidden');
        }
    });
    moreMenuDropdown.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => moreMenuDropdown.classList.add('hidden'));
    });
}

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));
}

// Koyu / Açık Tema (Varsayılan: Sıcak Kağıt Açık Tema)
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function initTheme() {
    const savedTheme = localStorage.getItem('theme_paper');
    if (savedTheme === 'dark') {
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
        localStorage.setItem('theme_paper', isDark ? 'dark' : 'light');
        if (themeIcon) themeIcon.classList.replace(isDark ? 'ph-moon' : 'ph-sun', isDark ? 'ph-sun' : 'ph-moon');
    });
}

// İletişim Formu
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formSuccess.classList.remove('hidden');
        contactForm.reset();
        setTimeout(() => formSuccess.classList.add('hidden'), 5000);
    });
}

// ESC ile açık modalları kapat
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (classToolModal && !classToolModal.classList.contains('hidden')) window.closeClassTool();
        if (owlChat && !owlChat.classList.contains('hidden')) window.toggleOwlChat(false);
    }
});

// Başlat
initTheme();
renderMaterials();
