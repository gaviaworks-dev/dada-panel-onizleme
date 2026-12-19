/* ÜRETİLMİŞ DOSYA — elle değiştirme. Kaynak: moduller.json + veri/panel.json · araclar/menu_yaz.py */
window.PANEL = {
 "proje_adi": "DadaFit",
 "menu": {
  "katlanir": true,
  "etkin_grup_acik": true,
  "durumu_hatirla": true,
  "daraltma": "ikon"
 },
 "roller": {
  "super": {
   "ad": "Süper Admin",
   "izin_gruplari": [
    "*"
   ]
  },
  "gyy": {
   "ad": "İçerik Yöneticisi",
   "izin_gruplari": [
    "icerik",
    "vitrin",
    "yorum",
    "rapor",
    "sosyal",
    "bulten-push",
    "program",
    "kesif",
    "uye",
    "site"
   ]
  },
  "editor": {
   "ad": "Editör",
   "izin_gruplari": [
    "icerik",
    "vitrin",
    "yorum",
    "ai-havuz",
    "program",
    "kesif"
   ]
  },
  "kat-ed": {
   "ad": "Kategori Editörü",
   "izin_gruplari": [
    "icerik",
    "spor"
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
   "ad": "Antrenör ve Satış Sorumlusu",
   "izin_gruplari": [
    "antrenor",
    "satis",
    "rapor"
   ]
  },
  "destek": {
   "ad": "Destek Uzmanı",
   "izin_gruplari": [
    "uye",
    "destek"
   ]
  },
  "finans": {
   "ad": "Finans Sorumlusu",
   "izin_gruplari": [
    "satis",
    "finans",
    "rapor"
   ]
  },
  "analist": {
   "ad": "Analist",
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
   "ad": "Örnek Antrenör 1",
   "bas_harf": "ÖA",
   "unvan": "Antrenör ve Satış Sorumlusu",
   "eposta": "ornek.antrenor1@dadafit.ornek"
  },
  "destek": {
   "ad": "Örnek Antrenör 11",
   "bas_harf": "ÖA",
   "unvan": "Destek Uzmanı",
   "eposta": "ornek.antrenor11@dadafit.ornek"
  },
  "finans": {
   "ad": "Örnek Antrenör 2",
   "bas_harf": "ÖA",
   "unvan": "Finans Sorumlusu",
   "eposta": "ornek.antrenor2@dadafit.ornek"
  },
  "super": {
   "ad": "Örnek Yönetici 1",
   "bas_harf": "ÖY",
   "unvan": "Süper Admin",
   "eposta": "ornek.yonetici1@dadafit.ornek"
  },
  "gyy": {
   "ad": "Örnek Editör 15",
   "bas_harf": "ÖE",
   "unvan": "İçerik Müdürü",
   "eposta": "ornek.editor15@dadafit.ornek"
  },
  "editor": {
   "ad": "Örnek Editör 11",
   "bas_harf": "ÖE",
   "unvan": "Hareket Editörü",
   "eposta": "ornek.editor11@dadafit.ornek"
  },
  "kat-ed": {
   "ad": "Örnek Editör 12",
   "bas_harf": "ÖE",
   "unvan": "Spor Editörü",
   "eposta": "ornek.editor12@dadafit.ornek"
  },
  "sosyal": {
   "ad": "Örnek Editör 14",
   "bas_harf": "ÖE",
   "unvan": "Sosyal Medya Uzmanı",
   "eposta": "ornek.editor14@dadafit.ornek"
  },
  "analist": {
   "ad": "Örnek Analist 1",
   "bas_harf": "ÖA",
   "unvan": "Analist",
   "eposta": "ornek.analist1@dadafit.ornek"
  }
 },
 "medya": {
  "_not": "DadaFit medya havuzu. Görseller fit-gorsel-pilot karelerinden (onay bekliyor).",
  "kok": "veri/gorsel/",
  "kucuk": "veri/gorsel/kucuk/",
  "gorseller": [
   {
    "dosya": "egzersiz-chin-up.jpg",
    "ad": "Barfiks çekişi",
    "klasor": "DadaFit",
    "kaynak": "DadaFit görsel pilotu",
    "olcu": "1600×1200",
    "etiket": {
     "kategori": "Egzersiz",
     "kisiler": [],
     "etiketler": [
      "barfiks",
      "sırt",
      "salon"
     ]
    }
   },
   {
    "dosya": "egzersiz-kettlebell-swing.jpg",
    "ad": "Kettlebell",
    "klasor": "DadaFit",
    "kaynak": "DadaFit görsel pilotu",
    "olcu": "1600×1200",
    "etiket": {
     "kategori": "Ekipman",
     "kisiler": [],
     "etiketler": [
      "kettlebell",
      "kuvvet"
     ]
    }
   },
   {
    "dosya": "fittesti-denge.jpg",
    "ad": "Tek ayak denge testi",
    "klasor": "DadaFit",
    "kaynak": "DadaFit görsel pilotu",
    "olcu": "1600×900",
    "etiket": {
     "kategori": "Fit testi",
     "kisiler": [],
     "etiketler": [
      "denge",
      "test",
      "salon"
     ]
    }
   },
   {
    "dosya": "olusturucu-bant-rig.jpg",
    "ad": "Antrenman istasyonu",
    "klasor": "DadaFit",
    "kaynak": "DadaFit görsel pilotu",
    "olcu": "1600×686",
    "etiket": {
     "kategori": "Salon",
     "kisiler": [],
     "etiketler": [
      "rig",
      "bant",
      "salon"
     ]
    }
   },
   {
    "dosya": "program-dambil-tam-vucut.jpg",
    "ad": "Dambıl ve mat",
    "klasor": "DadaFit",
    "kaynak": "DadaFit görsel pilotu",
    "olcu": "1600×900",
    "etiket": {
     "kategori": "Ekipman",
     "kisiler": [],
     "etiketler": [
      "dambıl",
      "mat",
      "ev"
     ]
    }
   },
   {
    "dosya": "program-evde-hiit.jpg",
    "ad": "Evde HIIT · squat",
    "klasor": "DadaFit",
    "kaynak": "DadaFit görsel pilotu",
    "olcu": "1600×900",
    "etiket": {
     "kategori": "Program",
     "kisiler": [],
     "etiketler": [
      "HIIT",
      "squat",
      "ev"
     ]
    }
   },
   {
    "dosya": "program-kosuya-ilk-adim.jpg",
    "ad": "Parkta koşu",
    "klasor": "DadaFit",
    "kaynak": "DadaFit görsel pilotu",
    "olcu": "1600×900",
    "etiket": {
     "kategori": "Program",
     "kisiler": [],
     "etiketler": [
      "koşu",
      "açık hava"
     ]
    }
   },
   {
    "dosya": "rehber-isinma-esneme.jpg",
    "ad": "Isınma ve esneme",
    "klasor": "DadaFit",
    "kaynak": "DadaFit görsel pilotu",
    "olcu": "1600×900",
    "etiket": {
     "kategori": "Egzersiz",
     "kisiler": [],
     "etiketler": [
      "esneme",
      "ısınma"
     ]
    }
   }
  ],
  "etiket_havuzu": {
   "kategoriler": [
    "Egzersiz",
    "Program",
    "Fit testi",
    "Ekipman",
    "Salon",
    "Etkinlik",
    "Kampanya"
   ],
   "kisiler": [
    {
     "ad": "DadaFit",
     "kisaltma": "",
     "tur": "Kurum"
    }
   ],
   "etiketler": [
    "HIIT",
    "açık hava",
    "bant",
    "barfiks",
    "dambıl",
    "denge",
    "esneme",
    "ev",
    "kettlebell",
    "koşu",
    "kuvvet",
    "mat",
    "rig",
    "salon",
    "squat",
    "sırt",
    "test",
    "ısınma"
   ]
  }
 },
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
  "hareket.egzersizler": {
   "baslik": "DadaFit Egzersizleri",
   "ikon": "fa-dumbbell",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.egzersiz-degisikligi": {
   "baslik": "Egzersiz Düzenlemesi",
   "ikon": "fa-dumbbell",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.egzersiz-onaylari": {
   "baslik": "Egzersiz Düzenleme Onayları",
   "ikon": "fa-dumbbell",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.egzersiz": {
   "baslik": "Egzersiz Düzenle",
   "ikon": "fa-dumbbell",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.rehber": {
   "baslik": "Hareket Rehberi",
   "ikon": "fa-book-open",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.rehber-sayfa": {
   "baslik": "Rehber Sayfası",
   "ikon": "fa-book-open",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.rehber-ana-sayfa": {
   "baslik": "Rehber Ana Sayfası",
   "ikon": "fa-book-open",
   "modul_ad": "Hareket Merkezi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.sozluk": {
   "baslik": "Spor Sözlüğü",
   "ikon": "fa-spell-check",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.terim": {
   "baslik": "Sözlük Terimi",
   "ikon": "fa-spell-check",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.sozluk-kategorileri": {
   "baslik": "Sözlük Kategorileri",
   "ikon": "fa-layer-group",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.sozluk-kategori": {
   "baslik": "Sözlük Kategorisi",
   "ikon": "fa-layer-group",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.anatomi": {
   "baslik": "Anatomi Haritası",
   "ikon": "fa-person",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.kas": {
   "baslik": "Kas Kaydı",
   "ikon": "fa-person",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.taksonomi": {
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
  "hareket.taksonomi-terim": {
   "baslik": "Taksonomi Terimi",
   "ikon": "fa-tags",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "hareket.form-kocu": {
   "baslik": "Form Koçu",
   "ikon": "fa-person-rays",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": false,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.programlar": {
   "baslik": "Programlar",
   "ikon": "fa-calendar-check",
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
  "program.program": {
   "baslik": "Program Düzenle",
   "ikon": "fa-calendar-check",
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
  "program.program-kurgu": {
   "baslik": "Program Kurgusu",
   "ikon": "fa-diagram-project",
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
  "program.olusturucu": {
   "baslik": "Antrenman Oluşturucu",
   "ikon": "fa-wand-magic-sparkles",
   "modul_ad": "Hareket",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.olusturucu-adim": {
   "baslik": "Oluşturucu Adımı",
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
  "program.programini-bul": {
   "baslik": "Programını Bul",
   "ikon": "fa-compass",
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
  "program.programini-bul-adim": {
   "baslik": "Programını Bul Adımı",
   "ikon": "fa-compass",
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
  "program.testler": {
   "baslik": "Fit Testleri",
   "ikon": "fa-stopwatch",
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
  "program.test": {
   "baslik": "Fit Testi",
   "ikon": "fa-stopwatch",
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
  "program.challenge": {
   "baslik": "Challenge'lar",
   "ikon": "fa-trophy",
   "modul_ad": "Challenge",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "program.challenge-degisikligi": {
   "baslik": "Antrenör Challenge’ı",
   "ikon": "fa-trophy",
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
  "program.challenge-onaylari": {
   "baslik": "Challenge Onayları",
   "ikon": "fa-trophy",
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
  "program.challenge-duzenle": {
   "baslik": "Challenge Düzenle",
   "ikon": "fa-trophy",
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
   "ikon": "fa-medal",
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
  "program.rozet": {
   "baslik": "Rozet",
   "ikon": "fa-medal",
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
  "program.donemler": {
   "baslik": "Dönem Programları",
   "ikon": "fa-calendar",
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
  "program.donem": {
   "baslik": "Dönem",
   "ikon": "fa-calendar",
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
  "antrenor.antrenorler": {
   "baslik": "Antrenörler",
   "ikon": "fa-user-tie",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.antrenor": {
   "baslik": "Antrenör Profili",
   "ikon": "fa-user-tie",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.basvuru": {
   "baslik": "Antrenör Başvurusu",
   "ikon": "fa-user-check",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.hizmetler": {
   "baslik": "Hizmetler ve Satışlar",
   "ikon": "fa-handshake",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.iade-talebi": {
   "baslik": "İade Talebi",
   "ikon": "fa-handshake",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.hizmet": {
   "baslik": "Hizmet Paketi",
   "ikon": "fa-handshake",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.paketler": {
   "baslik": "Paketler ve Özellikler",
   "ikon": "fa-box-open",
   "modul_ad": "Satış",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.paket": {
   "baslik": "Paket Düzenle",
   "ikon": "fa-box-open",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.paket-alimlari": {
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
  "antrenor.paket-alim": {
   "baslik": "Paket Alımı",
   "ikon": "fa-cart-shopping",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.odemeler": {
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
  "antrenor.faturalar": {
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
  "antrenor.fatura": {
   "baslik": "Fatura",
   "ikon": "fa-file-invoice",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.kuponlar": {
   "baslik": "Kuponlar",
   "ikon": "fa-ticket",
   "modul_ad": "Satış",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.kupon": {
   "baslik": "Kupon",
   "ikon": "fa-ticket",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.basvurular": {
   "baslik": "Antrenör Başvuruları",
   "ikon": "fa-user-check",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.panel-hesaplari": {
   "baslik": "Panel Hesapları",
   "ikon": "fa-id-card-clip",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.panel-hesabi": {
   "baslik": "Panel Hesabı",
   "ikon": "fa-id-card-clip",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.odeme-bilgileri": {
   "baslik": "Kimlik, Vergi ve Banka",
   "ikon": "fa-building-columns",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.odeme-bilgisi": {
   "baslik": "Kimlik, Vergi ve Banka Kaydı",
   "ikon": "fa-building-columns",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.profil-onaylari": {
   "baslik": "Profil Değişiklik Onayları",
   "ikon": "fa-user-pen",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.profil-degisikligi": {
   "baslik": "Profil Değişikliği",
   "ikon": "fa-user-pen",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.seanslar": {
   "baslik": "Seans ve Randevular",
   "ikon": "fa-calendar-check",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.antrenor-bul": {
   "baslik": "Antrenör Bul Sihirbazı",
   "ikon": "fa-wand-magic-sparkles",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "antrenor.antrenor-bul-adim": {
   "baslik": "Antrenör Bul Adımı",
   "ikon": "fa-wand-magic-sparkles",
   "modul_ad": "Antrenörler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "satis",
    "finans"
   ]
  },
  "kesif.etkinlikler": {
   "baslik": "Etkinlikler",
   "ikon": "fa-calendar-days",
   "modul_ad": "Etkinlikler",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.etkinlik": {
   "baslik": "Etkinlik Düzenle",
   "ikon": "fa-calendar-days",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.rotalar": {
   "baslik": "Rotalar",
   "ikon": "fa-route",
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
  "kesif.rota": {
   "baslik": "Rota Düzenle",
   "ikon": "fa-route",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.salonlar": {
   "baslik": "Spor Salonları",
   "ikon": "fa-building",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.salon": {
   "baslik": "Spor Salonu",
   "ikon": "fa-building",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.salon-basvurulari": {
   "baslik": "Salon Başvuruları",
   "ikon": "fa-building-circle-check",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.salon-basvuru": {
   "baslik": "Salon Başvurusu",
   "ikon": "fa-building-circle-check",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.sahiplenme": {
   "baslik": "Sahiplenme Talepleri",
   "ikon": "fa-hand",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.sahiplenme-talebi": {
   "baslik": "Sahiplenme Talebi",
   "ikon": "fa-hand",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.salon-onaylari": {
   "baslik": "Salon Değişiklik Onayları",
   "ikon": "fa-pen-ruler",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.salon-degisikligi": {
   "baslik": "Salon Değişikliği",
   "ikon": "fa-pen-ruler",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.deneme-dersleri": {
   "baslik": "Deneme Dersi Talepleri",
   "ikon": "fa-ticket",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.deneme-dersi": {
   "baslik": "Deneme Dersi Talebi",
   "ikon": "fa-ticket",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.isletme-paketleri": {
   "baslik": "Listeleme Paketleri",
   "ikon": "fa-crown",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.isletme-paketi": {
   "baslik": "Listeleme Paketi Düzenle",
   "ikon": "fa-crown",
   "modul_ad": "Keşif",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.salon-bul": {
   "baslik": "Salon Bul Sihirbazı",
   "ikon": "fa-wand-magic-sparkles",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
   ]
  },
  "kesif.salon-bul-adim": {
   "baslik": "Salon Bul Adımı",
   "ikon": "fa-wand-magic-sparkles",
   "modul_ad": "Spor Salonları",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "editor",
    "kat-ed"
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
  "uye.uye-detay": {
   "baslik": "Üye Detayı",
   "ikon": "fa-user",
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
  "uye.uye": {
   "baslik": "Üye Düzenle",
   "ikon": "fa-user-pen",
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
  "uye.destek-talep": {
   "baslik": "Destek Talebi",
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
  "uye.icerik-onayi": {
   "baslik": "İçerik Onayı",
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
  "uye.formlar": {
   "baslik": "Formlar ve Başvurular",
   "ikon": "fa-file-signature",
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
  "uye.form-basvurusu": {
   "baslik": "Form Başvurusu",
   "ikon": "fa-file-signature",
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
  "uye.form-tasarim": {
   "baslik": "Form Tasarımı",
   "ikon": "fa-file-signature",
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
  "uye.bildirim-sablonu": {
   "baslik": "Bildirim Şablonu",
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
  "uye.metin-sablonu": {
   "baslik": "Metin Şablonu",
   "ikon": "fa-file-lines",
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
  "uye.duyurular": {
   "baslik": "Duyurular",
   "ikon": "fa-bullhorn",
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
  "uye.duyuru": {
   "baslik": "Duyuru",
   "ikon": "fa-bullhorn",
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
  "uye.sistem-bildirimleri": {
   "baslik": "Sistem Bildirimleri",
   "ikon": "fa-bell-concierge",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy",
    "destek",
    "sosyal"
   ]
  },
  "uye.degerlendirmeler": {
   "baslik": "Değerlendirmeler",
   "ikon": "fa-star",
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
  "uye.mesaj-denetimi": {
   "baslik": "Mesaj Denetimi",
   "ikon": "fa-comment-slash",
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
  "uye.davetler": {
   "baslik": "Davet ve Referans",
   "ikon": "fa-user-group",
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
  "uye.veri-talepleri": {
   "baslik": "Veri ve İzin Talepleri",
   "ikon": "fa-user-shield",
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
  "uye.veri-talebi": {
   "baslik": "Veri Talebi",
   "ikon": "fa-user-shield",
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
   "baslik": "Medya Kaydı",
   "ikon": "fa-photo-film",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.menu": {
   "baslik": "Menü ve Navigasyon",
   "ikon": "fa-bars-staggered",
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
  "site.sss-soru": {
   "baslik": "Soru Düzenle",
   "ikon": "fa-circle-question",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.sss-konu": {
   "baslik": "Konu Düzenle",
   "ikon": "fa-folder-tree",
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
  "site.reklam-kampanya": {
   "baslik": "Reklam Kampanyası",
   "ikon": "fa-rectangle-ad",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.reklam-alani": {
   "baslik": "Reklam Alanı",
   "ikon": "fa-table-cells-large",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.arama": {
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
  "site.arama-kurali": {
   "baslik": "Arama Kuralı",
   "ikon": "fa-magnifying-glass",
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
   "ikon": "fa-diamond-turn-right",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.yonlendirme": {
   "baslik": "Yönlendirme",
   "ikon": "fa-diamond-turn-right",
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
   "ikon": "fa-language",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.ceviri": {
   "baslik": "Çeviri Anahtarı",
   "ikon": "fa-language",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.aktarim": {
   "baslik": "İçe ve Dışa Aktarım",
   "ikon": "fa-right-left",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.gorevler": {
   "baslik": "Görevler",
   "ikon": "fa-list-check",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.gorev": {
   "baslik": "Zamanlanmış Görev",
   "ikon": "fa-list-check",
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
   "ikon": "fa-house",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.ana-sayfa-blok": {
   "baslik": "Ana Sayfa Bloğu",
   "ikon": "fa-house",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.partner-basvurulari": {
   "baslik": "Partner Başvuruları",
   "ikon": "fa-handshake-angle",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.partner-basvurusu": {
   "baslik": "Partner Başvurusu",
   "ikon": "fa-handshake-angle",
   "modul_ad": "Site Yönetimi",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "site.kapsam": {
   "baslik": "Arayüz Kapsamı",
   "ikon": "fa-sitemap",
   "modul_ad": "Site Yönetimi",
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
  "site-ayarlari.fit-ayarlar": {
   "baslik": "DadaFit Ayar Kayıtları",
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
  "entegrasyonlar.fit-servisler": {
   "baslik": "DadaFit Servis Bağlantıları",
   "ikon": "fa-plug",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super"
   ]
  },
  "entegrasyonlar.fit-servis": {
   "baslik": "DadaFit Servis Bağlantısı",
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
  "yasal-metinler.fit-metinler": {
   "baslik": "DadaFit Metin Sürümleri",
   "ikon": "fa-scale-balanced",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "yasal-metinler.fit-metin": {
   "baslik": "DadaFit Metin Sürümü",
   "ikon": "fa-scale-balanced",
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
  "sayfalar.fit-sayfalar": {
   "baslik": "DadaFit Sayfaları ve SEO",
   "ikon": "fa-file-lines",
   "modul_ad": "Sistem",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "sayfalar.fit-sayfa": {
   "baslik": "DadaFit Sayfası",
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
  "raporlar.fit-raporlar": {
   "baslik": "DadaFit Raporları",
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
  "raporlar.fit-istatistik": {
   "baslik": "DadaFit İçerik Envanteri",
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
  "denetim-izi.fit-log": {
   "baslik": "DadaFit Log Kayıtları",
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
  "sistem-sagligi.fit-durum": {
   "baslik": "DadaFit Servis Durumu",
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
  "reklam.yerlesimler": {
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
  "reklam.ulke": {
   "baslik": "Ülke Düzenle",
   "ikon": "fa-table-cells-large",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.onizleme": {
   "baslik": "Önizleme",
   "ikon": "fa-table-cells-large",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.defter-satiri": {
   "baslik": "Defter Satırı Düzenle",
   "ikon": "fa-table-cells-large",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.arsiv": {
   "baslik": "Reklam Veren Arşivi",
   "ikon": "fa-table-cells-large",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.verenler": {
   "baslik": "Reklam Verenler",
   "ikon": "fa-building",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.nokta": {
   "baslik": "Nokta Düzenle",
   "ikon": "fa-location-crosshairs",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.kreatif": {
   "baslik": "Reklam Kreatifi",
   "ikon": "fa-image",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.kreatifler": {
   "baslik": "Kreatifler",
   "ikon": "fa-image",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.noktalar": {
   "baslik": "Reklam Noktaları",
   "ikon": "fa-location-crosshairs",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.veren": {
   "baslik": "Reklam Veren",
   "ikon": "fa-briefcase",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.konumlar": {
   "baslik": "Konumlar",
   "ikon": "fa-earth-europe",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.paketler": {
   "baslik": "Reklam Paketleri",
   "ikon": "fa-box-open",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.paket": {
   "baslik": "Paket Düzenle",
   "ikon": "fa-box-open",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.takvim": {
   "baslik": "Rezervasyon Takvimi",
   "ikon": "fa-calendar-days",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.teklif": {
   "baslik": "Reklam Teklifi",
   "ikon": "fa-calendar-days",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.teklifler": {
   "baslik": "Reklam Teklifleri",
   "ikon": "fa-calendar-days",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.sektorler": {
   "baslik": "Sektörler",
   "ikon": "fa-industry",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.sektor": {
   "baslik": "Sektör Düzenle",
   "ikon": "fa-industry",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.sehir": {
   "baslik": "Şehir Düzenle",
   "ikon": "fa-industry",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.rapor": {
   "baslik": "Rapor",
   "ikon": "fa-file-lines",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.komisyon": {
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
  "reklam.komisyon-ayarlari": {
   "baslik": "Komisyon Ayarları",
   "ikon": "fa-percent",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.performans": {
   "baslik": "Performans ve Metrikler",
   "ikon": "fa-chart-line",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.raporlar": {
   "baslik": "Reklam Raporları",
   "ikon": "fa-file-lines",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.sponsorluk": {
   "baslik": "Sponsorlar",
   "ikon": "fa-handshake",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.sponsorluk-form": {
   "baslik": "İş Birliği Düzenle",
   "ikon": "fa-handshake",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.sunum-ayarlari": {
   "baslik": "Sunum Ayarları",
   "ikon": "fa-sliders",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.geri-bildirimler": {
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
  "reklam.marka-icerikleri": {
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
  "reklam.marka-icerik-yeni": {
   "baslik": "İçerik Oluştur",
   "ikon": "fa-file-circle-check",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.marka-icerik": {
   "baslik": "Marka İçeriği",
   "ikon": "fa-file-circle-check",
   "modul_ad": "Reklam Satışı",
   "hazir": true,
   "acik": true,
   "roller": [
    "super",
    "gyy"
   ]
  },
  "reklam.geri-bildirim": {
   "baslik": "Reklam Geri Bildirimi",
   "ikon": "fa-comment-dots",
   "modul_ad": "Reklam Satışı",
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
  "hareket": {
   "kapak": {
    "_kaynak": "site: egzersiz-detay .ed-demo ve .disc-fig kart 16:10; kap 1280 px; telefon 390 - 2×16",
    "web": {
     "detay": {
      "oran": "16:9",
      "px": [
       1280,
       720
      ]
     },
     "kart": {
      "oran": "16:10",
      "px": [
       308,
       193
      ]
     }
    },
    "mobil": {
     "kart": {
      "oran": "16:10",
      "px": [
       358,
       224
      ]
     }
    },
    "mobil_webden_kirpilir": true
   },
   "kas": {
    "_kaynak": "kas görseli kare; liste ve telefonda da kare",
    "web": {
     "detay": {
      "oran": "1:1",
      "px": [
       1200,
       1200
      ]
     },
     "kart": {
      "oran": "1:1",
      "px": [
       308,
       308
      ]
     }
    },
    "mobil": {
     "kart": {
      "oran": "1:1",
      "px": [
       358,
       358
      ]
     }
    },
    "mobil_webden_kirpilir": true
   }
  },
  "program": {
   "kapak": {
    "_kaynak": "site: egzersiz-detay .ed-demo ve .disc-fig kart 16:10; kap 1280 px; telefon 390 - 2×16",
    "web": {
     "detay": {
      "oran": "16:9",
      "px": [
       1280,
       720
      ]
     },
     "kart": {
      "oran": "16:10",
      "px": [
       308,
       193
      ]
     }
    },
    "mobil": {
     "kart": {
      "oran": "16:10",
      "px": [
       358,
       224
      ]
     }
    },
    "mobil_webden_kirpilir": true
   }
  },
  "antrenor": {
   "hizmet": {
    "_kaynak": "site: egzersiz-detay .ed-demo ve .disc-fig kart 16:10; kap 1280 px; telefon 390 - 2×16",
    "web": {
     "detay": {
      "oran": "16:9",
      "px": [
       1280,
       720
      ]
     },
     "kart": {
      "oran": "16:10",
      "px": [
       308,
       193
      ]
     }
    },
    "mobil": {
     "kart": {
      "oran": "16:10",
      "px": [
       358,
       224
      ]
     }
    },
    "mobil_webden_kirpilir": true
   }
  },
  "kesif": {
   "kapak": {
    "_kaynak": "site: egzersiz-detay .ed-demo ve .disc-fig kart 16:10; kap 1280 px; telefon 390 - 2×16",
    "web": {
     "detay": {
      "oran": "16:9",
      "px": [
       1280,
       720
      ]
     },
     "kart": {
      "oran": "16:10",
      "px": [
       308,
       193
      ]
     }
    },
    "mobil": {
     "kart": {
      "oran": "16:10",
      "px": [
       358,
       224
      ]
     }
    },
    "mobil_webden_kirpilir": true
   },
   "etkinlik": {
    "_kaynak": "site: egzersiz-detay .ed-demo ve .disc-fig kart 16:10; kap 1280 px; telefon 390 - 2×16",
    "web": {
     "detay": {
      "oran": "2.4:1",
      "px": [
       1280,
       533
      ]
     },
     "kart": {
      "oran": "16:10",
      "px": [
       308,
       193
      ]
     }
    },
    "mobil": {
     "kart": {
      "oran": "16:10",
      "px": [
       358,
       224
      ]
     }
    },
    "mobil_webden_kirpilir": true
   }
  },
  "uye": {
   "duyuru": {
    "_kaynak": "site: egzersiz-detay .ed-demo ve .disc-fig kart 16:10; kap 1280 px; telefon 390 - 2×16",
    "web": {
     "detay": {
      "oran": "16:9",
      "px": [
       1280,
       720
      ]
     },
     "kart": {
      "oran": "16:10",
      "px": [
       308,
       193
      ]
     }
    },
    "mobil": {
     "kart": {
      "oran": "16:10",
      "px": [
       358,
       224
      ]
     }
    },
    "mobil_webden_kirpilir": true
   }
  },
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
