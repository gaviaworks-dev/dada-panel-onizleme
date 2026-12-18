/* Reklam markaları: Reklam Verenler ve Kreatifler listelerindeki örnek kayıtlardan. Kayıt başına kimlik: logo, amblem, renk, banner zemini.
   Boş alan: markada kayıtlı değil. kreatifler: [kayıt, ad, marka, gösterim, tıklama] (ölçüm yoksa son ikisi yazılmaz) — "N kreatif etkilenir" sayısı buradan hesaplanır. */
window.KB_REKLAM = {
 markalar: [
  {"id": "kiyi-zeytinyagi", "ad": "Kıyı Zeytinyağı", "veren": "Kıyı Zeytinyağı", "renk": "#5B7F2A", "logo": "kiyi-zeytinyagi-logo.png", "amblem": "kiyi-zeytinyagi-amblem.svg", "zemin": "kiyi-zeytinyagi-zemin.jpg"},
  {"id": "anadolu-kahve-evi", "ad": "Anadolu Kahve Evi", "veren": "Anadolu Kahve Evi", "renk": "#6B3F2A", "logo": "anadolu-kahve-evi-logo.svg", "amblem": "anadolu-kahve-evi-amblem.svg", "zemin": "anadolu-kahve-evi-zemin.svg"},
  {"id": "sofra-mutfak-gerecleri", "ad": "Sofra Mutfak Gereçleri", "veren": "Sofra Mutfak Gereçleri", "renk": "#7A4E2D", "logo": "sofra-mutfak-gerecleri-logo.svg", "amblem": "sofra-mutfak-gerecleri-amblem.svg", "zemin": "sofra-mutfak-gerecleri-zemin.svg"},
  {"id": "lezzet-kapinda", "ad": "Lezzet Kapında", "veren": "Lezzet Kapında", "renk": "#D9381E", "logo": "lezzet-kapinda-logo.svg", "amblem": "lezzet-kapinda-amblem.svg", "zemin": "lezzet-kapinda-zemin.svg"},
  {"id": "taze-pazar", "ad": "Taze Pazar", "veren": "Taze Pazar", "renk": "#2E8B57", "logo": "taze-pazar-logo.svg", "amblem": "taze-pazar-amblem.svg", "zemin": "taze-pazar-zemin.svg"},
  {"id": "volta-elektrikli", "ad": "Volta Elektrikli", "veren": "Volta Elektrikli", "renk": "#1456A0", "logo": "volta-elektrikli-logo.svg", "amblem": "volta-elektrikli-amblem.svg", "zemin": "volta-elektrikli-zemin.svg"},
  {"id": "citir-firin", "ad": "Çıtır Fırın", "veren": "Çıtır Fırın", "renk": "#C98A2B", "logo": "citir-firin-logo.svg", "amblem": "citir-firin-amblem.svg", "zemin": "citir-firin-zemin.svg"},
  {"id": "bag-yolu-bagcilik", "ad": "Bağ Yolu Bağcılık", "veren": "Bağ Yolu Bağcılık", "renk": "#6E1E3A", "logo": "bag-yolu-bagcilik-logo.svg", "amblem": "bag-yolu-bagcilik-amblem.svg", "zemin": "bag-yolu-bagcilik-zemin.svg"}
 ],
 kreatifler: [
  ["hasat-ust-bant", "Hasat üst bant", "Kıyı Zeytinyağı", 42557, 435],
  ["kahve-molasi-native", "Kahve molası native kart", "Anadolu Kahve Evi", 32610, 538],
  ["siparis-noktasi", "Sipariş et noktası", "Lezzet Kapında", 23495, 375],
  ["mutfak-seti-yan", "Mutfak seti yan kutu", "Sofra Mutfak Gereçleri", 0, 0],
  ["volta-sarj-duragi", "Volta şarj durağı", "Volta Elektrikli", 16130, 183],
  ["kis-sepeti-native", "Kış sepeti native kart", "Taze Pazar", 14223, 149]
 ],
 kampanyalar: {"Sızma Hasat Lansmanı": "Kıyı Zeytinyağı", "Kahve Molası Kartı": "Anadolu Kahve Evi", "Sipariş Et Kanalı": "Lezzet Kapında", "Mutfak Seti Tanıtımı": "Sofra Mutfak Gereçleri", "Volta Şarj Durakları": "Volta Elektrikli", "Taze Pazar Kış Sepeti": "Taze Pazar"}
};
