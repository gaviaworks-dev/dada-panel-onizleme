/* Reklam düzenleme sayfalarının örnek kayıtları (sektör, şehir, ülke, defter satırı, sponsorluk, araç modeli).
   ?id= ile gelen kaydın değerleri, bileşenler kurulmadan önce işaretlemeye yazılır; alan adı data-alan-id ile aynıdır. */
window.KB_REKLAM_KAYIT = {
 "sektor": {
  "gida": {"alt": "2 alt sektör", "marka": "Yok", "ad": "Gıda", "aciklama": "Paketli gıda ve şarküteri.", "ust": "", "durum": "serbest", "_ad": "Gıda", "_durum": ["pstat ok", "Serbest"]},
  "zeytinyagi": {"alt": "Yok", "marka": "1 marka", "ad": "Zeytinyağı", "aciklama": "Sızma ve riviera zeytinyağı.", "ust": "gida", "durum": "serbest", "_ad": "Zeytinyağı", "_durum": ["pstat ok", "Serbest"]},
  "unlu-mamuller": {"alt": "Yok", "marka": "1 marka", "ad": "Unlu mamuller", "aciklama": "Fırın, pastane ve hazır hamur.", "ust": "gida", "durum": "serbest", "_ad": "Unlu mamuller", "_durum": ["pstat ok", "Serbest"]},
  "icecek": {"alt": "1 alt sektör", "marka": "Yok", "ad": "İçecek", "aciklama": "Alkolsüz içecekler.", "ust": "", "durum": "serbest", "_ad": "İçecek", "_durum": ["pstat ok", "Serbest"]},
  "kahve-ve-cay": {"alt": "Yok", "marka": "1 marka", "ad": "Kahve ve çay", "aciklama": "Kahve, çay ve demleme ekipmanı.", "ust": "icecek", "durum": "serbest", "_ad": "Kahve ve çay", "_durum": ["pstat ok", "Serbest"]},
  "mutfak-ekipmani": {"alt": "Yok", "marka": "1 marka", "ad": "Mutfak ekipmanı", "aciklama": "Tencere, bıçak ve küçük ev aletleri.", "ust": "", "durum": "serbest", "_ad": "Mutfak ekipmanı", "_durum": ["pstat ok", "Serbest"]},
  "online-siparis": {"alt": "Yok", "marka": "2 marka", "ad": "Online sipariş", "aciklama": "Yemek ve market sipariş kanalları.", "ust": "", "durum": "serbest", "_ad": "Online sipariş", "_durum": ["pstat ok", "Serbest"]},
  "saglik-urunleri": {"alt": "Yok", "marka": "Yok", "ad": "Sağlık ürünleri", "aciklama": "Takviye gıda; yayından önce incelenir.", "ust": "", "durum": "kisitli", "_ad": "Sağlık ürünleri", "_durum": ["pstat wait", "Kısıtlı"]},
  "alkollu-icki": {"alt": "Yok", "marka": "1 marka", "ad": "Alkollü içki", "aciklama": "Türkiye mevzuatı gereği reklamı alınmaz.", "ust": "", "durum": "yasak", "_ad": "Alkollü içki", "_durum": ["pstat warm", "Yasak"]}
 },
 "sehir": {
  "istanbul": {"ad": "İstanbul", "ulke": "Türkiye", "kademe": "Vitrin", "etkin": "1", "eslesme": "İstanbul", "anahtar": "istanbul", "_ad": "İstanbul", "_durum": ["pstat ok", "Etkin"]},
  "izmir": {"ad": "İzmir", "ulke": "Türkiye", "kademe": "Yoğun", "etkin": "1", "eslesme": "İzmir", "anahtar": "izmir", "_ad": "İzmir", "_durum": ["pstat ok", "Etkin"]},
  "ankara": {"ad": "Ankara", "ulke": "Türkiye", "kademe": "Yoğun", "etkin": "1", "eslesme": "Ankara", "anahtar": "ankara", "_ad": "Ankara", "_durum": ["pstat ok", "Etkin"]},
  "antalya": {"ad": "Antalya", "ulke": "Türkiye", "kademe": "Geniş", "etkin": "1", "eslesme": "Antalya", "anahtar": "antalya", "_ad": "Antalya", "_durum": ["pstat ok", "Etkin"]},
  "gaziantep": {"ad": "Gaziantep", "ulke": "Türkiye", "kademe": "—", "etkin": "", "eslesme": "Gaziantep", "anahtar": "gaziantep", "_ad": "Gaziantep", "_durum": ["pstat off", "Pasif"]},
  "berlin": {"ad": "Berlin", "ulke": "Almanya", "kademe": "Vitrin", "etkin": "1", "eslesme": "Berlin", "anahtar": "berlin", "_ad": "Berlin", "_durum": ["pstat ok", "Etkin"]}
 },
 "ulke": {
  "global": {"sehirler": "Şehir yok", "ad": "Global", "kod": "", "etkin": "1", "carpan": "1500", "_ad": "Global", "_durum": ["pstat ok", "Etkin"]},
  "turkiye": {"sehirler": "5 şehir: İstanbul, İzmir, Ankara, Antalya, Gaziantep", "ad": "Türkiye", "kod": "TR", "etkin": "1", "carpan": "1000", "_ad": "Türkiye", "_durum": ["pstat ok", "Etkin"]},
  "almanya": {"sehirler": "1 şehir: Berlin", "ad": "Almanya", "kod": "DE", "etkin": "1", "carpan": "1200", "_ad": "Almanya", "_durum": ["pstat ok", "Etkin"]},
  "hollanda": {"sehirler": "Şehir yok", "ad": "Hollanda", "kod": "NL", "etkin": "", "carpan": "1000", "_ad": "Hollanda", "_durum": ["pstat off", "Pasif"]}
 },
 "defter-satiri": {
  "kasim-2026-lezzet-kapinda": {"tiklama": "212 tıklama (demo sayım) · Önceki dönemlerle uyumlu", "donem": "Kasım 2026", "marka": "Lezzet Kapında", "brut": "51200.00", "iade": "2600.00", "oran": "10", "demo": "1", "_ad": "Kasım 2026 · Lezzet Kapında", "_durum": ["pstat ok", "Açık"]},
  "kasim-2026-taze-pazar": {"tiklama": "0 tıklama (demo sayım) · Satış var, tıklama yok", "donem": "Kasım 2026", "marka": "Taze Pazar", "brut": "23000.00", "iade": "600.00", "oran": "12.5", "demo": "1", "_ad": "Kasım 2026 · Taze Pazar", "_durum": ["pstat ok", "Açık"]},
  "ekim-2026-lezzet-kapinda": {"tiklama": "198 tıklama (demo sayım) · Karşılaştırılamaz", "donem": "Ekim 2026", "marka": "Lezzet Kapında", "brut": "45000.00", "iade": "900.00", "oran": "10", "demo": "1", "_ad": "Ekim 2026 · Lezzet Kapında", "_durum": ["pstat off", "Kilitli"]},
  "ekim-2026-taze-pazar": {"tiklama": "Sayılmadı", "donem": "Ekim 2026", "marka": "Taze Pazar", "brut": "19750.00", "iade": "0.00", "oran": "12.5", "demo": "1", "_ad": "Ekim 2026 · Taze Pazar", "_durum": ["pstat off", "Kilitli"]}
 },
 "sponsorluk-form": {
  "ege-sofralari-ana-sponsorlugu": {"ad": "Ege Sofraları Ana Sponsorluğu", "sponsor": "Kıyı Zeytinyağı", "format": "ana_sponsor", "referans": "SP-2026-014", "baslangic": "2026-12-01", "bitis": "2027-05-31", "gorunen": "Ege Sofraları Ana Sponsorluğu", "_ad": "Ege Sofraları Ana Sponsorluğu", "_durum": ["pstat ok", "Yayında"]},
  "kahvalti-rehberi-icerik-sponsorlugu": {"ad": "Kahvaltı Rehberi İçerik Sponsorluğu", "sponsor": "Anadolu Kahve Evi", "format": "icerik_sponsoru", "referans": "SP-2026-013", "baslangic": "2027-01-01", "bitis": "2027-06-30", "gorunen": "Kahvaltı Rehberi İçerik Sponsorluğu", "_ad": "Kahvaltı Rehberi İçerik Sponsorluğu", "_durum": ["pstat info", "Zamanlandı"]},
  "ev-mutfagi-kategori-sponsorlugu": {"ad": "Ev Mutfağı Kategori Sponsorluğu", "sponsor": "Sofra Mutfak Gereçleri", "format": "kategori_sponsoru", "referans": "SP-2026-012", "baslangic": "2027-01-15", "bitis": "2027-07-14", "gorunen": "Ev Mutfağı Kategori Sponsorluğu", "_ad": "Ev Mutfağı Kategori Sponsorluğu", "_durum": ["pstat info", "Onaylandı"]},
  "hasat-festivali-etkinlik-ortakligi": {"ad": "Hasat Festivali Etkinlik Ortaklığı", "sponsor": "Taze Pazar", "format": "kampanya_etkinlik", "referans": "—", "baslangic": "", "bitis": "", "gorunen": "Hasat Festivali Etkinlik Ortaklığı", "_ad": "Hasat Festivali Etkinlik Ortaklığı", "_durum": ["pstat wait", "İncelemede"]},
  "sarj-rotasi-icerik-sponsorlugu": {"ad": "Şarj Rotası İçerik Sponsorluğu", "sponsor": "Volta Elektrikli", "format": "icerik_sponsoru", "referans": "—", "baslangic": "", "bitis": "", "gorunen": "Şarj Rotası İçerik Sponsorluğu", "_ad": "Şarj Rotası İçerik Sponsorluğu", "_durum": ["pstat off", "Taslak"]},
  "firin-haftasi-etkinlik-ortakligi": {"ad": "Fırın Haftası Etkinlik Ortaklığı", "sponsor": "Çıtır Fırın", "format": "kampanya_etkinlik", "referans": "SP-2026-009", "baslangic": "2026-09-01", "bitis": "2026-09-30", "gorunen": "Fırın Haftası Etkinlik Ortaklığı", "_ad": "Fırın Haftası Etkinlik Ortaklığı", "_durum": ["pstat off", "Sona erdi"]}
 },
 "arac-modeli": {
  "volta-kent2026": {"kreatif": "1 kreatif", "model": "Kent", "kaynak": "Üreticinin teknik veri sayfası", "menzil": "410", "batarya": "58.0", "soket": "CCS (Type 2)|Type 2 (Socket Only)", "durum": "aktif", "marka": "Volta", "yil": "2026", "_ad": "Volta Kent (2026)", "_durum": ["pstat ok", "Aktif"]},
  "volta-kent-uzun-menzil2026": {"kreatif": "1 kreatif", "model": "Kent Uzun Menzil", "kaynak": "Üreticinin teknik veri sayfası", "menzil": "560", "batarya": "82.0", "soket": "CCS (Type 2)|Type 2 (Socket Only)", "durum": "aktif", "marka": "Volta", "yil": "2026", "_ad": "Volta Kent Uzun Menzil (2026)", "_durum": ["pstat ok", "Aktif"]},
  "volta-yol2027": {"kreatif": "Bağlı kreatif yok", "model": "Yol", "kaynak": "Üreticinin basın bülteni", "menzil": "495", "batarya": "74.5", "soket": "CCS (Type 2)", "durum": "aktif", "marka": "Volta", "yil": "2027", "_ad": "Volta Yol (2027)", "_durum": ["pstat ok", "Aktif"]},
  "volta-mini2024": {"kreatif": "Bağlı kreatif yok", "model": "Mini", "kaynak": "Üreticinin teknik veri sayfası", "menzil": "", "batarya": "", "soket": "Type 2 (Tethered Connector)", "durum": "pasif", "marka": "Volta", "yil": "2024", "_ad": "Volta Mini (2024)", "_durum": ["pstat off", "Pasif"]}
 }
};
(function(){
  var M = document.querySelector('[data-rk-kayit]'); if (!M || /[?&]yeni=1/.test(location.search)) return;
  var R = window.KB_REKLAM_KAYIT[M.getAttribute('data-rk-kayit')], id = new URLSearchParams(location.search).get('id'), K = R[id] || R[Object.keys(R)[0]];
  function her(s, k, f){ Array.prototype.forEach.call(k.querySelectorAll(s), f); }
  her('[data-kayit-baslik]', M, function(e){ e.textContent = K._ad; }); her('[data-kayit-durum]', M, function(e){ e.className = K._durum[0]; e.textContent = K._durum[1]; });
  document.title = K._ad + ' · ' + document.title.split(' · ').slice(1).join(' · ');
  her('[data-alan-id]', M, function(e){
    var v = K[e.getAttribute('data-alan-id')]; if (v == null) return;
    if (e.matches('input[type=checkbox]')) e.toggleAttribute('checked', !!v);
    else if (e.matches('input')) e.setAttribute('value', v);
    else if (e.matches('textarea')) e.textContent = v;
    else { e.setAttribute('data-deger', v); if (!e.classList.contains('kb-secim')) return; e.classList.toggle('is-dolu', v !== ''); her('.kb-secim-liste [data-deger]', e, function(b){ var x = v !== '' && b.getAttribute('data-deger') === v; b.classList.toggle('is-sec', x); if (x) e.querySelector('.ks-deger').textContent = b.getAttribute('data-ad'); }); }
  });
})();
