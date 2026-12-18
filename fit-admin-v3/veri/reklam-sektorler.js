/* Reklam sektörleri: Sektörler ve Reklam Verenler listelerinin kayıtlarından. sektor boşsa kayıttaki ad ("yazi") sektör listesinde yok.
   kayit: düzenleme sayfasının ?id= değeri; suz: Reklam Verenler süzgecinin değeri. */
window.KB_SEKTOR = {
 liste: "moduller/reklam/verenler.html?suz-sektor=", form: "moduller/reklam/veren.html?id=",
 sektorler: [
  {"id": "spor-giyimi", "kayit": "spor-giyimi", "ad": "Spor giyimi", "durum": "serbest", "ust": "", "suz": "Spor giyimi"},
  {"id": "kosu-ayakkabisi", "kayit": "kosu-ayakkabisi", "ad": "Koşu ayakkabısı", "durum": "serbest", "ust": "spor-giyimi", "suz": "Koşu ayakkabısı"},
  {"id": "sporcu-besini", "kayit": "sporcu-besini", "ad": "Sporcu besini", "durum": "kisitli", "ust": "", "suz": "Sporcu besini"},
  {"id": "giyilebilir-teknoloji", "kayit": "giyilebilir-teknoloji", "ad": "Giyilebilir teknoloji", "durum": "serbest", "ust": "", "suz": "Giyilebilir teknoloji"},
  {"id": "su-ve-icecek", "kayit": "su-ve-icecek", "ad": "Su ve içecek", "durum": "serbest", "ust": "", "suz": "Su ve içecek"},
  {"id": "spor-ekipmani", "kayit": "spor-ekipmani", "ad": "Spor ekipmanı", "durum": "serbest", "ust": "", "suz": "Spor ekipmanı"},
  {"id": "spor-salonu", "kayit": "spor-salonu", "ad": "Spor salonu", "durum": "serbest", "ust": "", "suz": "Spor salonu"},
  {"id": "fizyoterapi-ve-saglik", "kayit": "fizyoterapi-ve-saglik", "ad": "Fizyoterapi ve sağlık", "durum": "kisitli", "ust": "", "suz": "Fizyoterapi ve sağlık"},
  {"id": "vitamin", "kayit": "vitamin", "ad": "Vitamin", "durum": "kisitli", "ust": "sporcu-besini", "suz": "Vitamin"},
  {"id": "receteli", "kayit": "receteli", "ad": "Reçeteli ilaç ve zayıflama ürünü", "durum": "yasak", "ust": "", "suz": "Reçeteli ilaç ve zayıflama ürünü"},
  {"id": "performans-artirici", "kayit": "performans-artirici", "ad": "Performans artırıcı madde", "durum": "yasak", "ust": "", "suz": "Performans artırıcı madde"}
 ],
 verenler: [
  {"id": "nike", "kayit": "nike", "ad": "Nike", "sektor": "spor-giyimi"},
  {"id": "decathlon", "kayit": "decathlon", "ad": "Decathlon", "sektor": "spor-giyimi"},
  {"id": "macfit", "kayit": "macfit", "ad": "MACFit", "sektor": "spor-salonu"},
  {"id": "asics", "kayit": "asics", "ad": "ASICS", "sektor": "spor-giyimi"},
  {"id": "proteinocean", "kayit": "proteinocean", "ad": "Proteinocean", "sektor": "sporcu-besini"},
  {"id": "garmin", "kayit": "garmin", "ad": "Garmin", "sektor": "giyilebilir-teknoloji"},
  {"id": "erikli", "kayit": "erikli", "ad": "Erikli", "sektor": "", "yazi": "İçecek"},
  {"id": "bauerfeind", "kayit": "bauerfeind", "ad": "Bauerfeind", "sektor": "", "yazi": "Sporcu sağlığı"},
  {"id": "therabody", "kayit": "therabody", "ad": "Therabody", "sektor": "", "yazi": "Sporcu sağlığı"},
  {"id": "solgar", "kayit": "solgar", "ad": "Solgar", "sektor": "", "yazi": "Takviye"},
  {"id": "redbull", "kayit": "redbull", "ad": "Red Bull", "sektor": "", "yazi": "İçecek"},
  {"id": "zuber", "kayit": "zuber", "ad": "Züber", "sektor": "", "yazi": "Gıda"},
  {"id": "salcano", "kayit": "salcano", "ad": "Salcano", "sektor": "spor-ekipmani"}
 ]
};
