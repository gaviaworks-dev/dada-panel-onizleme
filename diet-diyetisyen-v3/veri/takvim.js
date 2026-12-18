/* Takvim verisi: haftalık müsaitlik, randevular ve kapalı günler. Müsaitlik, takvim ve randevu formu aynı veriyi okur (takvim/takvim-ortak.js).
   gun: 0 Pazartesi … 6 Pazar · aralik: [başlangıç, bitiş] çalışma aralıkları · acik: [başlangıç, bitiş, "online" | "yuz" | "ikisi"]
   sure ve bosluk dakikadır; saat kutuları bu ayardan üretilir. Kaydedilen değişiklik tarayıcıda tutulur, bu dosya değişmez. */
window.KB_TAKVIM = {
 hafta: {"sure": 60, "bosluk": 0, "yer": "Kadıköy, İstanbul · Örnek Beslenme Merkezi", "gunler": [
   {"aralik": [["08.00", "11.00"], ["12.00", "13.00"], ["17.00", "21.00"]], "acik": [["08.00", "11.00", "online"], ["12.00", "13.00", "online"], ["17.00", "21.00", "ikisi"]]},
   {"aralik": [["08.00", "11.00"], ["12.00", "13.00"], ["17.00", "21.00"]], "acik": [["08.00", "11.00", "online"], ["12.00", "13.00", "online"], ["17.00", "21.00", "yuz"]]},
   {"aralik": [["08.00", "11.00"], ["12.00", "13.00"], ["17.00", "21.00"]], "acik": [["08.00", "11.00", "online"], ["12.00", "13.00", "online"], ["17.00", "21.00", "ikisi"]]},
   {"aralik": [["08.00", "11.00"], ["12.00", "13.00"], ["17.00", "21.00"]], "acik": [["08.00", "11.00", "online"], ["12.00", "13.00", "online"], ["17.00", "21.00", "yuz"]]},
   {"aralik": [["08.00", "11.00"], ["12.00", "13.00"], ["17.00", "21.00"]], "acik": [["08.00", "11.00", "online"], ["12.00", "13.00", "online"], ["17.00", "21.00", "ikisi"]]},
   {"aralik": [["10.00", "12.00"]], "acik": [["10.00", "11.00", "online"], ["11.00", "12.00", "yuz"]]},
   {"aralik": [], "acik": []}
 ]},
 seanslar: [
  {"id": "01-12-2026-18-00", "tarih": "2026-12-01", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Burak Çelik", "tam": "Burak Çelik", "danisan": "burak-celik", "konu": "Birebir randevu", "durum": "iptal-edildi"},
  {"id": "02-12-2026-10-00", "tarih": "2026-12-02", "bas": "10.00", "bit": "11.00", "tur": "online", "ad": "Can Öztürk", "tam": "Can Öztürk", "danisan": "can-ozturk", "konu": "Check-in görüşmesi", "durum": "tamamlandi"},
  {"id": "03-12-2026-09-00", "tarih": "2026-12-03", "bas": "09.00", "bit": "10.00", "tur": "online", "ad": "Selin Koç", "tam": "Selin Koç", "danisan": "selin-koc", "konu": "Check-in görüşmesi", "durum": "gelmedi"},
  {"id": "04-12-2026-08-00", "tarih": "2026-12-04", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Melis Karaca", "tam": "Melis Karaca", "danisan": "melis-karaca", "konu": "Birebir randevu", "durum": "ertelendi"},
  {"id": "07-12-2026-08-00", "tarih": "2026-12-07", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Melis Karaca", "tam": "Melis Karaca", "danisan": "melis-karaca", "konu": "Birebir randevu", "durum": "tamamlandi"},
  {"id": "07-12-2026-18-00", "tarih": "2026-12-07", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Tuna Erdoğan", "tam": "Tuna Erdoğan", "danisan": "tuna-erdogan", "konu": "Birebir randevu", "durum": "tamamlandi"},
  {"id": "08-12-2026-09-00", "tarih": "2026-12-08", "bas": "09.00", "bit": "10.00", "tur": "online", "ad": "Ceren Duman", "tam": "Ceren Duman", "danisan": "ceren-duman", "konu": "Birebir randevu", "durum": "tamamlandi"},
  {"id": "08-12-2026-19-00", "tarih": "2026-12-08", "bas": "19.00", "bit": "20.00", "tur": "yuz", "ad": "Deniz Yıldız", "tam": "Deniz Yıldız", "danisan": "deniz-yildiz", "konu": "Birebir randevu", "durum": "tamamlandi"},
  {"id": "09-12-2026-08-00", "tarih": "2026-12-09", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Melis Karaca", "tam": "Melis Karaca", "danisan": "melis-karaca", "konu": "Birebir randevu", "durum": "tamamlandi"},
  {"id": "09-12-2026-18-00", "tarih": "2026-12-09", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Tuna Erdoğan", "tam": "Tuna Erdoğan", "danisan": "tuna-erdogan", "konu": "Birebir randevu", "durum": "ertelendi"},
  {"id": "12-12-2026-08-00", "tarih": "2026-12-12", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Melis Karaca", "tam": "Melis Karaca", "danisan": "melis-karaca", "konu": "Birebir randevu", "durum": "sonuc-bekliyor"},
  {"id": "12-12-2026-18-00", "tarih": "2026-12-12", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Tuna Erdoğan", "tam": "Tuna Erdoğan", "danisan": "tuna-erdogan", "konu": "Birebir randevu", "durum": "sonuc-bekliyor"},
  {"id": "14-12-2026-08-00", "tarih": "2026-12-14", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Melis Karaca", "tam": "Melis Karaca", "danisan": "melis-karaca", "konu": "Birebir randevu", "durum": "planlandi"},
  {"id": "14-12-2026-18-00", "tarih": "2026-12-14", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Tuna Erdoğan", "tam": "Tuna Erdoğan", "danisan": "tuna-erdogan", "konu": "Birebir randevu", "durum": "planlandi"},
  {"id": "15-12-2026-09-00", "tarih": "2026-12-15", "bas": "09.00", "bit": "10.00", "tur": "online", "ad": "Ceren Duman", "tam": "Ceren Duman", "danisan": "ceren-duman", "konu": "Birebir randevu", "durum": "planlandi"},
  {"id": "15-12-2026-19-00", "tarih": "2026-12-15", "bas": "19.00", "bit": "20.00", "tur": "yuz", "ad": "Deniz Yıldız", "tam": "Deniz Yıldız", "danisan": "deniz-yildiz", "konu": "Birebir randevu", "durum": "planlandi"},
  {"id": "16-12-2026-08-00", "tarih": "2026-12-16", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Melis Karaca", "tam": "Melis Karaca", "danisan": "melis-karaca", "konu": "Birebir randevu", "durum": "planlandi"},
  {"id": "16-12-2026-18-00", "tarih": "2026-12-16", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Tuna Erdoğan", "tam": "Tuna Erdoğan", "danisan": "tuna-erdogan", "konu": "Birebir randevu", "durum": "planlandi"},
  {"id": "17-12-2026-12-00", "tarih": "2026-12-17", "bas": "12.00", "bit": "13.00", "tur": "online", "ad": "Gizem Yalçın", "tam": "Gizem Yalçın", "danisan": "gizem-yalcin", "konu": "Tanışma görüşmesi", "durum": "onay-bekliyor"},
  {"id": "18-12-2026-09-00", "tarih": "2026-12-18", "bas": "09.00", "bit": "10.00", "tur": "online", "ad": "Ceren Duman", "tam": "Ceren Duman", "danisan": "ceren-duman", "konu": "Birebir randevu", "durum": "planlandi"},
  {"id": "19-12-2026-10-00", "tarih": "2026-12-19", "bas": "10.00", "bit": "11.00", "tur": "online", "ad": "Can Öztürk", "tam": "Can Öztürk", "danisan": "can-ozturk", "konu": "Check-in görüşmesi", "durum": "planlandi"}
 ],
 kapali: [["2026-10-29", "2026-10-29", "Resmî tatil"], ["2026-12-31", "2027-01-01", "Yılbaşı"], ["2027-01-18", "2027-01-24", "Yıllık izin"], ["2027-02-06", "2027-02-06", "Eğitim"]]
};
/* "canli-" ile başlayan ekranların kendi örneği */
window.KB_TAKVIM.canli = {
 hafta: {"sure": 45, "bosluk": 15, "yer": "Klinik", "gunler": [
   {"aralik": [["09.00", "17.00"]], "acik": [["09.00", "10.00", "online"], ["10.00", "11.00", "yuz"], ["11.00", "17.00", "online"]]},
   {"aralik": [["09.00", "17.00"]], "acik": [["09.00", "15.00", "online"], ["15.00", "16.00", "yuz"], ["16.00", "17.00", "online"]]},
   {"aralik": [["09.00", "17.00"]], "acik": [["09.00", "17.00", "online"]]},
   {"aralik": [["09.00", "17.00"]], "acik": [["09.00", "17.00", "online"]]},
   {"aralik": [["09.00", "17.00"]], "acik": [["09.00", "17.00", "online"]]},
   {"aralik": [], "acik": []},
   {"aralik": [], "acik": []}
 ]},
 seanslar: [
  {"id": "07-12-2026-10-00", "tarih": "2026-12-07", "bas": "10.00", "bit": "10.45", "tur": "online", "ad": "Gizem Yalçın", "tam": "Gizem Yalçın", "danisan": "gizem-yalcin", "konu": "Randevu", "durum": "tamamlandi"},
  {"id": "08-12-2026-14-00", "tarih": "2026-12-08", "bas": "14.00", "bit": "15.00", "tur": "yuz", "ad": "Ceren Duman", "tam": "Ceren Duman", "danisan": "ceren-duman", "konu": "Randevu", "durum": "tamamlandi"},
  {"id": "09-12-2026-11-00", "tarih": "2026-12-09", "bas": "11.00", "bit": "11.45", "tur": "online", "ad": "Dada Üye", "tam": "Dada Üye", "danisan": "dada-uye", "konu": "Randevu", "durum": "gelmedi"},
  {"id": "10-12-2026-15-00", "tarih": "2026-12-10", "bas": "15.00", "bit": "15.45", "tur": "online", "ad": "Alp Doğru", "tam": "Alp Doğru", "danisan": "alp-dogru", "konu": "Randevu", "durum": "tamamlandi"},
  {"id": "11-12-2026-16-00", "tarih": "2026-12-11", "bas": "16.00", "bit": "17.00", "tur": "yuz", "ad": "Gizem Yalçın", "tam": "Gizem Yalçın", "danisan": "gizem-yalcin", "konu": "Randevu", "durum": "tamamlandi"},
  {"id": "13-12-2026-14-00", "tarih": "2026-12-13", "bas": "14.00", "bit": "14.45", "tur": "online", "ad": "Dada Üye", "tam": "Dada Üye", "danisan": "dada-uye", "konu": "Randevu", "durum": "sonuc-bekliyor"},
  {"id": "13-12-2026-18-00", "tarih": "2026-12-13", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Ceren Duman", "tam": "Ceren Duman", "danisan": "ceren-duman", "konu": "Randevu", "durum": "sonuc-bekliyor"},
  {"id": "14-12-2026-10-00", "tarih": "2026-12-14", "bas": "10.00", "bit": "11.00", "tur": "yuz", "ad": "Dada Üye", "tam": "Dada Üye", "danisan": "dada-uye", "konu": "Randevu", "durum": "planlandi"},
  {"id": "14-12-2026-11-00", "tarih": "2026-12-14", "bas": "11.00", "bit": "11.45", "tur": "online", "ad": "Alp Doğru", "tam": "Alp Doğru", "danisan": "alp-dogru", "konu": "Randevu", "durum": "planlandi"},
  {"id": "14-12-2026-14-00", "tarih": "2026-12-14", "bas": "14.00", "bit": "14.45", "tur": "online", "ad": "Gizem Yalçın", "tam": "Gizem Yalçın", "danisan": "gizem-yalcin", "konu": "Randevu", "durum": "planlandi"},
  {"id": "15-12-2026-15-00", "tarih": "2026-12-15", "bas": "15.00", "bit": "16.00", "tur": "yuz", "ad": "Ceren Duman", "tam": "Ceren Duman", "danisan": "ceren-duman", "konu": "Randevu", "durum": "planlandi"},
  {"id": "16-12-2026-09-00", "tarih": "2026-12-16", "bas": "09.00", "bit": "09.45", "tur": "online", "ad": "Alp Doğru", "tam": "Alp Doğru", "danisan": "alp-dogru", "konu": "Randevu", "durum": "planlandi"}
 ],
 kapali: []
};
