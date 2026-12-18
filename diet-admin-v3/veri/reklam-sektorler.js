/* Reklam sektörleri: Sektörler ve Reklam Verenler listelerinin kayıtlarından. sektor boşsa kayıttaki ad ("yazi") sektör listesinde yok.
   kayit: düzenleme sayfasının ?id= değeri; suz: Reklam Verenler süzgecinin değeri. */
window.KB_SEKTOR = {
 liste: "moduller/site/reklam-verenler.html?suz-suz=", form: "moduller/site/reklam-veren-form.html?id=",
 sektorler: [
  {"id": "sut-urunleri", "kayit": "1", "ad": "Süt ürünleri", "durum": "serbest", "ust": "", "suz": "sut-urunleri"},
  {"id": "et-tavuk-ve-sarkuteri", "kayit": "2", "ad": "Et, tavuk ve şarküteri", "durum": "serbest", "ust": "", "suz": "et-tavuk-ve-sarkuteri"},
  {"id": "bakliyat-pirinc-ve-makarna", "kayit": "3", "ad": "Bakliyat, pirinç ve makarna", "durum": "serbest", "ust": "", "suz": "bakliyat-pirinc-ve-makarna"},
  {"id": "un-maya-ve-unlu-mamul", "kayit": "4", "ad": "Un, maya ve unlu mamul", "durum": "serbest", "ust": "", "suz": "un-maya-ve-unlu-mamul"},
  {"id": "sivi-yag-ve-zeytinyagi", "kayit": "5", "ad": "Sıvı yağ ve zeytinyağı", "durum": "serbest", "ust": "", "suz": "sivi-yag-ve-zeytinyagi"},
  {"id": "salca-sos-ve-konserve", "kayit": "6", "ad": "Salça, sos ve konserve", "durum": "serbest", "ust": "", "suz": "salca-sos-ve-konserve"},
  {"id": "baharat", "kayit": "7", "ad": "Baharat", "durum": "serbest", "ust": "", "suz": "baharat"},
  {"id": "alkolsuz-icecek", "kayit": "8", "ad": "Alkolsüz içecek", "durum": "serbest", "ust": "", "suz": "alkolsuz-icecek"},
  {"id": "atistirmalik-ve-tatli", "kayit": "9", "ad": "Atıştırmalık ve tatlı", "durum": "serbest", "ust": "", "suz": "atistirmalik-ve-tatli"},
  {"id": "dondurulmus-gida", "kayit": "10", "ad": "Dondurulmuş gıda", "durum": "serbest", "ust": "", "suz": "dondurulmus-gida"},
  {"id": "tencere-tava-ve-sofra", "kayit": "11", "ad": "Tencere, tava ve sofra", "durum": "serbest", "ust": "", "suz": "tencere-tava-ve-sofra"},
  {"id": "kucuk-ev-aletleri", "kayit": "12", "ad": "Küçük ev aletleri", "durum": "serbest", "ust": "", "suz": "kucuk-ev-aletleri"},
  {"id": "beyaz-esya-ve-ankastre", "kayit": "13", "ad": "Beyaz eşya ve ankastre", "durum": "serbest", "ust": "", "suz": "beyaz-esya-ve-ankastre"},
  {"id": "market-ve-online-market", "kayit": "14", "ad": "Market ve online market", "durum": "serbest", "ust": "", "suz": "market-ve-online-market"},
  {"id": "yemek-ve-market-teslimati", "kayit": "15", "ad": "Yemek ve market teslimatı", "durum": "serbest", "ust": "", "suz": "yemek-ve-market-teslimati"},
  {"id": "diger", "kayit": "16", "ad": "Diğer", "durum": "serbest", "ust": "", "suz": "diger"},
  {"id": "devam-formulu", "kayit": "17", "ad": "Devam formülü", "durum": "kisitli", "ust": "", "suz": "devam-formulu"},
  {"id": "takviye-edici-gida", "kayit": "18", "ad": "Takviye edici gıda", "durum": "kisitli", "ust": "", "suz": "takviye-edici-gida"},
  {"id": "saglik-ve-beslenme-beyanli-gida", "kayit": "19", "ad": "Sağlık ve beslenme beyanlı gıda", "durum": "kisitli", "ust": "", "suz": "saglik-ve-beslenme-beyanli-gida"},
  {"id": "yagi-tuzu-sekeri-yuksek-gida", "kayit": "20", "ad": "Yağı, tuzu, şekeri yüksek gıda", "durum": "kisitli", "ust": "", "suz": "yagi-tuzu-sekeri-yuksek-gida"}
 ],
 verenler: [
  {"id": "alpro", "kayit": "alpro", "ad": "Alpro", "sektor": "sut-urunleri"},
  {"id": "baca-organik", "kayit": "baca-organik", "ad": "Baca Organik", "sektor": "un-maya-ve-unlu-mamul"},
  {"id": "bigjoy-sports", "kayit": "bigjoy-sports", "ad": "Bigjoy Sports", "sektor": "diger"},
  {"id": "corny", "kayit": "corny", "ad": "Corny", "sektor": "atistirmalik-ve-tatli"},
  {"id": "decathlon", "kayit": "decathlon", "ad": "Decathlon", "sektor": "diger"},
  {"id": "dr-sch-r", "kayit": "dr-sch-r", "ad": "Dr. Schär", "sektor": "un-maya-ve-unlu-mamul"},
  {"id": "erikli", "kayit": "erikli", "ad": "Erikli", "sektor": "alkolsuz-icecek"},
  {"id": "eti-lifalif", "kayit": "eti-lifalif", "ad": "Eti Lifalif", "sektor": "atistirmalik-ve-tatli"},
  {"id": "hardline-nutrition", "kayit": "hardline-nutrition", "ad": "Hardline Nutrition", "sektor": "diger"},
  {"id": "humm-organic", "kayit": "humm-organic", "ad": "Humm Organic", "sektor": "atistirmalik-ve-tatli"},
  {"id": "kizilay-maden-suyu", "kayit": "kizilay-maden-suyu", "ad": "Kızılay Maden Suyu", "sektor": "alkolsuz-icecek"},
  {"id": "liv-hospital", "kayit": "liv-hospital", "ad": "Liv Hospital", "sektor": "", "yazi": "Sağlık hizmeti"},
  {"id": "macrocenter", "kayit": "macrocenter", "ad": "Macrocenter", "sektor": "market-ve-online-market"},
  {"id": "medical-park", "kayit": "medical-park", "ad": "Medical Park", "sektor": "", "yazi": "Sağlık hizmeti"},
  {"id": "medicana", "kayit": "medicana", "ad": "Medicana", "sektor": "", "yazi": "Sağlık hizmeti"},
  {"id": "memorial", "kayit": "memorial", "ad": "Memorial", "sektor": "", "yazi": "Sağlık hizmeti"},
  {"id": "migros-sanal-market", "kayit": "migros-sanal-market", "ad": "Migros Sanal Market", "sektor": "market-ve-online-market"},
  {"id": "pinar", "kayit": "pinar", "ad": "Pınar", "sektor": "sut-urunleri"},
  {"id": "saf-nutrition", "kayit": "saf-nutrition", "ad": "Saf Nutrition", "sektor": "atistirmalik-ve-tatli"},
  {"id": "sutas", "kayit": "sutas", "ad": "Sütaş", "sektor": "sut-urunleri"}
 ]
};
