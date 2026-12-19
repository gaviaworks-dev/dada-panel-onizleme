/* ÜRETİLMİŞ DOSYA — elle değiştirme. Kaynak: moduller.json + veri/panel.json · araclar/menu_yaz.py */
window.PANEL = {
 "proje_adi": "Dada Diet",
 "menu": {
  "katlanir": true,
  "etkin_grup_acik": true,
  "durumu_hatirla": true,
  "daraltma": "ikon"
 },
 "roller": {
  "super": {
   "ad": "Yönetici",
   "izin_gruplari": [
    "*"
   ]
  },
  "gyy": {
   "ad": "İçerik Editörü",
   "izin_gruplari": [
    "icerik",
    "saglik",
    "program",
    "yorum",
    "rapor",
    "sosyal",
    "bulten-push",
    "uye",
    "site"
   ]
  },
  "editor": {
   "ad": "Editör",
   "izin_gruplari": [
    "icerik",
    "saglik",
    "program",
    "yorum"
   ]
  },
  "kat-ed": {
   "ad": "Klinik Editör",
   "izin_gruplari": [
    "icerik",
    "saglik"
   ]
  },
  "sosyal": {
   "ad": "Sosyal Medya Uzmanı",
   "izin_gruplari": [
    "sosyal",
    "bulten-push"
   ]
  },
  "satis": {
   "ad": "Diyetisyen Sorumlusu",
   "izin_gruplari": [
    "diyetisyen",
    "satis",
    "rapor"
   ]
  },
  "destek": {
   "ad": "Destek",
   "izin_gruplari": [
    "uye",
    "destek"
   ]
  },
  "finans": {
   "ad": "Finans",
   "izin_gruplari": [
    "satis",
    "finans",
    "rapor"
   ]
  },
  "analist": {
   "ad": "Salt Okur",
   "izin_gruplari": [
    "rapor"
   ]
  }
 },
 "rol_degistirici": [
  "super",
  "editor",
  "destek"
 ],
 "etkilesim": {
  "satir": "sayfa",
  "kucuk_tanim": "cekmece",
  "onay": "pencere"
 },
 "personalar": {
  "satis": {
   "ad": "Selin Aksoy",
   "bas_harf": "SA",
   "unvan": "Diyetisyen Sorumlusu",
   "eposta": "selin.aksoy@dadadiet.ornek"
  },
  "destek": {
   "ad": "Melis Karaca",
   "bas_harf": "MK",
   "unvan": "Destek",
   "eposta": "melis.karaca@dadadiet.ornek"
  },
  "finans": {
   "ad": "Levent Sarı",
   "bas_harf": "LS",
   "unvan": "Finans",
   "eposta": "levent.sari@dadadiet.ornek"
  },
  "super": {
   "ad": "Selin Aydemir",
   "bas_harf": "SA",
   "unvan": "Yönetici",
   "eposta": "selin.aydemir@dadadiet.ornek"
  },
  "gyy": {
   "ad": "Ayşe Yıldız",
   "bas_harf": "AY",
   "unvan": "İçerik Editörü",
   "eposta": "ayse.yildiz@dadadiet.ornek"
  },
  "editor": {
   "ad": "Mehmet Koçak",
   "bas_harf": "MK",
   "unvan": "Editör",
   "eposta": "mehmet.kocak@dadadiet.ornek"
  },
  "kat-ed": {
   "ad": "Burak Tan",
   "bas_harf": "BT",
   "unvan": "Klinik Editör",
   "eposta": "burak.tan@dadadiet.ornek"
  },
  "sosyal": {
   "ad": "Ece Demirel",
   "bas_harf": "ED",
   "unvan": "Sosyal Medya Uzmanı",
   "eposta": "ece.demirel@dadadiet.ornek"
  },
  "analist": {
   "ad": "Kerem Aksoy",
   "bas_harf": "KA",
   "unvan": "Salt Okur",
   "eposta": "kerem.aksoy@dadadiet.ornek"
  }
 },
 "medya": {},
 "sayfalar": {
  "kontrol-paneli.ana": {
   "baslik": "Genel Bakış",
   "ikon": "fa-gauge-high",
   "modul_ad": "Genel Bakış",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "satis",
    "destek",
    "finans",
    "analist"
   ]
  },
  "saglik.hesaplayicilar": {
   "baslik": "Hesaplayıcılar",
   "ikon": "fa-calculator",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.hesaplayici-form-metinleri": {
   "baslik": "Form Metinleri",
   "ikon": "fa-calculator",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.hesaplayicilar-n-duzenle": {
   "baslik": "Hesaplayıcılar · Düzenle",
   "ikon": "fa-calculator",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.hesaplayicilar-yeni": {
   "baslik": "Hesaplayıcılar · Yeni Kayıt",
   "ikon": "fa-calculator",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.testler": {
   "baslik": "Sağlık Testleri",
   "ikon": "fa-clipboard-question",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.testler-n-duzenle": {
   "baslik": "Beslenme Testleri · Düzenle",
   "ikon": "fa-clipboard-question",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.testler-yeni": {
   "baslik": "Beslenme Testleri · Yeni Kayıt",
   "ikon": "fa-clipboard-question",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.akilli-tabak": {
   "baslik": "Akıllı Tabak ve Değişim",
   "ikon": "fa-plate-wheat",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.aralikli-oruc": {
   "baslik": "Aralıklı Oruç Rehberi",
   "ikon": "fa-plate-wheat",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.akilli-tabak-n-duzenle": {
   "baslik": "Akıllı Tabak · Düzenle",
   "ikon": "fa-plate-wheat",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.akilli-tabak-ayarlari": {
   "baslik": "Akıllı Tabak Ayarları",
   "ikon": "fa-plate-wheat",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.akilli-tabak-muadil": {
   "baslik": "Muadil kuralları",
   "ikon": "fa-plate-wheat",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.akilli-tabak-muadil-n-duzenle": {
   "baslik": "Kuralı düzenle",
   "ikon": "fa-plate-wheat",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.akilli-tabak-muadil-yeni": {
   "baslik": "Yeni kural",
   "ikon": "fa-plate-wheat",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.akilli-tabak-yeni": {
   "baslik": "Akıllı Tabak · Yeni Kayıt",
   "ikon": "fa-plate-wheat",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.durum-onerileri": {
   "baslik": "Durum Önerileri",
   "ikon": "fa-notes-medical",
   "modul_ad": "Diğer İçerikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.durum-onerileri-n-duzenle": {
   "baslik": "Durum Önerileri · Düzenle",
   "ikon": "fa-notes-medical",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.durum-onerileri-durumlar": {
   "baslik": "Durumlar",
   "ikon": "fa-notes-medical",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.durum-onerileri-durumlar-n-duzenle": {
   "baslik": "Durumu düzenle",
   "ikon": "fa-notes-medical",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.durum-onerileri-durumlar-yeni": {
   "baslik": "Yeni durum",
   "ikon": "fa-notes-medical",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.durum-onerileri-yeni": {
   "baslik": "Durum Önerileri · Yeni Kayıt",
   "ikon": "fa-notes-medical",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.tahlil-sozlugu": {
   "baslik": "Tahlil Sözlüğü",
   "ikon": "fa-vial",
   "modul_ad": "Diğer İçerikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.tahlil-sozlugu-n-duzenle": {
   "baslik": "Tahlil Sözlüğü · Düzenle",
   "ikon": "fa-vial",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.tahlil-sozlugu-yeni": {
   "baslik": "Tahlil Sözlüğü · Yeni Kayıt",
   "ikon": "fa-vial",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.menu-planlayici": {
   "baslik": "Menü Planlayıcı",
   "ikon": "fa-calendar-week",
   "modul_ad": "Diğer İçerikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.menu-planlayici-fiyat-siniflari": {
   "baslik": "Fiyat sınıfları",
   "ikon": "fa-calendar-week",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.ogun-sablonlari": {
   "baslik": "Öğün Şablonları",
   "ikon": "fa-utensils",
   "modul_ad": "Diğer İçerikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.ogun-sablonlari-n-duzenle": {
   "baslik": "Öğün Şablonları · Düzenle",
   "ikon": "fa-utensils",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "saglik.ogun-sablonlari-yeni": {
   "baslik": "Öğün Şablonları · Yeni Kayıt",
   "ikon": "fa-utensils",
   "modul_ad": "Sağlık Araçları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.rehberler": {
   "baslik": "Beslenme Rehberi",
   "ikon": "fa-book-open",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.rehberler-n-duzenle": {
   "baslik": "Beslenme Rehberi · Düzenle",
   "ikon": "fa-book-open",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.rehberler-yeni": {
   "baslik": "Beslenme Rehberi · Yeni Kayıt",
   "ikon": "fa-book-open",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besinler": {
   "baslik": "Besin Kütüphanesi",
   "ikon": "fa-apple-whole",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besin-degisikligi": {
   "baslik": "Besin Düzenlemesi",
   "ikon": "fa-apple-whole",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besin-onaylari": {
   "baslik": "Besin Düzenleme Onayları",
   "ikon": "fa-apple-whole",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besinler-n-duzenle": {
   "baslik": "Besin Kütüphanesi · Düzenle",
   "ikon": "fa-apple-whole",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besinler-kaynaklar": {
   "baslik": "Kaynaklar",
   "ikon": "fa-apple-whole",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besinler-kaynaklar-n-duzenle": {
   "baslik": "Kaynağı düzenle",
   "ikon": "fa-apple-whole",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besinler-kaynaklar-yeni": {
   "baslik": "Yeni kaynak",
   "ikon": "fa-apple-whole",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besinler-yeni": {
   "baslik": "Besin Kütüphanesi · Yeni Kayıt",
   "ikon": "fa-apple-whole",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.kac-kalori": {
   "baslik": "Kaç Kalori",
   "ikon": "fa-fire",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.kac-kalori-n-duzenle": {
   "baslik": "Kaç Kalori · Düzenle",
   "ikon": "fa-fire",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.kac-kalori-yeni": {
   "baslik": "Kaç Kalori · Yeni Kayıt",
   "ikon": "fa-fire",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.ipuclari": {
   "baslik": "Beslenme İpuçları",
   "ikon": "fa-lightbulb",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.ipuclari-n-duzenle": {
   "baslik": "Beslenme İpuçları · Düzenle",
   "ikon": "fa-lightbulb",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.ipuclari-yeni": {
   "baslik": "Beslenme İpuçları · Yeni Kayıt",
   "ikon": "fa-lightbulb",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.gurme": {
   "baslik": "Dışarıda Ne Yesem",
   "ikon": "fa-shop",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.gurme-n-duzenle": {
   "baslik": "Dışarıda Ne Yesem · Düzenle",
   "ikon": "fa-shop",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.gurme-yeni": {
   "baslik": "Dışarıda Ne Yesem · Yeni Kayıt",
   "ikon": "fa-shop",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.puf-noktalari": {
   "baslik": "Püf Noktaları",
   "ikon": "fa-mortar-pestle",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.puf-noktalari-n-duzenle": {
   "baslik": "Püf Noktaları · Düzenle",
   "ikon": "fa-mortar-pestle",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.puf-noktalari-yeni": {
   "baslik": "Püf Noktaları · Yeni Kayıt",
   "ikon": "fa-mortar-pestle",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besin-karsilastir": {
   "baslik": "Besin Karşılaştır",
   "ikon": "fa-scale-balanced",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besin-karsilastir-n-duzenle": {
   "baslik": "Besin Karşılaştır · Düzenle",
   "ikon": "fa-scale-balanced",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.besin-karsilastir-yeni": {
   "baslik": "Besin Karşılaştır · Yeni Kayıt",
   "ikon": "fa-scale-balanced",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri": {
   "baslik": "Dışarıda Konseptleri",
   "ikon": "fa-bowl-food",
   "modul_ad": "Diğer İçerikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri-n-duzenle": {
   "baslik": "Dışarıda Konseptleri · Düzenle",
   "ikon": "fa-bowl-food",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri-konsept-deniz-urunleri-gorsel": {
   "baslik": "Deniz Ürünleri görseli",
   "ikon": "fa-bowl-food",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri-konsept-ev-yemegi-gorsel": {
   "baslik": "Ev Yemeği görseli",
   "ikon": "fa-bowl-food",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri-konsept-glutensiz-gorsel": {
   "baslik": "Glütensiz görseli",
   "ikon": "fa-bowl-food",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri-konsept-hafif-fit-gorsel": {
   "baslik": "Hafif & Fit görseli",
   "ikon": "fa-bowl-food",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri-konsept-protein-agirlikli-gorsel": {
   "baslik": "Protein Ağırlıklı görseli",
   "ikon": "fa-bowl-food",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri-konsept-salata-bar-gorsel": {
   "baslik": "Salata Bar görseli",
   "ikon": "fa-bowl-food",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri-konsept-vegan-vejetaryen-gorsel": {
   "baslik": "Vegan & Vejetaryen görseli",
   "ikon": "fa-bowl-food",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri-sozluk-n-duzenle": {
   "baslik": "Konsepti düzenle",
   "ikon": "fa-bowl-food",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.disarida-konseptleri-sozluk-yeni": {
   "baslik": "Yeni konsept",
   "ikon": "fa-bowl-food",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.makro": {
   "baslik": "Makro Rehberi",
   "ikon": "fa-chart-pie",
   "modul_ad": "Diğer İçerikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.makro-n-duzenle": {
   "baslik": "Makro Rehberi · Düzenle",
   "ikon": "fa-chart-pie",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.makro-yeni": {
   "baslik": "Makro Rehberi · Yeni Kayıt",
   "ikon": "fa-chart-pie",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.barkod-urunleri": {
   "baslik": "Barkod Kataloğu",
   "ikon": "fa-barcode",
   "modul_ad": "Diğer İçerikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.barkod-urunleri-n-duzenle": {
   "baslik": "Barkod Kataloğu · Düzenle",
   "ikon": "fa-barcode",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.barkod-urunleri-yeni": {
   "baslik": "Barkod Kataloğu · Yeni Kayıt",
   "ikon": "fa-barcode",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.katki-sozlugu": {
   "baslik": "Katkı ve Etiket Sözlüğü",
   "ikon": "fa-flask",
   "modul_ad": "Diğer İçerikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.katki-sozlugu-n-duzenle": {
   "baslik": "Katkı ve Etiket Sözlüğü · Düzenle",
   "ikon": "fa-flask",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.katki-sozlugu-kurallar": {
   "baslik": "Puan ve eşik kuralları",
   "ikon": "fa-flask",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.katki-sozlugu-terimler": {
   "baslik": "Etiket terimleri",
   "ikon": "fa-flask",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.katki-sozlugu-terimler-n-duzenle": {
   "baslik": "Terimi düzenle",
   "ikon": "fa-flask",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.katki-sozlugu-terimler-yeni": {
   "baslik": "Yeni terim",
   "ikon": "fa-flask",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.katki-sozlugu-yeni": {
   "baslik": "Katkı ve Etiket Sözlüğü · Yeni Kayıt",
   "ikon": "fa-flask",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.taksonomi": {
   "baslik": "Taksonomi",
   "ikon": "fa-tags",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.taksonomi-n-duzenle": {
   "baslik": "Taksonomi · Düzenle",
   "ikon": "fa-tags",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.taksonomi-yeni": {
   "baslik": "Taksonomi · Yeni Kayıt",
   "ikon": "fa-tags",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.tarifler": {
   "baslik": "Sağlıklı Tarifler",
   "ikon": "fa-kitchen-set",
   "modul_ad": "Diğer İçerikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "beslenme.tarif-form": {
   "baslik": "Balık Çorbası",
   "ikon": "fa-kitchen-set",
   "modul_ad": "Beslenme",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.programlar": {
   "baslik": "Beslenme Programları",
   "ikon": "fa-clipboard-list",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.programlar-n-duzenle": {
   "baslik": "Beslenme Programları · Düzenle",
   "ikon": "fa-clipboard-list",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.programlar-n-kurgu": {
   "baslik": "Hafif Başlangıç — kurgu",
   "ikon": "fa-clipboard-list",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.programlar-yeni": {
   "baslik": "Beslenme Programları · Yeni Kayıt",
   "ikon": "fa-clipboard-list",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.program-bul": {
   "baslik": "Programını Bul",
   "ikon": "fa-wand-magic-sparkles",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.program-bul-adimlar-n-duzenle": {
   "baslik": "Adım 3 · Tercih",
   "ikon": "fa-wand-magic-sparkles",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.program-bul-mesajlar": {
   "baslik": "Sonuç Mesajları",
   "ikon": "fa-wand-magic-sparkles",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.program-bul-oneriler-duzenle": {
   "baslik": "Bana Uygun Olanı Bul · Öneri kartları",
   "ikon": "fa-wand-magic-sparkles",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.meydan-okumalar": {
   "baslik": "Meydan Okumalar",
   "ikon": "fa-flag-checkered",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.meydan-okumalar-n-duzenle": {
   "baslik": "Meydan Okumalar · Düzenle",
   "ikon": "fa-flag-checkered",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.meydan-okumalar-yeni": {
   "baslik": "Meydan Okumalar · Yeni Kayıt",
   "ikon": "fa-flag-checkered",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.rozetler": {
   "baslik": "Rozetler ve Kademeler",
   "ikon": "fa-award",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.rozetler-n-duzenle": {
   "baslik": "Rozetler ve Kademeler · Düzenle",
   "ikon": "fa-award",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.rozetler-yeni": {
   "baslik": "Rozetler ve Kademeler · Yeni Kayıt",
   "ikon": "fa-award",
   "modul_ad": "Programlar",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "diyetisyen.diyetisyenler": {
   "baslik": "Diyetisyenler",
   "ikon": "fa-user-doctor",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.diyetisyenler-basvurular-n": {
   "baslik": "Nihan Bozkurt",
   "ikon": "fa-user-doctor",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.diyetisyenler-pro-talepleri": {
   "baslik": "Pro Talepleri",
   "ikon": "fa-user-doctor",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.diyetisyenler-pro-talebi": {
   "baslik": "Pro Talebi",
   "ikon": "fa-user-doctor",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.hizmet-paketleri": {
   "baslik": "Hizmet Paketleri",
   "ikon": "fa-box-open",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.hizmet-paketleri-n": {
   "baslik": "Hizmet Paketleri · Detay",
   "ikon": "fa-box-open",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.randevular": {
   "baslik": "Randevular",
   "ikon": "fa-calendar-check",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.randevular-n": {
   "baslik": "Randevular · Detay",
   "ikon": "fa-calendar-check",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.siparisler": {
   "baslik": "Paket Alımları",
   "ikon": "fa-cart-shopping",
   "modul_ad": "Satış",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.siparisler-n": {
   "baslik": "Paket Alımları · Detay",
   "ikon": "fa-cart-shopping",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.odemeler": {
   "baslik": "Ödemeler",
   "ikon": "fa-credit-card",
   "modul_ad": "Satış",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.faturalar": {
   "baslik": "Faturalar",
   "ikon": "fa-file-invoice",
   "modul_ad": "Satış",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.faturalar-n": {
   "baslik": "Faturalar · Detay",
   "ikon": "fa-file-invoice",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.hakedisler": {
   "baslik": "Hakediş Defteri",
   "ikon": "fa-wallet",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.hakedisler-n": {
   "baslik": "Hakediş Defteri · Detay",
   "ikon": "fa-wallet",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.hakedisler-odeme-talepleri": {
   "baslik": "Ödeme Talepleri",
   "ikon": "fa-wallet",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.hakedisler-odeme-talepleri-n": {
   "baslik": "₺2.970,00 · Diyetisyen Melis Karaca",
   "ikon": "fa-wallet",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.paketler": {
   "baslik": "Paketler ve Özellikler",
   "ikon": "fa-crown",
   "modul_ad": "Satış",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.paketler-n-duzenle": {
   "baslik": "Paketler ve Özellikler · Düzenle",
   "ikon": "fa-crown",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.paketler-pro-kademeleri": {
   "baslik": "Pro kademeleri",
   "ikon": "fa-crown",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.paketler-pro-kademeleri-pro-duzenle": {
   "baslik": "Dada Diet Pro kademesini düzenle",
   "ikon": "fa-crown",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.paketler-pro-kademeleri-pro-max-duzenle": {
   "baslik": "Dada Diet Pro Max kademesini düzenle",
   "ikon": "fa-crown",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.paketler-pro-kademeleri-ucretsiz-duzenle": {
   "baslik": "Ücretsiz kademesini düzenle",
   "ikon": "fa-crown",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.paketler-yeni": {
   "baslik": "Paketler ve Özellikler · Yeni Kayıt",
   "ikon": "fa-crown",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "diyetisyen.diyetisyen-form": {
   "baslik": "Pınar Ulus",
   "ikon": "fa-user-doctor",
   "modul_ad": "Diyetisyenler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "uye.uyeler": {
   "baslik": "Üyeler",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.hos-geldin-adim": {
   "baslik": "Adım Düzenle",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.hos-geldin": {
   "baslik": "Hoş Geldin Sihirbazı",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-n": {
   "baslik": "Üyeler · Detay",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-destek-duzenle": {
   "baslik": "Destek",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-diyetisyen-sorumlulari-duzenle": {
   "baslik": "Diyetisyen sorumluları",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-editor-duzenle": {
   "baslik": "Editör",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-finans-duzenle": {
   "baslik": "Finans",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-icerik-editoru-duzenle": {
   "baslik": "İçerik editörü",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-icerik-yukleyici-duzenle": {
   "baslik": "İçerik yükleyici",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-klinik-editor-duzenle": {
   "baslik": "Klinik editör",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-reklam-kullanicisi-duzenle": {
   "baslik": "Reklam kullanıcısı",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-salt-okur-duzenle": {
   "baslik": "Salt okur",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-sponsorluk-reklam-duzenle": {
   "baslik": "Sponsorluk / Reklam",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-yeni": {
   "baslik": "Yeni grup",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-gruplar-yonetici-duzenle": {
   "baslik": "Yönetici",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.uyeler-yeni": {
   "baslik": "Üyeler · Yeni Kayıt",
   "ikon": "fa-users",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.destek": {
   "baslik": "Destek Talepleri",
   "ikon": "fa-life-ring",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.destek-n": {
   "baslik": "Destek Talepleri · Detay",
   "ikon": "fa-life-ring",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.geri-bildirimler": {
   "baslik": "Geri Bildirimler",
   "ikon": "fa-comment-dots",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.geri-bildirimler-n": {
   "baslik": "Geri Bildirimler · Detay",
   "ikon": "fa-comment-dots",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.icerik-onaylari": {
   "baslik": "İçerik Onayları",
   "ikon": "fa-clipboard-check",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.icerik-onaylari-degerlendirme": {
   "baslik": "İçerik Onayları",
   "ikon": "fa-clipboard-check",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.icerik-onaylari-degerlendirme-n": {
   "baslik": "Melis Karaca",
   "ikon": "fa-clipboard-check",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.icerik-onaylari-diyetisyen": {
   "baslik": "İçerik Onayları",
   "ikon": "fa-clipboard-check",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.icerik-onaylari-ornek-menu": {
   "baslik": "İçerik Onayları",
   "ikon": "fa-clipboard-check",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.icerik-onaylari-ornek-menu-n": {
   "baslik": "Akdeniz Tipi 7 Günlük Şablon",
   "ikon": "fa-clipboard-check",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.icerik-onaylari-paket": {
   "baslik": "İçerik Onayları",
   "ikon": "fa-clipboard-check",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.moderasyon": {
   "baslik": "Moderasyon",
   "ikon": "fa-shield-halved",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.destek-gruplari": {
   "baslik": "Destek Grupları",
   "ikon": "fa-people-group",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.destek-gruplari-n-duzenle": {
   "baslik": "Destek Grupları · Düzenle",
   "ikon": "fa-people-group",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.destek-gruplari-yeni": {
   "baslik": "Destek Grupları · Yeni Kayıt",
   "ikon": "fa-people-group",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.bildirim-sablonlari": {
   "baslik": "Bildirim Şablonları",
   "ikon": "fa-envelope-open-text",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.bildirim-sablonlari-n-duzenle": {
   "baslik": "Bildirim Şablonları · Düzenle",
   "ikon": "fa-envelope-open-text",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.iletisim-kayitlari": {
   "baslik": "İletişim Kayıtları",
   "ikon": "fa-paper-plane",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.bildirimlerim": {
   "baslik": "Bildirimlerim",
   "ikon": "fa-bell",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "etkilesim.push": {
   "baslik": "Push Bildirimleri",
   "ikon": "fa-bell",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "sosyal"
   ]
  },
  "etkilesim.push-duzenle": {
   "baslik": "Push Bildirimi Düzenle",
   "ikon": "fa-bell",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "sosyal"
   ]
  },
  "sosyal-medya.gonderi": {
   "baslik": "Gönderi Oluştur",
   "ikon": "fa-pen-to-square",
   "modul_ad": "Sosyal Medya",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "sosyal"
   ]
  },
  "sosyal-medya.kuyruk": {
   "baslik": "Yayın Takvimi",
   "ikon": "fa-calendar-check",
   "modul_ad": "Sosyal Medya",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "sosyal",
    "analist"
   ]
  },
  "sosyal-medya.hesaplar": {
   "baslik": "Hesaplar",
   "ikon": "fa-share-nodes",
   "modul_ad": "Sosyal Medya",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "sosyal"
   ]
  },
  "site.menu": {
   "baslik": "Menü ve Navigasyon",
   "ikon": "fa-bars",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.capraz-kartlar": {
   "baslik": "Çapraz Marka Kartları",
   "ikon": "fa-shuffle",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.capraz-kart": {
   "baslik": "Çapraz Marka Kartı",
   "ikon": "fa-shuffle",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.sss": {
   "baslik": "Sıkça Sorulan Sorular",
   "ikon": "fa-circle-question",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.sss-n-duzenle": {
   "baslik": "Sıkça Sorulan Sorular · Düzenle",
   "ikon": "fa-circle-question",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.sss-konular-n-duzenle": {
   "baslik": "Konu düzenle",
   "ikon": "fa-circle-question",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.sss-konular-yeni": {
   "baslik": "Yeni konu",
   "ikon": "fa-circle-question",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.sss-yeni": {
   "baslik": "Sıkça Sorulan Sorular · Yeni Kayıt",
   "ikon": "fa-circle-question",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam": {
   "baslik": "Reklam ve Sponsorluk",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-teklifleri": {
   "baslik": "Reklam Teklifleri",
   "ikon": "fa-handshake",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-onizleme": {
   "baslik": "Önizleme",
   "ikon": "fa-handshake",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-teklifi": {
   "baslik": "Reklam Teklifi",
   "ikon": "fa-handshake",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.arama-yonetimi": {
   "baslik": "Arama Yönetimi",
   "ikon": "fa-magnifying-glass",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.ana-sayfa": {
   "baslik": "Ana Sayfa Düzeni",
   "ikon": "fa-magnifying-glass",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.ceviri-eksikleri": {
   "baslik": "Çeviri Eksikleri",
   "ikon": "fa-language",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.sponsorluklar": {
   "baslik": "Reklam & Sponsorluk",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.sponsorluklar-n-duzenle": {
   "baslik": "Reklam & Sponsorluk · Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.sponsorluklar-yeni": {
   "baslik": "Reklam & Sponsorluk · Yeni Kayıt",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-alan-form": {
   "baslik": "Reklam Alanı Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-kampanya-form": {
   "baslik": "Kampanya Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-komisyon-ayarlari": {
   "baslik": "Komisyon Ayarları",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-komisyon-form": {
   "baslik": "Defter Satırı Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-konumlar": {
   "baslik": "Konumlar",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-konumlar-sehir": {
   "baslik": "Yeni Şehir",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-konumlar-sehir-n": {
   "baslik": "Şehir Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-konumlar-ulke": {
   "baslik": "Yeni Ülke",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-konumlar-ulke-n": {
   "baslik": "Ülke Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-kreatif-form": {
   "baslik": "Kreatif Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-kreatifler": {
   "baslik": "Kreatifler",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-nokta": {
   "baslik": "Reklam Noktası Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-noktalar": {
   "baslik": "Reklam Noktaları",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-paket-form": {
   "baslik": "Paket Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-paketler": {
   "baslik": "Reklam Paketleri",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-performans": {
   "baslik": "Performans ve Metrikler",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-raporlari": {
   "baslik": "Reklam Raporları",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-raporlari-n": {
   "baslik": "Reklam & Sponsorluk · Detay",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-sektor-form": {
   "baslik": "Sektör Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-sektorler": {
   "baslik": "Sektörler",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-sponsorlar": {
   "baslik": "Sponsorlar",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-sunum-ayarlari": {
   "baslik": "Sunum Ayarları",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-takvim": {
   "baslik": "Rezervasyon Takvimi",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-komisyon": {
   "baslik": "Komisyon",
   "ikon": "fa-percent",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-veren-form": {
   "baslik": "Reklam Veren Düzenle",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-verenler": {
   "baslik": "Reklam Verenler",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kullanicilar.liste": {
   "baslik": "Kullanıcılar",
   "ikon": "fa-users",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kullanicilar.uye": {
   "baslik": "Ekip Üyesi",
   "ikon": "fa-user",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kullanicilar.davet": {
   "baslik": "Ekip Üyesi Davet Et",
   "ikon": "fa-user-plus",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kullanicilar.okurlar": {
   "baslik": "Üyeler",
   "ikon": "fa-user-group",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kullanicilar.okur": {
   "baslik": "Üye Detayı",
   "ikon": "fa-user",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.roller": {
   "baslik": "Roller ve Yetki",
   "ikon": "fa-user-shield",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.rol": {
   "baslik": "Rol Düzenle",
   "ikon": "fa-user-shield",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.izin-gruplari": {
   "baslik": "İzin Grupları",
   "ikon": "fa-layer-group",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.izin-grubu": {
   "baslik": "İzin Grubu Düzenle",
   "ikon": "fa-layer-group",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.oturumlar": {
   "baslik": "Aktif Oturumlar",
   "ikon": "fa-laptop",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.bildirimler": {
   "baslik": "Bildirimler",
   "ikon": "fa-bell",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.guvenlik": {
   "baslik": "Güvenlik Politikası",
   "ikon": "fa-shield-halved",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.profil": {
   "baslik": "Profilim",
   "ikon": "fa-user",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.giris": {
   "baslik": "Giriş",
   "ikon": "fa-right-to-bracket",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.dogrulama": {
   "baslik": "İki Adımlı Doğrulama",
   "ikon": "fa-shield",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.sifremi-unuttum": {
   "baslik": "Şifremi Unuttum",
   "ikon": "fa-key",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.yeni-sifre": {
   "baslik": "Yeni Şifre",
   "ikon": "fa-key",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.davet-kabul": {
   "baslik": "Davet ve E-posta Onayı",
   "ikon": "fa-envelope-circle-check",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.dogrulama-kurulum": {
   "baslik": "2FA Kurulumu",
   "ikon": "fa-shield",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.davet-eposta": {
   "baslik": "Davet E-postası Önizlemesi",
   "ikon": "fa-envelope",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.baglanti-gecersiz": {
   "baslik": "Bağlantı Geçersiz",
   "ikon": "fa-link-slash",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.yetki-yok": {
   "baslik": "Yetki Yok (403)",
   "ikon": "fa-ban",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.bulunamadi": {
   "baslik": "Sayfa Bulunamadı (404)",
   "ikon": "fa-circle-question",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "kimlik-yetki.cikis": {
   "baslik": "Oturum Sonlandırıldı",
   "ikon": "fa-right-from-bracket",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.500": {
   "baslik": "Sunucu Hatası",
   "ikon": "fa-triangle-exclamation",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.bakim": {
   "baslik": "Bakım Modu",
   "ikon": "fa-screwdriver-wrench",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.cevrimdisi": {
   "baslik": "Bağlantı Yok",
   "ikon": "fa-wifi",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.basarili": {
   "baslik": "İşlem Tamamlandı",
   "ikon": "fa-circle-check",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.diyet-gruplar": {
   "baslik": "Dada Diet Yetki Grupları",
   "ikon": "fa-user-lock",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "kimlik-yetki.diyet-grup": {
   "baslik": "Dada Diet Yetki Grubu",
   "ikon": "fa-user-lock",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site-ayarlari.ayarlar": {
   "baslik": "Site Ayarları",
   "ikon": "fa-sliders",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site-ayarlari.diyet-ayarlar": {
   "baslik": "Dada Diet Ayar Kayıtları",
   "ikon": "fa-sliders",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "entegrasyonlar.liste": {
   "baslik": "Entegrasyonlar",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.ayar": {
   "baslik": "Entegrasyon Ayarı",
   "ikon": "fa-gear",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.api": {
   "baslik": "API Anahtarları",
   "ikon": "fa-key",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.diyet-servisler": {
   "baslik": "Dada Diet Servis Bağlantıları",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.diyet-servis": {
   "baslik": "Dada Diet Servis Bağlantısı",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.diyet-ozellik": {
   "baslik": "Özellik Anahtarları",
   "ikon": "fa-toggle-on",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.diyet-servis-anthropic": {
   "baslik": "Anthropic (yapay zekâ)",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.diyet-servis-ga4": {
   "baslik": "Google Analytics 4",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.diyet-servis-gurme": {
   "baslik": "Dada Gourmet mekân eşitlemesi",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.diyet-servis-off": {
   "baslik": "Open Food Facts",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.diyet-servis-posta": {
   "baslik": "Posta sunucusu (SMTP)",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.diyet-servis-search-console": {
   "baslik": "Google Search Console",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.diyet-servis-tesseract": {
   "baslik": "Tesseract OCR",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "yasal-metinler.liste": {
   "baslik": "Yasal Metinler",
   "ikon": "fa-file-contract",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "yasal-metinler.duzenle": {
   "baslik": "Yasal Metin Düzenle",
   "ikon": "fa-file-pen",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "yasal-metinler.surumler": {
   "baslik": "Sürüm Geçmişi",
   "ikon": "fa-clock-rotate-left",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "yasal-metinler.onaylar": {
   "baslik": "Onay Kayıtları",
   "ikon": "fa-list-check",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "yasal-metinler.diyet-metinler": {
   "baslik": "Dada Diet Metin Sürümleri",
   "ikon": "fa-scale-balanced",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "yasal-metinler.diyet-metin": {
   "baslik": "Dada Diet Metin Sürümü",
   "ikon": "fa-scale-balanced",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "yasal-metinler.diyet-veri-talebi": {
   "baslik": "Veri Talebi",
   "ikon": "fa-user-shield",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "sayfalar.liste": {
   "baslik": "Sayfalar",
   "ikon": "fa-file-lines",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "sayfalar.duzenle": {
   "baslik": "Sayfa Düzenle",
   "ikon": "fa-file-pen",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "sayfalar.diyet-sayfalar": {
   "baslik": "Dada Diet Sayfaları ve SEO",
   "ikon": "fa-file-lines",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "sayfalar.diyet-sayfa": {
   "baslik": "Dada Diet Sayfası",
   "ikon": "fa-file-lines",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "raporlar.liste": {
   "baslik": "Sistem Raporu",
   "ikon": "fa-chart-pie",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "raporlar.site": {
   "baslik": "Site İstatistikleri",
   "ikon": "fa-chart-line",
   "modul_ad": "İstatistikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "analist"
   ]
  },
  "raporlar.disa-aktarim": {
   "baslik": "Dışa Aktarımlar",
   "ikon": "fa-file-export",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "raporlar.diyet-raporlar": {
   "baslik": "Dada Diet Raporları",
   "ikon": "fa-chart-column",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "raporlar.diyet-istatistik": {
   "baslik": "Dada Diet İçerik Envanteri",
   "ikon": "fa-chart-line",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "analist"
   ]
  },
  "denetim-izi.liste": {
   "baslik": "Denetim İzi",
   "ikon": "fa-clipboard-list",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "analist"
   ]
  },
  "denetim-izi.loglar": {
   "baslik": "Sistem Logları",
   "ikon": "fa-terminal",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "analist"
   ]
  },
  "denetim-izi.kayit": {
   "baslik": "Denetim Kaydı",
   "ikon": "fa-file-lines",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "analist"
   ]
  },
  "denetim-izi.log": {
   "baslik": "Log Kaydı",
   "ikon": "fa-terminal",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "analist"
   ]
  },
  "denetim-izi.diyet-log": {
   "baslik": "Dada Diet Log Kayıtları",
   "ikon": "fa-clipboard-list",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "analist"
   ]
  },
  "denetim-izi.diyet-log-kaydi": {
   "baslik": "Dada Diet Log Ayrıntısı",
   "ikon": "fa-clipboard-list",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "analist"
   ]
  },
  "sistem-sagligi.ana": {
   "baslik": "Sistem Sağlığı",
   "ikon": "fa-heart-pulse",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "sistem-sagligi.onbellek": {
   "baslik": "Önbellek ve Rutin Temizlik",
   "ikon": "fa-broom",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "sistem-sagligi.diyet-durum": {
   "baslik": "Dada Diet Servis Durumu",
   "ikon": "fa-heart-pulse",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "yardim.arama": {
   "baslik": "Arama Sonuçları",
   "ikon": "fa-magnifying-glass",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "satis",
    "destek",
    "finans",
    "analist"
   ]
  },
  "yardim.hakkimizda": {
   "baslik": "Hakkımızda",
   "ikon": "fa-building-columns",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "satis",
    "destek",
    "finans",
    "analist"
   ]
  },
  "yardim.iletisim": {
   "baslik": "İletişim",
   "ikon": "fa-envelope",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "satis",
    "destek",
    "finans",
    "analist"
   ]
  },
  "yardim.sss": {
   "baslik": "Sıkça Sorulan Sorular",
   "ikon": "fa-circle-question",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "satis",
    "destek",
    "finans",
    "analist"
   ]
  },
  "yardim.kvkk": {
   "baslik": "KVKK Aydınlatma Metni",
   "ikon": "fa-user-lock",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "satis",
    "destek",
    "finans",
    "analist"
   ]
  },
  "yardim.gizlilik": {
   "baslik": "Gizlilik Politikası",
   "ikon": "fa-lock",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "satis",
    "destek",
    "finans",
    "analist"
   ]
  },
  "yardim.kullanim": {
   "baslik": "Kullanım Koşulları",
   "ikon": "fa-file-contract",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "satis",
    "destek",
    "finans",
    "analist"
   ]
  },
  "yardim.cerez": {
   "baslik": "Çerez Politikası",
   "ikon": "fa-cookie-bite",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "satis",
    "destek",
    "finans",
    "analist"
   ]
  },
  "yardim.durumlar": {
   "baslik": "Durum Ekranları",
   "ikon": "fa-layer-group",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed",
    "sosyal",
    "satis",
    "destek",
    "finans",
    "analist"
   ]
  },
  "uye.icerik-onaylari-belge-n": {
   "baslik": "Diyetisyen Belgesi",
   "ikon": "fa-file-shield",
   "modul_ad": "Üyeler ve Etkileşim",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "site.medya": {
   "baslik": "Medya Kütüphanesi",
   "ikon": "fa-photo-film",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.medya-kaydi": {
   "baslik": "Dosyayı Düzenle",
   "ikon": "fa-photo-film",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.yonlendirmeler": {
   "baslik": "Yönlendirmeler",
   "ikon": "fa-shuffle",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.yonlendirme": {
   "baslik": "Yönlendirmeyi Düzenle",
   "ikon": "fa-shuffle",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.dil-ceviri": {
   "baslik": "Dil ve Çeviri",
   "ikon": "fa-globe",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.ceviri": {
   "baslik": "Çeviri Anahtarını Düzenle",
   "ikon": "fa-globe",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-alanlar": {
   "baslik": "Reklam Alanları",
   "ikon": "fa-table-cells-large",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-geri-bildirimler": {
   "baslik": "Reklam Geri Bildirimleri",
   "ikon": "fa-comment-dots",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.marka-icerikleri": {
   "baslik": "Marka İçerikleri",
   "ikon": "fa-file-circle-check",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.marka-icerik-yeni": {
   "baslik": "İçerik Oluştur",
   "ikon": "fa-file-circle-check",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.marka-icerik": {
   "baslik": "Marka İçeriği",
   "ikon": "fa-file-circle-check",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-geri-bildirim": {
   "baslik": "Reklam Geri Bildirimi",
   "ikon": "fa-comment-dots",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "raporlar.ziyaretciler": {
   "baslik": "Ziyaretçiler",
   "ikon": "fa-users-viewfinder",
   "modul_ad": "İstatistikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "analist"
   ]
  },
  "raporlar.etkilesimler": {
   "baslik": "Etkileşimler",
   "ikon": "fa-hand-pointer",
   "modul_ad": "İstatistikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "analist"
   ]
  }
 },
 "oturum_sayfalari": {
  "oturum.cikis": "Çıkış ve giriş ekranı",
  "oturum.profil": "Profilim",
  "oturum.oturumlar": "Aktif oturumlar",
  "oturum.bildirimler": "Bildirimler"
 },
 "gorsel_alanlari": {
  "sosyal-medya": {
   "gonderi": {
    "_kaynak": "yalnız sosyal oranlar (oran_olculeri); web ve mobil kırpım yok"
   }
  },
  "kimlik-yetki": {
   "profil": {
    "web": {
     "kart": {
      "oran": "1:1",
      "px": [
       256,
       256
      ]
     }
    }
   }
  }
 },
 "sosyal_platformlar": [
  {
   "id": "x",
   "ad": "X",
   "ikon": "fa-brands fa-x-twitter",
   "acik": true,
   "oranlar": [
    "16:9",
    "1:1",
    "serbest"
   ],
   "editor": {
    "sinir": 280,
    "link_uzunluk": 23,
    "araclar": [
     "b-u",
     "i-u",
     "emoji",
     "etiket",
     "kisi",
     "link"
    ],
    "not": "X biçimlendirme desteklemez: kalın ve italik Unicode harfle · bağlantı 23 karakter sayılır"
   }
  },
  {
   "id": "facebook",
   "ad": "Facebook",
   "ikon": "fa-brands fa-facebook",
   "acik": true,
   "oranlar": [
    "1.91:1",
    "1:1",
    "serbest"
   ],
   "editor": {
    "sinir": 2000,
    "araclar": [
     "b-u",
     "i-u",
     "emoji",
     "etiket",
     "kisi",
     "link",
     "konum"
    ],
    "not": "Sayfa gönderisinde kalın yok (Unicode harf) · bağlantı önizleme kartı açar · @ ile sayfa ve kişi etiketlenir"
   }
  },
  {
   "id": "linkedin",
   "ad": "LinkedIn",
   "ikon": "fa-brands fa-linkedin",
   "acik": true,
   "oranlar": [
    "1.91:1",
    "1:1",
    "serbest"
   ],
   "editor": {
    "sinir": 3000,
    "kesim": 210,
    "araclar": [
     "b-u",
     "i-u",
     "emoji",
     "etiket",
     "kisi",
     "link"
    ],
    "not": "Kalın ve italik Unicode harfle · ilk ~210 karakter 'daha fazla'dan önce görünür"
   }
  },
  {
   "id": "instagram",
   "ad": "Instagram",
   "ikon": "fa-brands fa-instagram",
   "acik": true,
   "oranlar": [
    "1:1",
    "4:5",
    "serbest"
   ],
   "editor": {
    "sinir": 2200,
    "kesim": 125,
    "etiket_siniri": 30,
    "araclar": [
     "b-u",
     "i-u",
     "emoji",
     "etiket",
     "kisi",
     "konum",
     "gorselde-etiket"
    ],
    "link_yok": true,
    "not": "Açıklamadaki bağlantı tıklanmaz (profildeki bağlantı kullanılır) · ilk 125 karakter 'daha fazla'dan önce · en fazla 30 etiket"
   }
  },
  {
   "id": "telegram",
   "ad": "Telegram",
   "ikon": "fa-brands fa-telegram",
   "acik": true,
   "oranlar": [
    "16:9",
    "1:1",
    "serbest"
   ],
   "editor": {
    "sinir": 1024,
    "araclar": [
     "b",
     "i",
     "u",
     "s",
     "kod",
     "spoiler",
     "alinti",
     "link-metin",
     "emoji",
     "etiket"
    ],
    "not": "Gerçek biçim (MarkdownV2): kalın, italik, altı çizili, üstü çizili, kod, gizli metin · görselli gönderide 1024, görselsiz 4096 karakter"
   }
  },
  {
   "id": "threads",
   "ad": "Threads",
   "ikon": "fa-brands fa-threads",
   "acik": true,
   "tur": "yazi",
   "resmi_yol": "Threads API (Meta)",
   "oranlar": [
    "1:1",
    "4:5",
    "serbest"
   ],
   "editor": {
    "sinir": 500,
    "araclar": [
     "emoji",
     "etiket",
     "kisi",
     "link"
    ],
    "not": "Bağlantı önizleme kartı açar · gönderi başına bir konu etiketi",
    "dogrulanacak": [
     "konu etiketi sayısı (gönderi başına 1)",
     "görsel oranları"
    ]
   }
  },
  {
   "id": "bluesky",
   "ad": "Bluesky",
   "ikon": "fa-brands fa-bluesky",
   "acik": true,
   "tur": "yazi",
   "resmi_yol": "AT Protocol API",
   "oranlar": [
    "16:9",
    "1:1",
    "serbest"
   ],
   "editor": {
    "sinir": 300,
    "araclar": [
     "emoji",
     "etiket",
     "kisi",
     "link"
    ],
    "not": "300 karakter · bağlantı kartı açar · en fazla 4 görsel",
    "dogrulanacak": [
     "görsel sayısı (4)",
     "bağlantının karakter sayımı"
    ]
   }
  },
  {
   "id": "youtube-shorts",
   "ad": "YouTube Shorts",
   "ikon": "fa-brands fa-youtube",
   "acik": true,
   "tur": "video",
   "resmi_yol": "YouTube Data API",
   "oranlar": [
    "9:16"
   ],
   "editor": {
    "baslik_sinir": 100,
    "sinir": 5000,
    "araclar": [
     "emoji",
     "etiket",
     "link"
    ],
    "etiket_alani": true,
    "kapak_karesi": true,
    "not": "Dikey video · başlık 100, açıklama 5000 karakter",
    "dogrulanacak": [
     "en uzun süre (3 dk)",
     "etiket alanının toplam sınırı",
     "kapak karesinin API ile seçilebilmesi"
    ]
   }
  },
  {
   "id": "instagram-reels",
   "ad": "Instagram Reels",
   "ikon": "fa-brands fa-instagram",
   "acik": true,
   "tur": "video",
   "resmi_yol": "Instagram Graph API",
   "oranlar": [
    "9:16"
   ],
   "editor": {
    "sinir": 2200,
    "kesim": 125,
    "etiket_siniri": 30,
    "araclar": [
     "emoji",
     "etiket",
     "kisi"
    ],
    "link_yok": true,
    "kapak_karesi": true,
    "not": "Dikey video · açıklama 2200 karakter, ilk 125 karakter görünür · en fazla 30 etiket · açıklamadaki bağlantı tıklanmaz",
    "dogrulanacak": [
     "API ile en uzun süre",
     "kapak karesi (zaman konumu) desteği"
    ]
   }
  },
  {
   "id": "tiktok",
   "ad": "TikTok",
   "ikon": "fa-brands fa-tiktok",
   "acik": true,
   "tur": "video",
   "resmi_yol": "TikTok Content Posting API",
   "onay_gerekir": "Uygulama onayı gerekir",
   "oranlar": [
    "9:16"
   ],
   "editor": {
    "sinir": 2200,
    "araclar": [
     "emoji",
     "etiket",
     "kisi"
    ],
    "link_yok": true,
    "kapak_karesi": true,
    "not": "Dikey video · açıklama 2200 karakter · bağlantı tıklanmaz · uygulama onaylanana kadar gönderiler yalnız özel görünür",
    "dogrulanacak": [
     "açıklama sınırı (2200)",
     "en uzun süre",
     "onaysız uygulamada görünürlük kuralı"
    ]
   }
  }
 ],
 "sosyal_oranlar": [
  {
   "oran": "9:16",
   "ad": "Sosyal 9:16",
   "px": [
    1080,
    1920
   ]
  },
  {
   "oran": "16:9",
   "ad": "Sosyal 16:9",
   "px": [
    1200,
    675
   ]
  },
  {
   "oran": "1:1",
   "ad": "Sosyal 1:1",
   "px": [
    1080,
    1080
   ]
  },
  {
   "oran": "4:5",
   "ad": "Sosyal 4:5",
   "px": [
    1080,
    1350
   ]
  },
  {
   "oran": "1.91:1",
   "ad": "Sosyal 1.91:1",
   "px": [
    1200,
    628
   ]
  }
 ],
 "sosyal_oneriler": {},
 "sosyal_baglantilar": [],
 "zorunlu": {
  "etkilesim.yanit": {
   "taslak": [],
   "yayin": [
    "yanit"
   ],
   "sistem": []
  },
  "etkilesim.bulten": {
   "taslak": [
    "konu"
   ],
   "yayin": [
    "tur",
    "konu",
    "haberler"
   ],
   "sistem": [
    "zaman"
   ]
  },
  "etkilesim.bulten-turu": {
   "taslak": [],
   "yayin": [
    "ad",
    "gun",
    "saat"
   ],
   "sistem": []
  },
  "etkilesim.test": {
   "taslak": [],
   "yayin": [
    "eposta"
   ],
   "sistem": []
  },
  "etkilesim.push": {
   "taslak": [
    "baslik"
   ],
   "yayin": [
    "baslik",
    "metin",
    "kanal"
   ],
   "sistem": [
    "zaman",
    "gorsel",
    "haber"
   ]
  },
  "etkilesim.reklam": {
   "taslak": [
    "ad"
   ],
   "yayin": [
    "ad",
    "alan",
    "kod",
    "gorsel",
    "baslangic",
    "cihaz"
   ],
   "sistem": []
  },
  "sosyal-medya.gonderi": {
   "taslak": [
    "metin"
   ],
   "yayin": [
    "metin"
   ],
   "sistem": [
    "gorsel",
    "zaman",
    "hesap"
   ]
  },
  "sosyal-medya.hizli": {
   "taslak": [],
   "yayin": [
    "haber",
    "metin",
    "platform",
    "zaman"
   ],
   "sistem": [
    "zaman"
   ]
  },
  "sosyal-medya.hesap": {
   "taslak": [],
   "yayin": [
    "platform",
    "ad"
   ],
   "sistem": []
  },
  "kullanicilar.okur-durum": {
   "taslak": [],
   "yayin": [
    "gerekce"
   ],
   "sistem": []
  },
  "kullanicilar.okur": {
   "taslak": [
    "ad"
   ],
   "yayin": [
    "ad"
   ],
   "sistem": []
  },
  "kullanicilar.uye-durum": {
   "taslak": [],
   "yayin": [
    "gerekce"
   ],
   "sistem": []
  },
  "kullanicilar.uye": {
   "taslak": [
    "ad"
   ],
   "yayin": [
    "ad",
    "eposta"
   ],
   "sistem": []
  },
  "kullanicilar.davet": {
   "taslak": [],
   "yayin": [
    "ad",
    "eposta",
    "rol"
   ],
   "sistem": []
  },
  "kimlik-yetki.davet-kabul": {
   "taslak": [],
   "yayin": [
    "sifre",
    "sifre-tekrar",
    "kurallar"
   ],
   "sistem": []
  },
  "kimlik-yetki.yeni-sifre": {
   "taslak": [],
   "yayin": [
    "sifre",
    "sifre-tekrar"
   ],
   "sistem": []
  },
  "kimlik-yetki.sifremi-unuttum": {
   "taslak": [],
   "yayin": [
    "eposta"
   ],
   "sistem": []
  },
  "kimlik-yetki.giris": {
   "taslak": [],
   "yayin": [
    "eposta",
    "sifre"
   ],
   "sistem": []
  },
  "kimlik-yetki.profil": {
   "taslak": [],
   "yayin": [
    "ad",
    "eposta"
   ],
   "sistem": []
  },
  "kimlik-yetki.izin-grubu": {
   "taslak": [
    "ad"
   ],
   "yayin": [
    "ad"
   ],
   "sistem": [
    "kod"
   ]
  },
  "kimlik-yetki.rol": {
   "taslak": [
    "ad"
   ],
   "yayin": [
    "ad",
    "seviye"
   ],
   "sistem": []
  },
  "site-ayarlari.site": {
   "taslak": [],
   "yayin": [
    "site-adi",
    "eposta"
   ]
  },
  "entegrasyonlar.anahtar": {
   "taslak": [],
   "yayin": [
    "ad",
    "kapsam"
   ],
   "sistem": [
    "gecerlilik",
    "deger"
   ]
  },
  "entegrasyonlar.ayar": {
   "taslak": [],
   "yayin": [
    "ad",
    "adres"
   ],
   "sistem": [
    "api-anahtari",
    "imza-sirri",
    "siklik",
    "zaman-asimi",
    "deneme",
    "onbellek"
   ]
  },
  "yasal-metinler.metin": {
   "taslak": [
    "ad"
   ],
   "yayin": [
    "ad",
    "metin"
   ],
   "sistem": [
    "surum",
    "yururluk",
    "adres",
    "seo-baslik",
    "seo-aciklama"
   ]
  },
  "sayfalar.sayfa": {
   "taslak": [
    "baslik"
   ],
   "yayin": [
    "baslik",
    "metin"
   ],
   "sistem": [
    "adres",
    "seo-baslik",
    "seo-aciklama"
   ]
  },
  "raporlar.disa-aktarim": {
   "taslak": [],
   "yayin": [
    "alanlar"
   ],
   "sistem": [
    "rapor",
    "bicim",
    "aralik"
   ]
  }
 }
};
