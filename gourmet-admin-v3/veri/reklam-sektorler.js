/* Reklam sektörleri: Sektörler ve Reklam Verenler listelerinin kayıtlarından. sektor boşsa kayıttaki ad ("yazi") sektör listesinde yok.
   kayit: düzenleme sayfasının ?id= değeri; suz: Reklam Verenler süzgecinin değeri. */
window.KB_SEKTOR = {
 liste: "moduller/reklam/verenler.html?suz-sektor=", form: "moduller/reklam/veren.html?id=",
 sektorler: [
  {"id": "gida", "kayit": "gida", "ad": "Gıda", "durum": "serbest", "ust": "", "suz": "gida"},
  {"id": "zeytinyagi", "kayit": "zeytinyagi", "ad": "Zeytinyağı", "durum": "serbest", "ust": "gida", "suz": "zeytinyagi"},
  {"id": "unlu-mamuller", "kayit": "unlu-mamuller", "ad": "Unlu mamuller", "durum": "serbest", "ust": "gida", "suz": "unlu-mamuller"},
  {"id": "icecek", "kayit": "icecek", "ad": "İçecek", "durum": "serbest", "ust": "", "suz": "icecek"},
  {"id": "kahve-ve-cay", "kayit": "kahve-ve-cay", "ad": "Kahve ve çay", "durum": "serbest", "ust": "icecek", "suz": "kahve-ve-cay"},
  {"id": "mutfak-ekipmani", "kayit": "mutfak-ekipmani", "ad": "Mutfak ekipmanı", "durum": "serbest", "ust": "", "suz": "mutfak-ekipmani"},
  {"id": "online-siparis", "kayit": "online-siparis", "ad": "Online sipariş", "durum": "serbest", "ust": "", "suz": "online-siparis"},
  {"id": "saglik-urunleri", "kayit": "saglik-urunleri", "ad": "Sağlık ürünleri", "durum": "kisitli", "ust": "", "suz": "saglik-urunleri"},
  {"id": "alkollu-icki", "kayit": "alkollu-icki", "ad": "Alkollü içki", "durum": "yasak", "ust": "", "suz": "alkollu-icki"}
 ],
 verenler: [
  {"id": "kiyi-zeytinyagi", "kayit": "kiyi-zeytinyagi", "ad": "Kıyı Zeytinyağı", "sektor": "zeytinyagi"},
  {"id": "anadolu-kahve-evi", "kayit": "anadolu-kahve-evi", "ad": "Anadolu Kahve Evi", "sektor": "kahve-ve-cay"},
  {"id": "sofra-mutfak", "kayit": "sofra-mutfak", "ad": "Sofra Mutfak Gereçleri", "sektor": "mutfak-ekipmani"},
  {"id": "lezzet-kapinda", "kayit": "lezzet-kapinda", "ad": "Lezzet Kapında", "sektor": "online-siparis"},
  {"id": "taze-pazar", "kayit": "taze-pazar", "ad": "Taze Pazar", "sektor": "online-siparis"},
  {"id": "volta-elektrikli", "kayit": "volta-elektrikli", "ad": "Volta Elektrikli", "sektor": "", "yazi": "Otomotiv"},
  {"id": "citir-firin", "kayit": "citir-firin", "ad": "Çıtır Fırın", "sektor": "unlu-mamuller"},
  {"id": "bag-yolu", "kayit": "bag-yolu&arsiv=1", "ad": "Bağ Yolu Bağcılık", "sektor": "alkollu-icki"}
 ]
};
