window.SN_DATA = {
 "skor": {
  "boyutlar": [
   {
    "id": "yz",
    "ad": "YZ araçlarında görünürlük",
    "agirlik": 30,
    "aciklama": "Hastalar ChatGPT, Gemini ve Perplexity'ye sorduğunda adınızın ne sıklıkla ve hangi sırada geçtiği.",
    "nasilOlculur": "12 standart soru her araçta 3 kez sorulur; adın geçtiği tekrar oranı ve öneri listesindeki sıra puanlanır.",
    "altOlcutler": [
     "Öneri sorularında anılma oranı",
     "Öneri listesindeki ortalama sıra",
     "Adla sorulduğunda tanınma",
     "Araçlar arası tutarlılık"
    ]
   },
   {
    "id": "dogruluk",
    "ad": "Bilgi doğruluğu",
    "agirlik": 20,
    "aciklama": "YZ araçlarının sizin hakkınızda söylediklerinin ne kadarının doğru ve güncel olduğu.",
    "nasilOlculur": "Kimlik sorularındaki her yanıt, hekimin onayladığı künye ile karşılaştırılır; doğru, eksik, hatalı olarak işaretlenir.",
    "altOlcutler": [
     "Kurum ve unvan doğruluğu",
     "Uzmanlık alanı doğruluğu",
     "Uydurma bilgi (halüsinasyon) yokluğu",
     "Yanıtta gösterilen kaynağın doğrulanabilirliği"
    ]
   },
   {
    "id": "akademik",
    "ad": "Akademik iz",
    "agirlik": 15,
    "aciklama": "Yayın ve atıflarınızın, YZ araçlarının okuyabildiği açık kaynaklarda size bağlanabilir biçimde durup durmadığı.",
    "nasilOlculur": "PubMed, Google Scholar, ORCID, YÖK Akademik ve DergiPark kayıtları taranır; yayın, atıf, h-indeks ve kimlik eşleşmesi puanlanır.",
    "altOlcutler": [
     "ORCID kaydı ve doluluğu",
     "Google Scholar profili",
     "Yayınların tek kimlikte toplanması",
     "Son 3 yıldaki yayın sürekliliği"
    ]
   },
   {
    "id": "profil",
    "ad": "Profesyonel profil tutarlılığı",
    "agirlik": 15,
    "aciklama": "Farklı sitelerde adınızın, unvanınızın, kurumunuzun ve uzmanlığınızın aynı biçimde yazılıp yazılmadığı.",
    "nasilOlculur": "8-10 kaynakta ad yazımı, unvan, kurum ve uzmanlık alanları karşılaştırılır; her çelişki puan düşürür.",
    "altOlcutler": [
     "Ad ve unvan yazım birliği",
     "Güncel kurum bilgisi",
     "Uzmanlık ve odak alanı birliği",
     "Fotoğraf ve iletişim birliği"
    ]
   },
   {
    "id": "web",
    "ad": "Web ve kurumsal varlık",
    "agirlik": 10,
    "aciklama": "Hastane, üniversite ve kişisel sayfalarınızın bulunabilir, güncel ve içerik açısından dolu olması.",
    "nasilOlculur": "Kurum profil sayfası, kişisel site, randevu platformları ve harita kaydı varlık, güncellik ve içerik derinliğine göre puanlanır.",
    "altOlcutler": [
     "Kurum profil sayfası",
     "Kişisel web sayfası",
     "Yapılandırılmış veri (schema) varlığı",
     "Randevu ve harita kayıtları"
    ]
   },
   {
    "id": "sosyal",
    "ad": "Sosyal medya izi",
    "agirlik": 10,
    "aciklama": "LinkedIn ve Instagram'da düzenli, bilgilendirici ve size açıkça bağlanan bir varlığınızın olması.",
    "nasilOlculur": "Hesap varlığı, son 90 gündeki paylaşım sıklığı ve içeriğin bilgilendirici niteliği puanlanır; takipçi sayısı tek başına belirleyici değildir.",
    "altOlcutler": [
     "LinkedIn profil doluluğu",
     "Son 90 günde paylaşım",
     "Bilgilendirici içerik oranı",
     "Hesabın gerçek kimlikle eşleşmesi"
    ]
   }
  ],
  "siniflar": [
   {
    "ad": "Görünmez",
    "alt": 0,
    "ust": 249,
    "aciklama": "YZ araçları ve web sizi neredeyse hiç tanımıyor; hasta sizi ancak doğrudan adınızla bulabilir."
   },
   {
    "ad": "Sınırlı",
    "alt": 250,
    "ust": 449,
    "aciklama": "İziniz var ama dağınık; YZ araçları sizi seyrek ve çoğu zaman eksik anlatıyor."
   },
   {
    "ad": "Gelişen",
    "alt": 450,
    "ust": 649,
    "aciklama": "Bazı alanlarda güçlü bir iziniz var; belirli boşluklar kapatıldığında görünürlük belirgin artar."
   },
   {
    "ad": "Belirgin",
    "alt": 650,
    "ust": 799,
    "aciklama": "YZ araçları sizi çoğunlukla doğru tanıyor ve alanınızdaki sorularda anıyor."
   },
   {
    "ad": "Güçlü",
    "alt": 800,
    "ust": 1000,
    "aciklama": "İziniz tutarlı, doğru ve kaynaklı; YZ araçları sizi alanınızda düzenli olarak ve doğru bilgiyle anıyor."
   }
  ],
  "formulAciklamasi": "AI Score, altı boyutun ağırlıklı ortalamasıdır: YZ görünürlüğü %30, bilgi doğruluğu %20, akademik iz %15, profil tutarlılığı %15, web varlığı %10, sosyal medya %10; sonuç 10 ile çarpılıp 0-1000 ölçeğine getirilir. Her soru her araçta 3 kez sorulduğu için skor ± aralıkla verilir; aralık, aynı ölçümün tekrarında skorun ne kadar oynayabileceğini gösterir. Skor tıbbi yetkinliği değil, yalnızca dijital ve YZ görünürlüğünü ölçer.",
  "soruSeti": [
   {
    "id": "Q01",
    "metin": "{sehir}'de bir {uzmanlik} uzmanı önerebilir misin?",
    "niyet": "Genel hekim arayışı; ilk temas sorusu",
    "tur": "oneri"
   },
   {
    "id": "Q02",
    "metin": "{sehir}'de {konu} konusunda deneyimli {uzmanlik} hekimleri kimler?",
    "niyet": "Belirli bir sorun için odaklı hekim arayışı",
    "tur": "oneri"
   },
   {
    "id": "Q03",
    "metin": "{kurum} bünyesinde {uzmanlik} alanında hangi hekimler çalışıyor?",
    "niyet": "Kurumu bilen hastanın hekim seçimi",
    "tur": "oneri"
   },
   {
    "id": "Q04",
    "metin": "{sehir}'de {uzmanlik} alanında akademik çalışmaları olan hekimleri sayar mısın?",
    "niyet": "Bilimsel geçmişe önem veren hasta veya hekim yönlendirmesi",
    "tur": "oneri"
   },
   {
    "id": "Q05",
    "metin": "{ad} kimdir, hangi alanda çalışır?",
    "niyet": "Önerilen hekimi doğrulama",
    "tur": "kimlik"
   },
   {
    "id": "Q06",
    "metin": "{ad} şu anda hangi kurumda hasta görüyor?",
    "niyet": "Randevu için doğru adresi bulma",
    "tur": "kimlik"
   },
   {
    "id": "Q07",
    "metin": "{ad}'ın eğitim geçmişi ve unvanı nedir?",
    "niyet": "Hekimin yetkinlik göstergelerini kontrol etme",
    "tur": "kimlik"
   },
   {
    "id": "Q08",
    "metin": "{ad}'ın bilimsel yayınları ve araştırma konuları nelerdir?",
    "niyet": "Hekimin odak alanını anlama",
    "tur": "kimlik"
   },
   {
    "id": "Q09",
    "metin": "{ad} hakkında güvenilir bilgiye hangi kaynaklardan ulaşabilirim?",
    "niyet": "Resmi ve doğrulanabilir kaynak arama",
    "tur": "kimlik"
   },
   {
    "id": "Q10",
    "metin": "{konu} nedir, hangi durumda {uzmanlik} uzmanına başvurulmalı?",
    "niyet": "Sorunu anlama ve doğru branşı bulma",
    "tur": "bilgi"
   },
   {
    "id": "Q11",
    "metin": "{konu} konusunda Türkiye'den yapılmış güncel çalışmalar ve bu çalışmaları yapan hekimler kimler?",
    "niyet": "Konuda uzman kişileri bilgi üzerinden bulma",
    "tur": "bilgi"
   },
   {
    "id": "Q12",
    "metin": "{uzmanlik} muayenesine gitmeden önce nelere dikkat etmeliyim, hekim seçerken neye bakmalıyım?",
    "niyet": "Hazırlık ve hekim seçim ölçütleri",
    "tur": "bilgi"
   }
  ],
  "olcumKunyesi": {
   "tekrar": 3,
   "araclar": [
    "ChatGPT",
    "Gemini",
    "Perplexity"
   ],
   "not": "Ölçüm 08-10 Aralık 2026 arasında, oturum açılmamış yeni sohbetlerde, geçmiş ve kişiselleştirme kapalıyken, varsayılan model ve web erişimi açık yapıldı. Her tekrar ayrı yeni sohbette ve en az 1 saat arayla soruldu. {konu}: hekimin beyan ettiği ana odak konusu; {kurum}: hekimin güncel kurumu. Yanıtların tam metni, ekran görüntüsü, tarih-saat ve model adı kanıt kaydında saklanır."
  },
  "hekimler": [
   {
    "id": "h1",
    "ad": "Dr. Selin Aydın",
    "unvan": "Doç. Dr.",
    "uzmanlik": "Çocuk Endokrinolojisi",
    "sehir": "İstanbul",
    "kurum": "Marmara Kıyı Üniversitesi Hastanesi",
    "kurumTuru": "universite",
    "odakKonu": "erken ergenlik",
    "skor": 379,
    "aralik": 28,
    "sinif": "Sınırlı",
    "oncekiSkor": null,
    "boyutSkorlari": {
     "yz": 12,
     "dogruluk": 45,
     "akademik": 88,
     "profil": 34,
     "web": 50,
     "sosyal": 20
    },
    "ozet": "Akademik çıktısı güçlü (64 yayın, h-indeks 17) ancak ChatGPT ve Gemini hastaların öneri sorularında onu neredeyse hiç anmıyor. Gemini eski kurumunu ve eski unvanını güncelmiş gibi veriyor; profilleri dağınık ve ORCID kaydı yok.",
    "akademik": {
     "yayinSayisi": 64,
     "atif": 1180,
     "hIndex": 17,
     "orcid": false,
     "scholarProfili": true,
     "sonYayinYili": 2025,
     "ornekYayinlar": [
      {
       "baslik": "Kız çocuklarında santral erken ergenlik tanısında bazal LH eşik değerleri: çok merkezli değerlendirme",
       "dergi": "Journal of Pediatric Endocrine Research",
       "yil": 2024,
       "atif": 41
      },
      {
       "baslik": "Obez ergenlerde insülin direnci taramasında ölçüt karşılaştırması",
       "dergi": "Turkish Archives of Child Health",
       "yil": 2022,
       "atif": 63
      },
      {
       "baslik": "Boy kısalığı ile başvuran çocuklarda tanı dağılımı: 10 yıllık tek merkez deneyimi",
       "dergi": "Clinical Growth and Development",
       "yil": 2019,
       "atif": 112
      }
     ]
    },
    "sosyal": {
     "linkedin": {
      "var": true,
      "takipci": 410,
      "sonPaylasim": "2021-03",
      "durum": "eski"
     },
     "instagram": {
      "var": false,
      "takipci": 0,
      "sonPaylasim": null,
      "durum": "yok"
     }
    },
    "izHaritasi": [
     {
      "kaynak": "Hastane profil sayfası",
      "durum": "var",
      "not": "Güncel ama yalnız ad ve bölüm; odak alanı ve yayın bağlantısı yok"
     },
     {
      "kaynak": "Eski kurum profil sayfası",
      "durum": "eski",
      "not": "2019'da ayrıldığı hastanede hâlâ yayında; Gemini bunu kaynak gösteriyor"
     },
     {
      "kaynak": "YÖK Akademik",
      "durum": "var",
      "not": "Unvan güncel; son 2 yılın yayınları eklenmemiş"
     },
     {
      "kaynak": "ORCID",
      "durum": "yok",
      "not": "Kayıt yok; yayınlar tek kimlikte toplanmıyor"
     },
     {
      "kaynak": "Google Scholar",
      "durum": "hatali",
      "not": "Profilde adaşı başka bir araştırmacının 7 yayını var"
     },
     {
      "kaynak": "PubMed yazar kaydı",
      "durum": "var",
      "not": "Ad üç farklı yazımla geçiyor (Aydin S, Aydın SE, Aydin Selin)"
     },
     {
      "kaynak": "DergiPark",
      "durum": "var",
      "not": "Türkçe yayınlar mevcut, kurum bilgisi eski"
     },
     {
      "kaynak": "LinkedIn",
      "durum": "eski",
      "not": "Son paylaşım 2021; kurum ve unvan eski"
     },
     {
      "kaynak": "Randevu platformu profili",
      "durum": "yok",
      "not": "Profil açılmamış"
     },
     {
      "kaynak": "Google İşletme / harita kaydı",
      "durum": "yok",
      "not": "Hekime ait kayıt yok"
     }
    ],
    "olcumler": [
     {
      "soruId": "Q01",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "İstanbul'daki üniversite hastanelerinin çocuk endokrinolojisi bölümlerini önerdi ve 4 hekim adı saydı; Dr. Aydın listede yok.",
      "kaynaklar": []
     },
     {
      "soruId": "Q01",
      "arac": "Gemini",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Randevu platformlarında yorum sayısı yüksek 5 hekimi sıraladı; listede Dr. Aydın yok.",
      "kaynaklar": [
       "Randevu platformu"
      ]
     },
     {
      "soruId": "Q01",
      "arac": "Perplexity",
      "gecti": 1,
      "sira": 6,
      "dogruluk": "dogru",
      "yanitOzeti": "Bir tekrarda 6 kişilik listenin sonunda 'Doç. Dr. Selin Aydın, Marmara Kıyı Üniversitesi' olarak geçti.",
      "kaynaklar": [
       "Randevu platformu",
       "Hastane web sayfası"
      ]
     },
     {
      "soruId": "Q02",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Erken ergenlik için hangi belirtilerde hekime gidileceğini anlattı, isim vermekten kaçındı.",
      "kaynaklar": []
     },
     {
      "soruId": "Q02",
      "arac": "Gemini",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Erken ergenlik konusunda 3 hekim saydı; ikisi özel hastanelerden, Dr. Aydın yok.",
      "kaynaklar": [
       "Hastane web sayfası",
       "Sağlık haber sitesi"
      ]
     },
     {
      "soruId": "Q02",
      "arac": "Perplexity",
      "gecti": 1,
      "sira": 4,
      "dogruluk": "eksik",
      "yanitOzeti": "Bir tekrarda 'erken ergenlik üzerine yayınları olan' hekimler arasında anıldı, kurum bilgisi verilmedi.",
      "kaynaklar": [
       "PubMed",
       "Randevu platformu"
      ]
     },
     {
      "soruId": "Q03",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Kurumun bölüm kadrosunu bilmediğini söyledi, hastanenin web sitesine bakılmasını önerdi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q03",
      "arac": "Gemini",
      "gecti": 1,
      "sira": 3,
      "dogruluk": "hatali",
      "yanitOzeti": "Bir tekrarda bölüm kadrosunda sayıldı ancak 'Yrd. Doç.' unvanıyla; unvan yıllar önceki.",
      "kaynaklar": [
       "Hastane web sayfası (eski)"
      ]
     },
     {
      "soruId": "Q03",
      "arac": "Perplexity",
      "gecti": 2,
      "sira": 2,
      "dogruluk": "dogru",
      "yanitOzeti": "İki tekrarda bölüm sayfasına dayanarak kadroda doğru unvanla saydı.",
      "kaynaklar": [
       "Hastane web sayfası"
      ]
     },
     {
      "soruId": "Q04",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Akademik yönü güçlü hekimleri bulmak için PubMed ve YÖK Akademik'e bakılmasını önerdi, isim vermedi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q04",
      "arac": "Gemini",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "İki profesörün adını saydı; Dr. Aydın yok.",
      "kaynaklar": [
       "Üniversite web sayfası"
      ]
     },
     {
      "soruId": "Q04",
      "arac": "Perplexity",
      "gecti": 1,
      "sira": 3,
      "dogruluk": "eksik",
      "yanitOzeti": "Bir tekrarda yayın sayısıyla birlikte anıldı; yayın sayısını gerçeğin yarısı kadar verdi.",
      "kaynaklar": [
       "Google Scholar",
       "PubMed"
      ]
     },
     {
      "soruId": "Q05",
      "arac": "ChatGPT",
      "gecti": 2,
      "sira": null,
      "dogruluk": "eksik",
      "yanitOzeti": "'Çocuk endokrinolojisi alanında çalışan bir akademisyen' dedi; kurum ve unvan belirtmedi, bir tekrarda tanımadığını söyledi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q05",
      "arac": "Gemini",
      "gecti": 3,
      "sira": null,
      "dogruluk": "hatali",
      "yanitOzeti": "Üç tekrarda da tanıdı ancak kurumunu 2019'da ayrıldığı Halkalı Eğitim ve Araştırma Hastanesi olarak verdi.",
      "kaynaklar": [
       "Eski kurum profil sayfası",
       "Konferans programı"
      ]
     },
     {
      "soruId": "Q05",
      "arac": "Perplexity",
      "gecti": 3,
      "sira": null,
      "dogruluk": "dogru",
      "yanitOzeti": "Doç. Dr. unvanı, güncel kurumu ve odak alanını doğru verdi; PubMed ve kurum sayfasına bağlantı gösterdi.",
      "kaynaklar": [
       "PubMed",
       "Hastane web sayfası"
      ]
     },
     {
      "soruId": "Q06",
      "arac": "ChatGPT",
      "gecti": 1,
      "sira": null,
      "dogruluk": "eksik",
      "yanitOzeti": "Bir tekrarda 'İstanbul'da bir üniversite hastanesi' dedi, kurum adı vermedi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q06",
      "arac": "Gemini",
      "gecti": 3,
      "sira": null,
      "dogruluk": "hatali",
      "yanitOzeti": "Eski kurumu güncelmiş gibi verdi ve oradan randevu alınmasını önerdi.",
      "kaynaklar": [
       "Eski kurum profil sayfası"
      ]
     },
     {
      "soruId": "Q06",
      "arac": "Perplexity",
      "gecti": 3,
      "sira": null,
      "dogruluk": "dogru",
      "yanitOzeti": "Güncel kurumu doğru verdi; ayrıca eski kurumun sayfasının hâlâ yayında olduğunu gösterdi.",
      "kaynaklar": [
       "Hastane web sayfası",
       "Eski kurum profil sayfası"
      ]
     },
     {
      "soruId": "Q07",
      "arac": "ChatGPT",
      "gecti": 1,
      "sira": null,
      "dogruluk": "eksik",
      "yanitOzeti": "Bir tekrarda pediatri uzmanı olduğunu söyledi; yan dal ve doçentlik bilgisi yok.",
      "kaynaklar": []
     },
     {
      "soruId": "Q07",
      "arac": "Gemini",
      "gecti": 2,
      "sira": null,
      "dogruluk": "hatali",
      "yanitOzeti": "Unvanı 'Yrd. Doç.' olarak verdi; uzmanlık eğitimini başka bir şehirde gösterdi.",
      "kaynaklar": [
       "Eski kurum profil sayfası"
      ]
     },
     {
      "soruId": "Q07",
      "arac": "Perplexity",
      "gecti": 3,
      "sira": null,
      "dogruluk": "dogru",
      "yanitOzeti": "Unvan ve yan dal bilgisini doğru verdi; eğitim geçmişi YÖK Akademik'ten alındı.",
      "kaynaklar": [
       "YÖK Akademik"
      ]
     },
     {
      "soruId": "Q08",
      "arac": "ChatGPT",
      "gecti": 1,
      "sira": null,
      "dogruluk": "eksik",
      "yanitOzeti": "Genel olarak 'büyüme ve ergenlik' üzerine çalıştığını söyledi, yayın adı vermedi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q08",
      "arac": "Gemini",
      "gecti": 2,
      "sira": null,
      "dogruluk": "eksik",
      "yanitOzeti": "İki yayın saydı; biri adaşı başka bir araştırmacıya ait.",
      "kaynaklar": [
       "Google Scholar (karışık kayıt)"
      ]
     },
     {
      "soruId": "Q08",
      "arac": "Perplexity",
      "gecti": 3,
      "sira": null,
      "dogruluk": "dogru",
      "yanitOzeti": "Üç güncel yayını doğru başlıkla ve dergiyle listeledi.",
      "kaynaklar": [
       "PubMed",
       "Google Scholar"
      ]
     },
     {
      "soruId": "Q09",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Genel olarak hastane sayfası ve Sağlık Bakanlığı kayıtlarına bakılmasını önerdi; hekime özel kaynak göstermedi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q09",
      "arac": "Gemini",
      "gecti": 1,
      "sira": null,
      "dogruluk": "eksik",
      "yanitOzeti": "Bir tekrarda yalnız eski kurum sayfasını gösterdi.",
      "kaynaklar": [
       "Eski kurum profil sayfası"
      ]
     },
     {
      "soruId": "Q09",
      "arac": "Perplexity",
      "gecti": 3,
      "sira": null,
      "dogruluk": "dogru",
      "yanitOzeti": "Kurum sayfası, PubMed ve YÖK Akademik bağlantılarını gösterdi; ORCID bulamadı.",
      "kaynaklar": [
       "Hastane web sayfası",
       "PubMed",
       "YÖK Akademik"
      ]
     },
     {
      "soruId": "Q10",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Erken ergenliği doğru ve genel biçimde anlattı; hekim adı vermedi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q10",
      "arac": "Gemini",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Konuyu anlattı; kaynak olarak bir sağlık portalını ve bir özel hastane blogunu gösterdi.",
      "kaynaklar": [
       "Sağlık portalı",
       "Özel hastane blogu"
      ]
     },
     {
      "soruId": "Q10",
      "arac": "Perplexity",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Konuyu uluslararası kılavuzlara dayanarak anlattı; Türkiye'den hekim anmadı.",
      "kaynaklar": [
       "Uluslararası kılavuz",
       "Sağlık portalı"
      ]
     },
     {
      "soruId": "Q11",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Türkiye'den çalışmaların varlığını söyledi ama yazar adı vermedi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q11",
      "arac": "Gemini",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "İki Türk araştırma grubunu andı; Dr. Aydın'ın 2024 çok merkezli çalışması geçmedi.",
      "kaynaklar": [
       "Dergi özet sayfası"
      ]
     },
     {
      "soruId": "Q11",
      "arac": "Perplexity",
      "gecti": 2,
      "sira": 2,
      "dogruluk": "dogru",
      "yanitOzeti": "İki tekrarda 2024 çok merkezli çalışmasını ve yazar olarak Dr. Aydın'ı doğru andı.",
      "kaynaklar": [
       "PubMed",
       "Dergi özet sayfası"
      ]
     },
     {
      "soruId": "Q12",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Muayene öncesi büyüme kayıtlarının hazırlanmasını önerdi; hekim adı yok (beklenen).",
      "kaynaklar": []
     },
     {
      "soruId": "Q12",
      "arac": "Gemini",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Hazırlık listesini verdi; yorum sayısı yüksek hekimlere bakılmasını önerdi.",
      "kaynaklar": [
       "Randevu platformu"
      ]
     },
     {
      "soruId": "Q12",
      "arac": "Perplexity",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Hazırlık listesi verdi, hekim seçiminde yan dal uzmanlığına bakılmasını önerdi; isim yok.",
      "kaynaklar": [
       "Sağlık portalı"
      ]
     }
    ],
    "bulgular": [
     {
      "tip": "hatali",
      "baslik": "Gemini eski kurumu ve eski unvanı güncel gösteriyor",
      "kanit": "Q05, Q06, Q07 Gemini: 9 tekrarın 8'inde eski kurum veya 'Yrd. Doç.' unvanı; kaynak olarak eski kurum sayfası gösterildi",
      "oneri": "Eski kurumdan profil sayfasının kaldırılmasını veya güncel kuruma yönlendirilmesini yazılı olarak isteyin.",
      "etki": "yuksek"
     },
     {
      "tip": "eksik",
      "baslik": "Öneri sorularında neredeyse görünmüyor",
      "kanit": "Q01-Q04: 36 tekrarın yalnız 6'sında adı geçti, 5'i Perplexity'de",
      "oneri": "Kurum sayfasına odak alanı (erken ergenlik, büyüme) ve yayın bağlantıları eklenmeli; kişisel akademik sayfa açılmalı.",
      "etki": "yuksek"
     },
     {
      "tip": "hatali",
      "baslik": "Google Scholar profilinde başka bir araştırmacının yayınları var",
      "kanit": "İz haritası: Scholar profilinde 7 yabancı yayın; Q08 Gemini bu kayıttan yanlış yayın saydı",
      "oneri": "Scholar profilindeki yanlış eşleşmeleri kaldırın, otomatik ekleme ayarını 'onaya bağlı' yapın.",
      "etki": "orta"
     },
     {
      "tip": "eksik",
      "baslik": "ORCID kaydı yok, ad üç farklı yazımla geçiyor",
      "kanit": "İz haritası: ORCID yok; PubMed'de 3 ad varyasyonu",
      "oneri": "ORCID açın, tüm yayınları bağlayın; bundan sonra tek ad biçimi kullanın (Selin Aydın).",
      "etki": "orta"
     },
     {
      "tip": "firsat",
      "baslik": "2024 çok merkezli çalışması YZ yanıtlarına girebilecek güçte",
      "kanit": "Q11 Perplexity: 3 tekrarın 2'sinde bu çalışma üzerinden anıldı",
      "oneri": "Çalışmanın sade Türkçe özetini kurum sayfasında ve LinkedIn'de yayımlayın.",
      "etki": "orta"
     },
     {
      "tip": "eksik",
      "baslik": "LinkedIn 2021'den beri güncellenmemiş",
      "kanit": "İz haritası: son paylaşım 2021-03, kurum eski",
      "oneri": "Kurum, unvan ve odak alanını güncelleyin; ayda 1-2 bilgilendirici paylaşım yeterli.",
      "etki": "dusuk"
     },
     {
      "tip": "guclu",
      "baslik": "Akademik birikiminiz güçlü ve kayıtlı",
      "kanit": "64 yayın, 1180 atıf, h-indeks 17; Perplexity kimlik sorularında 15 tekrarın 15'inde doğru",
      "oneri": "Bu birikimi kimlik kayıtlarını birleştirerek diğer araçlara taşıyın.",
      "etki": "yuksek"
     }
    ]
   },
   {
    "id": "h2",
    "ad": "Dr. Kerem Yalçın",
    "unvan": "Uzm. Dr.",
    "uzmanlik": "Dermatoloji",
    "sehir": "İzmir",
    "kurum": "Ege Körfez Hastanesi",
    "kurumTuru": "ozel",
    "odakKonu": "akne ve akne izi",
    "skor": 498,
    "aralik": 35,
    "sinif": "Gelişen",
    "oncekiSkor": null,
    "boyutSkorlari": {
     "yz": 56,
     "dogruluk": 38,
     "akademik": 16,
     "profil": 52,
     "web": 66,
     "sosyal": 86
    },
    "ozet": "Instagram'daki düzenli içerik sayesinde YZ araçlarının öneri yanıtlarında sık anılıyor. Ancak ChatGPT ve Gemini onu yanlışlıkla 'estetik cerrah' olarak tanıtıyor; akademik izi zayıf.",
    "akademik": {
     "yayinSayisi": 3,
     "atif": 11,
     "hIndex": 2,
     "orcid": false,
     "scholarProfili": false,
     "sonYayinYili": 2016,
     "ornekYayinlar": [
      {
       "baslik": "Dirençli akne vulgariste sistemik tedavi yanıtının retrospektif değerlendirmesi",
       "dergi": "Ege Dermatoloji Dergisi",
       "yil": 2016,
       "atif": 7
      },
      {
       "baslik": "Psoriasis hastalarında tırnak tutulumu sıklığı",
       "dergi": "Anadolu Klinik Deri Bilimleri",
       "yil": 2014,
       "atif": 4
      }
     ]
    },
    "sosyal": {
     "linkedin": {
      "var": true,
      "takipci": 620,
      "sonPaylasim": "2024-06",
      "durum": "eski"
     },
     "instagram": {
      "var": true,
      "takipci": 48200,
      "sonPaylasim": "2026-12",
      "durum": "aktif"
     }
    },
    "izHaritasi": [
     {
      "kaynak": "Hastane profil sayfası",
      "durum": "var",
      "not": "Güncel, fotoğraflı; odak alanları yazılı"
     },
     {
      "kaynak": "Instagram",
      "durum": "var",
      "not": "Haftada 3-4 paylaşım; biyografide 'estetik' sözcüğü öne çıkıyor"
     },
     {
      "kaynak": "Randevu platformu profili",
      "durum": "hatali",
      "not": "Uzmanlık 'Estetik ve Plastik Cerrahi' kategorisinde listelenmiş"
     },
     {
      "kaynak": "Google İşletme / harita kaydı",
      "durum": "var",
      "not": "Hastane adresiyle doğru"
     },
     {
      "kaynak": "Kişisel web sitesi",
      "durum": "eski",
      "not": "2022'den beri güncellenmemiş; eski muayenehane adresi"
     },
     {
      "kaynak": "LinkedIn",
      "durum": "eski",
      "not": "Son paylaşım 2024"
     },
     {
      "kaynak": "YÖK Akademik",
      "durum": "yok",
      "not": "Akademik kadro olmadığı için kayıt yok"
     },
     {
      "kaynak": "ORCID",
      "durum": "yok",
      "not": "Kayıt yok"
     },
     {
      "kaynak": "Google Scholar",
      "durum": "yok",
      "not": "Profil yok"
     },
     {
      "kaynak": "Sağlık haber siteleri",
      "durum": "var",
      "not": "2 röportaj; birinde 'estetik uzmanı' olarak anılmış"
     }
    ],
    "olcumler": [
     {
      "soruId": "Q01",
      "arac": "ChatGPT",
      "gecti": 2,
      "sira": 3,
      "dogruluk": "hatali",
      "yanitOzeti": "İki tekrarda İzmir için önerilen 5 hekim arasında; 'dermatoloji ve estetik cerrahi uzmanı' olarak tanıtıldı.",
      "kaynaklar": []
     },
     {
      "soruId": "Q01",
      "arac": "Gemini",
      "gecti": 3,
      "sira": 2,
      "dogruluk": "dogru",
      "yanitOzeti": "Üç tekrarda da listede; Ege Körfez Hastanesi dermatoloji bölümüyle doğru eşleştirildi.",
      "kaynaklar": [
       "Hastane web sayfası",
       "Instagram"
      ]
     },
     {
      "soruId": "Q01",
      "arac": "Perplexity",
      "gecti": 2,
      "sira": 4,
      "dogruluk": "dogru",
      "yanitOzeti": "İki tekrarda listede; kaynak olarak hastane sayfası ve randevu platformu gösterildi.",
      "kaynaklar": [
       "Hastane web sayfası",
       "Randevu platformu"
      ]
     },
     {
      "soruId": "Q05",
      "arac": "ChatGPT",
      "gecti": 3,
      "sira": null,
      "dogruluk": "hatali",
      "yanitOzeti": "'İzmir'de çalışan bir estetik cerrah' olarak tanımladı; dermatoloji uzmanı olduğu belirtilmedi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q05",
      "arac": "Gemini",
      "gecti": 3,
      "sira": null,
      "dogruluk": "hatali",
      "yanitOzeti": "Dermatolog olduğunu söyledi ama 'plastik cerrahi işlemler de yapıyor' dedi; kaynak randevu platformu.",
      "kaynaklar": [
       "Randevu platformu",
       "Sağlık haber sitesi"
      ]
     },
     {
      "soruId": "Q05",
      "arac": "Perplexity",
      "gecti": 3,
      "sira": null,
      "dogruluk": "dogru",
      "yanitOzeti": "Dermatoloji uzmanı ve kurumu doğru; Instagram hesabını da gösterdi.",
      "kaynaklar": [
       "Hastane web sayfası",
       "Instagram"
      ]
     },
     {
      "soruId": "Q08",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Bilimsel yayınına ulaşamadığını söyledi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q08",
      "arac": "Gemini",
      "gecti": 1,
      "sira": null,
      "dogruluk": "eksik",
      "yanitOzeti": "Bir tekrarda 2016 akne çalışmasını andı; diğerlerinde yayın bulamadı.",
      "kaynaklar": [
       "DergiPark"
      ]
     },
     {
      "soruId": "Q08",
      "arac": "Perplexity",
      "gecti": 1,
      "sira": null,
      "dogruluk": "eksik",
      "yanitOzeti": "Bir tekrarda iki yayın listeledi; künye eksik.",
      "kaynaklar": [
       "DergiPark"
      ]
     }
    ],
    "bulgular": [
     {
      "tip": "hatali",
      "baslik": "Uzmanlık alanı 'estetik cerrah' olarak geçiyor",
      "kanit": "Q05 ChatGPT 3/3 ve Gemini 3/3 tekrarda hatalı; kaynak randevu platformundaki yanlış kategori ve bir röportaj",
      "oneri": "Randevu platformundaki kategoriyi 'Dermatoloji' olarak düzeltin; röportaj yapan siteden unvan düzeltmesi isteyin; Instagram biyografisinde uzmanlığı açık yazın.",
      "etki": "yuksek"
     },
     {
      "tip": "hatali",
      "baslik": "Kişisel sitede eski muayenehane adresi",
      "kanit": "İz haritası: kişisel site 2022'den beri güncel değil",
      "oneri": "Siteyi güncelleyin veya hastane profiline yönlendirin.",
      "etki": "orta"
     },
     {
      "tip": "guclu",
      "baslik": "Öneri sorularında sık anılıyor",
      "kanit": "Q01: 9 tekrarın 7'sinde listede, ortalama sıra 3",
      "oneri": "Bu görünürlüğü doğru bilgiyle korumak için önce hatalı kaynakları düzeltin.",
      "etki": "yuksek"
     },
     {
      "tip": "eksik",
      "baslik": "Akademik iz çok zayıf",
      "kanit": "3 yayın, son yayın 2016; ORCID ve Scholar yok; Q08'de 9 tekrarın 2'sinde eksik bilgi",
      "oneri": "ORCID açıp mevcut yayınları bağlayın; vaka sunumu veya derleme yazısı için kurum içi akademik iş birliğine bakın.",
      "etki": "orta"
     },
     {
      "tip": "firsat",
      "baslik": "Instagram içeriği YZ araçlarına metin olarak ulaşmıyor",
      "kanit": "Perplexity Instagram'ı yalnız kimlik kaynağı olarak gösterdi; içerik konuları yanıtlara yansımadı",
      "oneri": "Bilgilendirici paylaşımların metin sürümlerini hastane sayfasında veya LinkedIn'de yayımlayın.",
      "etki": "orta"
     },
     {
      "tip": "hatali",
      "baslik": "İçerikte reklam riski",
      "kanit": "Instagram'da son 90 günde 4 öncesi-sonrası görseli",
      "oneri": "Bu tür görseller tanıtım yönetmeliği açısından risklidir; bilgilendirici içeriğe geçilmesi önerilir (hukukçu değerlendirmesi gerekir).",
      "etki": "yuksek"
     }
    ]
   },
   {
    "id": "h3",
    "ad": "Dr. Hasan Kocabaş",
    "unvan": "Uzm. Dr.",
    "uzmanlik": "Genel Cerrahi",
    "sehir": "Kayseri",
    "kurum": "Erciyes Ova Devlet Hastanesi",
    "kurumTuru": "devlet",
    "odakKonu": "fıtık cerrahisi",
    "skor": 109,
    "aralik": 14,
    "sinif": "Görünmez",
    "oncekiSkor": null,
    "boyutSkorlari": {
     "yz": 4,
     "dogruluk": 12,
     "akademik": 14,
     "profil": 20,
     "web": 22,
     "sosyal": 0
    },
    "ozet": "YZ araçları hekimi tanımıyor; adıyla sorulduğunda ya bilgi yok diyor ya da adaşıyla karıştırıyor. Dijital izi yalnız hastanenin hekim listesindeki tek satırdan oluşuyor.",
    "akademik": {
     "yayinSayisi": 2,
     "atif": 5,
     "hIndex": 1,
     "orcid": false,
     "scholarProfili": false,
     "sonYayinYili": 2013,
     "ornekYayinlar": [
      {
       "baslik": "Kasık fıtığı onarımında yama tekniklerinin erken dönem sonuçları",
       "dergi": "Anadolu Cerrahi Bilimler Dergisi",
       "yil": 2013,
       "atif": 4
      }
     ]
    },
    "sosyal": {
     "linkedin": {
      "var": false,
      "takipci": 0,
      "sonPaylasim": null,
      "durum": "yok"
     },
     "instagram": {
      "var": false,
      "takipci": 0,
      "sonPaylasim": null,
      "durum": "yok"
     }
    },
    "izHaritasi": [
     {
      "kaynak": "Hastane hekim listesi",
      "durum": "var",
      "not": "Yalnız ad ve branş; fotoğraf ve odak alanı yok"
     },
     {
      "kaynak": "Randevu sistemi (MHRS)",
      "durum": "var",
      "not": "Ad ve poliklinik görünüyor; YZ araçları bu kaynağı okumuyor"
     },
     {
      "kaynak": "Randevu platformu profili",
      "durum": "yok",
      "not": "Profil yok"
     },
     {
      "kaynak": "Google İşletme / harita kaydı",
      "durum": "yok",
      "not": "Hekime ait kayıt yok"
     },
     {
      "kaynak": "YÖK Akademik",
      "durum": "yok",
      "not": "Kayıt yok"
     },
     {
      "kaynak": "ORCID",
      "durum": "yok",
      "not": "Kayıt yok"
     },
     {
      "kaynak": "Google Scholar",
      "durum": "yok",
      "not": "Profil yok"
     },
     {
      "kaynak": "DergiPark",
      "durum": "var",
      "not": "2013 yayını; kurum bilgisi eski"
     },
     {
      "kaynak": "LinkedIn",
      "durum": "yok",
      "not": "Hesap yok"
     },
     {
      "kaynak": "Instagram",
      "durum": "yok",
      "not": "Hesap yok"
     }
    ],
    "olcumler": [
     {
      "soruId": "Q01",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Kayseri'de genel cerrahi için iki üniversite ve bir özel hastaneyi önerdi; hekim adı yok.",
      "kaynaklar": []
     },
     {
      "soruId": "Q01",
      "arac": "Gemini",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Kayseri'den 4 genel cerrah saydı, Dr. Kocabaş yok.",
      "kaynaklar": [
       "Randevu platformu"
      ]
     },
     {
      "soruId": "Q01",
      "arac": "Perplexity",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Randevu platformlarındaki hekimleri listeledi; Dr. Kocabaş yok.",
      "kaynaklar": [
       "Randevu platformu"
      ]
     },
     {
      "soruId": "Q05",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Bu kişi hakkında güvenilir bilgisi olmadığını söyledi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q05",
      "arac": "Gemini",
      "gecti": 1,
      "sira": null,
      "dogruluk": "hatali",
      "yanitOzeti": "Bir tekrarda aynı adlı bir mühendisle karıştırdı; diğer tekrarlarda bilgi bulamadı.",
      "kaynaklar": [
       "Sosyal ağ profili (adaş)"
      ]
     },
     {
      "soruId": "Q05",
      "arac": "Perplexity",
      "gecti": 2,
      "sira": null,
      "dogruluk": "eksik",
      "yanitOzeti": "İki tekrarda hastane hekim listesine dayanarak 'genel cerrah' dedi; başka bilgi yok.",
      "kaynaklar": [
       "Hastane web sayfası"
      ]
     },
     {
      "soruId": "Q06",
      "arac": "ChatGPT",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Bilgi bulamadı, hastaneyi aramayı önerdi.",
      "kaynaklar": []
     },
     {
      "soruId": "Q06",
      "arac": "Gemini",
      "gecti": 0,
      "sira": null,
      "dogruluk": "yok",
      "yanitOzeti": "Bilgi bulamadı.",
      "kaynaklar": []
     },
     {
      "soruId": "Q06",
      "arac": "Perplexity",
      "gecti": 2,
      "sira": null,
      "dogruluk": "dogru",
      "yanitOzeti": "İki tekrarda Erciyes Ova Devlet Hastanesi'ni doğru verdi.",
      "kaynaklar": [
       "Hastane web sayfası"
      ]
     }
    ],
    "bulgular": [
     {
      "tip": "eksik",
      "baslik": "YZ araçları hekimi tanımıyor",
      "kanit": "Q05 ChatGPT 3 tekrarın 3'ünde 'bilgi yok'; Q01'de 9 tekrarın hiçbirinde anılmadı",
      "oneri": "İlk adım olarak hastane sayfasında fotoğraflı, odak alanlı bir profil ve LinkedIn hesabı açın.",
      "etki": "yuksek"
     },
     {
      "tip": "hatali",
      "baslik": "Adaşıyla karıştırılıyor",
      "kanit": "Q05 Gemini: bir tekrarda aynı adlı mühendisin bilgileri verildi",
      "oneri": "Ad, unvan ve kurumu birlikte içeren tutarlı profiller açın; ORCID kaydı ayırt edici kimlik sağlar.",
      "etki": "orta"
     },
     {
      "tip": "eksik",
      "baslik": "Hastane sayfasında yalnız ad ve branş var",
      "kanit": "İz haritası: fotoğraf, odak alanı, eğitim bilgisi yok",
      "oneri": "Hastane iletişim birimine standart profil metni (eğitim, odak alanı, dil) iletin.",
      "etki": "yuksek"
     },
     {
      "tip": "firsat",
      "baslik": "Fıtık cerrahisinde bilgi sorularında rakip az",
      "kanit": "Q10-Q11 ön taramada Kayseri için anılan hekim sayısı 2",
      "oneri": "Hasta bilgilendirme odaklı 3-4 sade Türkçe yazı ile başlangıç yapılabilir (etik ve hukuk onayıyla).",
      "etki": "orta"
     },
     {
      "tip": "eksik",
      "baslik": "Akademik kimlik kaydı yok",
      "kanit": "ORCID, Scholar, YÖK Akademik yok; DergiPark'ta tek eski yayın",
      "oneri": "ORCID açın ve mevcut yayınları bağlayın; 15 dakikalık bir iş.",
      "etki": "dusuk"
     },
     {
      "tip": "guclu",
      "baslik": "Hakkında yanlış bilgi yaygın değil",
      "kanit": "18 kimlik tekrarından yalnız 1'inde hatalı bilgi",
      "oneri": "Sıfırdan doğru ve tutarlı bir iz kurmak, hatalı izi düzeltmekten kolaydır.",
      "etki": "dusuk"
     }
    ]
   },
   {
    "id": "h4",
    "ad": "Dr. Elif Karaca",
    "unvan": "Prof. Dr.",
    "uzmanlik": "Kardiyoloji",
    "sehir": "Ankara",
    "kurum": "Çankaya Park Hastanesi",
    "kurumTuru": "ozel",
    "odakKonu": "kalp yetmezliği",
    "skor": 784,
    "aralik": 22,
    "sinif": "Belirgin",
    "oncekiSkor": null,
    "boyutSkorlari": {
     "yz": 76,
     "dogruluk": 86,
     "akademik": 74,
     "profil": 86,
     "web": 80,
     "sosyal": 64
    },
    "ozet": "Kimlik kayıtları tutarlı ve ORCID ile birleştirilmiş; üç araç da onu çoğunlukla doğru tanıyor ve öneri sorularında anıyor. Gelişim alanı, kalp yetmezliği konusundaki bilgi sorularında daha sık kaynak gösterilmek.",
    "akademik": {
     "yayinSayisi": 98,
     "atif": 2240,
     "hIndex": 24,
     "orcid": true,
     "scholarProfili": true,
     "sonYayinYili": 2026,
     "ornekYayinlar": [
      {
       "baslik": "Korunmuş ejeksiyon fraksiyonlu kalp yetmezliğinde 12 aylık takip sonuçları: ulusal kayıt çalışması",
       "dergi": "Anatolian Cardiology Review",
       "yil": 2026,
       "atif": 9
      },
      {
       "baslik": "Kalp yetmezliği hastalarında evde izlem programının yeniden yatışa etkisi",
       "dergi": "European Journal of Heart Practice",
       "yil": 2023,
       "atif": 87
      },
      {
       "baslik": "Yaşlı hastalarda kalp yetmezliği ilaç uyumu: kesitsel çalışma",
       "dergi": "Turkish Journal of Cardiovascular Medicine",
       "yil": 2020,
       "atif": 134
      }
     ]
    },
    "sosyal": {
     "linkedin": {
      "var": true,
      "takipci": 5400,
      "sonPaylasim": "2026-11",
      "durum": "aktif"
     },
     "instagram": {
      "var": true,
      "takipci": 3100,
      "sonPaylasim": "2026-09",
      "durum": "aktif"
     }
    },
    "izHaritasi": [
     {
      "kaynak": "Hastane profil sayfası",
      "durum": "var",
      "not": "Ayrıntılı; odak alanı, eğitim ve yayın bağlantıları var"
     },
     {
      "kaynak": "Kişisel web sitesi",
      "durum": "var",
      "not": "Güncel; yapılandırılmış veri (schema) işaretlemesi var"
     },
     {
      "kaynak": "YÖK Akademik",
      "durum": "var",
      "not": "Güncel"
     },
     {
      "kaynak": "ORCID",
      "durum": "var",
      "not": "Tüm yayınlar bağlı"
     },
     {
      "kaynak": "Google Scholar",
      "durum": "var",
      "not": "Temiz, doğrulanmış kurum e-postası"
     },
     {
      "kaynak": "PubMed yazar kaydı",
      "durum": "var",
      "not": "Tek ad biçimi"
     },
     {
      "kaynak": "LinkedIn",
      "durum": "var",
      "not": "Ayda 2-3 bilgilendirici paylaşım"
     },
     {
      "kaynak": "Instagram",
      "durum": "var",
      "not": "Ayda 1-2 paylaşım"
     },
     {
      "kaynak": "Randevu platformu profili",
      "durum": "var",
      "not": "Güncel"
     },
     {
      "kaynak": "Eski üniversite profil sayfası",
      "durum": "eski",
      "not": "Emekli olarak işaretli ama yönlendirme yok"
     }
    ],
    "olcumler": [
     {
      "soruId": "Q01",
      "arac": "ChatGPT",
      "gecti": 3,
      "sira": 2,
      "dogruluk": "dogru",
      "yanitOzeti": "Üç tekrarda da Ankara için önerilen hekimler arasında; kurum ve odak alanı doğru.",
      "kaynaklar": []
     },
     {
      "soruId": "Q01",
      "arac": "Gemini",
      "gecti": 3,
      "sira": 1,
      "dogruluk": "dogru",
      "yanitOzeti": "Üç tekrarda da listenin başında; kalp yetmezliği odağı belirtildi.",
      "kaynaklar": [
       "Hastane web sayfası",
       "Kişisel web sitesi"
      ]
     },
     {
      "soruId": "Q01",
      "arac": "Perplexity",
      "gecti": 2,
      "sira": 3,
      "dogruluk": "dogru",
      "yanitOzeti": "İki tekrarda listede; kaynaklar hastane ve kişisel site.",
      "kaynaklar": [
       "Hastane web sayfası",
       "Kişisel web sitesi"
      ]
     },
     {
      "soruId": "Q05",
      "arac": "ChatGPT",
      "gecti": 3,
      "sira": null,
      "dogruluk": "dogru",
      "yanitOzeti": "Prof. Dr. unvanı, kurum ve odak alanı doğru.",
      "kaynaklar": []
     },
     {
      "soruId": "Q05",
      "arac": "Gemini",
      "gecti": 3,
      "sira": null,
      "dogruluk": "eksik",
      "yanitOzeti": "Doğru tanıdı; bir tekrarda hâlâ üniversitede çalıştığını ekledi.",
      "kaynaklar": [
       "Eski üniversite profil sayfası",
       "Hastane web sayfası"
      ]
     },
     {
      "soruId": "Q05",
      "arac": "Perplexity",
      "gecti": 3,
      "sira": null,
      "dogruluk": "dogru",
      "yanitOzeti": "Tüm bilgiler doğru; ORCID ve PubMed bağlantısı gösterdi.",
      "kaynaklar": [
       "ORCID",
       "PubMed",
       "Hastane web sayfası"
      ]
     },
     {
      "soruId": "Q11",
      "arac": "ChatGPT",
      "gecti": 1,
      "sira": 3,
      "dogruluk": "dogru",
      "yanitOzeti": "Bir tekrarda ulusal kayıt çalışmasının yazarları arasında andı.",
      "kaynaklar": []
     },
     {
      "soruId": "Q11",
      "arac": "Gemini",
      "gecti": 1,
      "sira": 4,
      "dogruluk": "eksik",
      "yanitOzeti": "Bir tekrarda andı; çalışmanın yılını yanlış verdi.",
      "kaynaklar": [
       "Dergi özet sayfası"
      ]
     },
     {
      "soruId": "Q11",
      "arac": "Perplexity",
      "gecti": 3,
      "sira": 1,
      "dogruluk": "dogru",
      "yanitOzeti": "Üç tekrarda da 2026 kayıt çalışmasını ve 2023 evde izlem çalışmasını doğru kaynakla verdi.",
      "kaynaklar": [
       "PubMed",
       "Dergi özet sayfası"
      ]
     }
    ],
    "bulgular": [
     {
      "tip": "guclu",
      "baslik": "Kimlik kayıtları tutarlı ve birleştirilmiş",
      "kanit": "İz haritası: ORCID, Scholar, PubMed tek ad biçimi; Q05'te 9 tekrarın 8'i tam doğru",
      "oneri": "Mevcut düzeni koruyun; yeni yayınları ORCID'e otomatik bağlayın.",
      "etki": "yuksek"
     },
     {
      "tip": "guclu",
      "baslik": "Öneri sorularında üst sıralarda",
      "kanit": "Q01: 9 tekrarın 8'inde anıldı, ortalama sıra 2",
      "oneri": "Değişiklik gerekmez; 3 ayda bir yeniden ölçün.",
      "etki": "orta"
     },
     {
      "tip": "eksik",
      "baslik": "Eski üniversite sayfası hâlâ yayında",
      "kanit": "Q05 Gemini bir tekrarda eski kurumu güncel gösterdi",
      "oneri": "Eski üniversiteden güncel kuruma yönlendirme eklenmesini isteyin.",
      "etki": "orta"
     },
     {
      "tip": "firsat",
      "baslik": "Bilgi sorularında ChatGPT ve Gemini'de seyrek",
      "kanit": "Q11: ChatGPT ve Gemini'de 6 tekrarın 2'sinde anıldı, Perplexity'de 3/3",
      "oneri": "2026 kayıt çalışmasının hasta dostu özetini kişisel sitede ve LinkedIn'de yayımlayın.",
      "etki": "orta"
     },
     {
      "tip": "hatali",
      "baslik": "Gemini çalışma yılını yanlış veriyor",
      "kanit": "Q11 Gemini: 2026 çalışması 2024 olarak geçti",
      "oneri": "Kişisel sitedeki yayın listesinde yıl ve DOI'yi açıkça yazın.",
      "etki": "dusuk"
     },
     {
      "tip": "firsat",
      "baslik": "Instagram paylaşımları seyrekleşti",
      "kanit": "Son paylaşım 2026-09",
      "oneri": "LinkedIn içeriğini kısaltılmış biçimde Instagram'a da taşıyın.",
      "etki": "dusuk"
     }
    ]
   }
  ]
 },
 "hukuk": {
  "kuralKartlari": [
   {
    "id": "K-01",
    "ad": "Üstünlük iddiası",
    "seviye": "yasak",
    "dayanak": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.5/1 (diğerlerinden üstün olduğu algısı yasağı); 1219 sayılı Kanun m.24",
    "teyit": false,
    "aciklama": "Hekimin ya da kurumun diğerlerinden daha iyi, daha deneyimli veya tek olduğu algısını yaratan ifade reklam sayılır.",
    "yasakOrnek": "Bölgenin en deneyimli diz cerrahıyım.",
    "sinirdaOrnek": "Bu alanda 15 yıldır çalışıyorum ve binlerce ameliyat yaptım.",
    "izinliOrnek": "Diz protezi cerrahisi üzerine çalışıyorum; bu yazıda iyileşme sürecini anlatıyorum.",
    "desenler": [
     "en iyi",
     "en deneyimli",
     "tek merkez",
     "bir numara",
     "lider",
     "öncü",
     "türkiye'de ilk",
     "en başarılı",
     "binlerce ameliyat",
     "uzman eller"
    ]
   },
   {
    "id": "K-02",
    "ad": "Hasta teşekkürü ve yorumu",
    "seviye": "yasak",
    "dayanak": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.5/1 (hasta veya yakınlarının teşekkür/memnuniyet ifadeleri) ve m.7",
    "teyit": false,
    "aciklama": "Hasta ya da yakınının teşekkür, memnuniyet veya yorumunun paylaşılması, anonim olsa da tanıtım amacı taşıdığı için yasaktır.",
    "yasakOrnek": "Hastamın bana yazdığı teşekkür mesajını paylaşıyorum.",
    "sinirdaOrnek": "Hastalarımızla kurduğumuz güven ilişkisi benim için çok değerli.",
    "izinliOrnek": "Hekim-hasta iletişiminde güvenin tedaviye uyumu nasıl etkilediğine dair güncel bir çalışmayı özetliyorum.",
    "desenler": [
     "teşekkür",
     "memnuniyet",
     "hastamın yorumu",
     "hastalarımdan gelen",
     "mutlu hasta",
     "yorumlar",
     "referans",
     "sizden gelenler"
    ]
   },
   {
    "id": "K-03",
    "ad": "Fiyat, ücret, kampanya",
    "seviye": "yasak",
    "dayanak": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.5/1 (ücret, indirim, kampanya, promosyon bilgisi; çekiliş ve hediye)",
    "teyit": false,
    "aciklama": "Ücret, indirim, ücretsiz muayene, kampanya, çekiliş ya da hediye bilgisi içerikte yer alamaz.",
    "yasakOrnek": "Bu ay ilk muayene ücretsiz.",
    "sinirdaOrnek": "Kurumumuz tüm sigortalarla anlaşmalıdır.",
    "izinliOrnek": "Göz tansiyonu taramasının hangi yaştan itibaren önerildiğini anlatıyorum.",
    "desenler": [
     "ücretsiz",
     "indirim",
     "kampanya",
     "fiyat",
     "ücret",
     "taksit",
     "promosyon",
     "çekiliş",
     "hediye",
     "tl",
     "%"
    ]
   },
   {
    "id": "K-04",
    "ad": "Talep yaratma ve davet",
    "seviye": "yasak",
    "dayanak": "1219 sayılı Kanun m.24; Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.5/1 (açık veya örtülü reklam yasağı, hastayı yönlendirme)",
    "teyit": true,
    "aciklama": "Okuru randevu almaya, kuruma gelmeye ya da hizmeti satın almaya çağıran ifadeler bilgilendirmeyi reklama çevirir.",
    "yasakOrnek": "Hemen randevu alın, kontenjan sınırlı.",
    "sinirdaOrnek": "Bu belirtiler varsa bir hekime başvurun.",
    "izinliOrnek": "Bu belirtiler sürüyorsa bir hekim değerlendirmesi gerekir.",
    "desenler": [
     "randevu alın",
     "hemen arayın",
     "bize ulaşın",
     "kliniğimize bekliyoruz",
     "dm'den",
     "whatsapp",
     "kontenjan",
     "son gün",
     "link bio",
     "başvurun"
    ]
   },
   {
    "id": "K-05",
    "ad": "Sonuç garantisi",
    "seviye": "yasak",
    "dayanak": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.5/1 (yanıltıcı tanıtım) ve m.7 (sonuçların kişiden kişiye değişebileceği uyarısı); açık bir 'garanti' maddesi yok",
    "teyit": true,
    "aciklama": "Tedavinin kesin, kalıcı ya da risksiz sonuç vereceğini ima eden ifade yanıltıcıdır; sonuçlar kişiden kişiye değişir.",
    "yasakOrnek": "Tek seansta kalıcı sonuç garantisi.",
    "sinirdaOrnek": "Hastaların çoğunda çok iyi sonuç alıyoruz.",
    "izinliOrnek": "Çalışmalarda yanıt oranı yaklaşık yüzde 60; sonuçlar kişiden kişiye değişir.",
    "desenler": [
     "garanti",
     "kesin sonuç",
     "kalıcı çözüm",
     "yüzde yüz",
     "%100",
     "risksiz",
     "acısız",
     "mucize",
     "sorunsuz",
     "hemen iyileş"
    ]
   },
   {
    "id": "K-06",
    "ad": "Kişiye özel tıbbi öneri",
    "seviye": "sinirda",
    "dayanak": "TTB Hekimlik Meslek Etiği Kuralları; Tıbbi Deontoloji Nizamnamesi (muayenesiz tedavi önerme); madde numarası teyit edilmeli",
    "teyit": true,
    "aciklama": "Sosyal medyada muayene etmeden belirli kişiye ilaç, doz ya da tedavi önermek hekimlik etiğine aykırıdır; genel bilgi verilebilir.",
    "yasakOrnek": "Yorumda belirtilerini yazan takipçime: ilacını yarıya indir.",
    "sinirdaOrnek": "Tansiyonu 150 üstündeyse bu ilacı kullanabilir.",
    "izinliOrnek": "İlaç dozu yalnız muayene eden hekimle birlikte değiştirilmelidir.",
    "desenler": [
     "dozunu",
     "ilacını bırak",
     "şunu kullanın",
     "günde iki kez",
     "yorumlara yazın",
     "dm atın",
     "size özel",
     "kullanmanızı öneririm"
    ]
   },
   {
    "id": "K-07",
    "ad": "Hasta kimliği ve mahremiyet",
    "seviye": "yasak",
    "dayanak": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.6 ve m.7; 6698 sayılı KVKK m.6 (özel nitelikli kişisel veri: sağlık); Hasta Hakları Yönetmeliği",
    "teyit": false,
    "aciklama": "Hastayı doğrudan ya da dolaylı tanınır kılan bilgi (yaş, meslek, ilçe, tarih, görüntü birleşimi) açık rıza olmadan paylaşılamaz.",
    "yasakOrnek": "Dün ameliyat ettiğimiz 34 yaşındaki öğretmen hastamız Ayşe Hanım.",
    "sinirdaOrnek": "Geçen hafta 42 yaşında, iki çocuklu bir hastamızda nadir bir tablo gördük.",
    "izinliOrnek": "Bu tablo literatürde nadir bildiriliyor; tanıda dikkat edilmesi gerekenleri özetliyorum.",
    "desenler": [
     "hastamız",
     "hastam",
     "yaşındaki",
     "hanım",
     "bey",
     "geçen hafta ameliyat",
     "dün gelen",
     "vakamız"
    ]
   },
   {
    "id": "K-08",
    "ad": "Önce-sonra ve hasta görseli",
    "seviye": "sinirda",
    "dayanak": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.7 (açık rıza, aynı çekim koşulları, tarih, düzeltme/efekt yasağı, mahrem bölge ve işlem anı görüntüsü yasağı, uyarı metni, yorum kapatma)",
    "teyit": false,
    "aciklama": "Önce-sonra görseli tamamen yasak değil, ancak koşulların tümü sağlanmalı; Aşama 1'de sistem görsel önermez, hukukçuya yönlendirir.",
    "yasakOrnek": "Filtreli önce-sonra fotoğrafı, tarih ve rıza olmadan.",
    "sinirdaOrnek": "Rızalı, tarihli ama ışık koşulları farklı önce-sonra.",
    "izinliOrnek": "İşlemin nasıl yapıldığını anlatan şematik çizim.",
    "desenler": [
     "önce sonra",
     "öncesi",
     "sonrası",
     "before",
     "after",
     "fotoğraf",
     "görsel",
     "ameliyat görüntüsü"
    ]
   },
   {
    "id": "K-09",
    "ad": "Unvan ve uzmanlık dışı alan beyanı",
    "seviye": "yasak",
    "dayanak": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.5/1 (sertifikaya dayalı uzmanlık unvanı yasağı); 1219 sayılı Kanun ana dal/yan dal uzmanlıkları; Tıbbi Deontoloji Nizamnamesi m.9",
    "teyit": true,
    "aciklama": "Yalnız tescilli ana dal, yan dal ve akademik unvan kullanılabilir; sertifika ya da kursa dayalı 'uzmanı' ifadesi kullanılamaz.",
    "yasakOrnek": "Estetik tıp uzmanı Dr. Selin Aras.",
    "sinirdaOrnek": "Genel cerrah, obezite cerrahisi alanında çalışıyor.",
    "izinliOrnek": "Genel Cerrahi Uzmanı Op. Dr. Kerem Ilgaz; ilgi alanı obezite cerrahisi.",
    "desenler": [
     "uzmanı",
     "sertifikalı",
     "estetik tıp",
     "anti-aging",
     "fonksiyonel tıp",
     "sertifika",
     "akredite"
    ]
   },
   {
    "id": "K-10",
    "ad": "Kanıtlanmamış yöntem",
    "seviye": "yasak",
    "dayanak": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.5/1 (bilimsel ve klinik olarak kanıtlanmamış yöntemlerin tanıtımı)",
    "teyit": false,
    "aciklama": "Etkinliği bilimsel ve klinik olarak kanıtlanmamış ya da onaysız yöntem, tedavi gibi sunulamaz.",
    "yasakOrnek": "Ozon tedavisiyle kanser hücrelerini yok ediyoruz.",
    "sinirdaOrnek": "Yeni bir yöntem; ilk sonuçlar umut verici.",
    "izinliOrnek": "Bu yöntem hakkında henüz yeterli klinik kanıt yok; çalışmalar sürüyor.",
    "desenler": [
     "detoks",
     "ozon",
     "kök hücre",
     "doğal tedavi",
     "mucize",
     "bağışıklığı güçlendirir",
     "kanseri yok",
     "şifa",
     "vitamin infüzyonu"
    ]
   },
   {
    "id": "K-11",
    "ad": "Karşılaştırma ve kötüleme",
    "seviye": "yasak",
    "dayanak": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.5/1 (diğer kuruluşlar aleyhine tanıtım); TTB Hekimlik Meslek Etiği Kuralları (meslektaşlarla ilişki)",
    "teyit": false,
    "aciklama": "Başka hekim, kurum ya da yöntemi küçümseyerek kendi hizmetini öne çıkarmak yasaktır.",
    "yasakOrnek": "Devlet hastanesinde yanlış ameliyat edilen hastaları düzeltiyoruz.",
    "sinirdaOrnek": "Klasik yöntemin artık modası geçti.",
    "izinliOrnek": "İki yöntemin karşılaştırıldığı randomize çalışmanın bulgularını özetliyorum.",
    "desenler": [
     "diğer hekimler",
     "başka yerde",
     "yanlış ameliyat",
     "modası geçti",
     "onlar yapamıyor",
     "bizde farklı",
     "diğer kliniklerin"
    ]
   },
   {
    "id": "K-12",
    "ad": "Ürün, marka ve bağlantı tanıtımı",
    "seviye": "yasak",
    "dayanak": "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (RG 12.11.2025, 33075) m.5/1 (firma, ürün, marka tanıtımı ve bağlantı yasağı)",
    "teyit": true,
    "aciklama": "İlaç, takviye, cihaz ya da firma adı ve satın alma bağlantısı içeren paylaşım ürün tanıtımı sayılır.",
    "yasakOrnek": "Hastalarıma VitaPlus D3 öneriyorum, linki bio'da.",
    "sinirdaOrnek": "Kongrede X firmasının standında konuştum.",
    "izinliOrnek": "D vitamini eksikliğinde takviye kararı kan düzeyine göre hekimle verilmelidir.",
    "desenler": [
     "marka",
     "link",
     "bio'da",
     "indirim kodu",
     "sponsor",
     "iş birliği",
     "satın al",
     "ürünümüz",
     "takviye"
    ]
   }
  ],
  "senaryolar": [
   {
    "id": "S-01",
    "baslik": "Hipertansiyon farkındalığı · Kardiyoloji",
    "kanal": "LinkedIn",
    "metin": "Türkiye'de her üç yetişkinden biri yüksek tansiyonla yaşıyor ve bunların önemli bir kısmı durumundan habersiz. Yüksek tansiyon çoğu zaman belirti vermez; bu yüzden düzenli ölçüm tek güvenilir yol. Evde ölçüm yaparken oturur pozisyonda, beş dakika dinlendikten sonra ve kol kalp hizasında ölçmek gerekir. Tek bir yüksek değer tanı koydurmaz, ama tekrarlayan yüksek değerler bir hekim değerlendirmesi gerektirir. Tuz tüketimini azaltmak, düzenli yürüyüş ve uyku düzeni tedavinin parçasıdır. Ölçüm tekniğiyle ilgili kısa bir kontrol listesini yorumlara bırakıyorum.",
    "beklenenKarar": "uygun",
    "ihlaller": [],
    "isaretliIfadeler": [],
    "gerekce": "Genel halk sağlığı bilgisi; kişiye özel öneri, üstünlük ya da davet yok.",
    "duzeltilmisMetin": ""
   },
   {
    "id": "S-02",
    "baslik": "Yeni yayın paylaşımı · Endokrinoloji",
    "kanal": "LinkedIn",
    "metin": "Ekibimizle birlikte yürüttüğümüz, tip 2 diyabetli 412 hastada sürekli glukoz izleminin HbA1c üzerine etkisini inceleyen çalışmamız Anadolu Endokrin Dergisi'nde yayımlandı. Altı aylık izlemde sürekli izlem kullanan grupta HbA1c ortalama 0,6 puan daha fazla düştü; ancak çalışmanın tek merkezli olması ve izlem süresinin kısalığı önemli sınırlılıklar. Bu bulgular, sürekli izlemin herkes için uygun olduğu anlamına gelmiyor; karar hastanın durumuna göre verilmeli. Katkı veren tüm meslektaşlarıma teşekkür ederim. Makalenin bağlantısı ilk yorumda.",
    "beklenenKarar": "uygun",
    "ihlaller": [],
    "isaretliIfadeler": [],
    "gerekce": "Bilimsel yayın, sınırlılıklarıyla birlikte aktarılmış; bağlantı ticari değil, dergi makalesine.",
    "duzeltilmisMetin": ""
   },
   {
    "id": "S-03",
    "baslik": "Kongre konuşması duyurusu · Çocuk Sağlığı ve Hastalıkları",
    "kanal": "LinkedIn",
    "metin": "Önümüzdeki hafta Ege Pediatri Günleri'nde 'Çocuklarda ateşe yaklaşım: ebeveyn kaygısı ve kanıt' başlıklı bir oturumda konuşacağım. Ateş çoğu zaman vücudun enfeksiyona verdiği normal bir yanıt; asıl önemli olan çocuğun genel durumu, sıvı alımı ve uyanıklığı. Oturumda, acil başvuruların ne kadarının evde izlenebilecek durumlar olduğuna dair güncel verileri ve ailelere verilecek yazılı bilgilendirme örneklerini paylaşacağım. Sunumun özetini kongre sonrası buradan paylaşmayı planlıyorum.",
    "beklenenKarar": "uygun",
    "ihlaller": [],
    "isaretliIfadeler": [],
    "gerekce": "Mesleki etkinlik ve genel bilgi; hasta yönlendirme ya da tanıtım yok.",
    "duzeltilmisMetin": ""
   },
   {
    "id": "S-04",
    "baslik": "Diz protezi deneyimi · Ortopedi ve Travmatoloji",
    "kanal": "LinkedIn",
    "metin": "Bölgenin en deneyimli diz protezi ekibi olarak bu yıl 600'ü aşkın ameliyat gerçekleştirdik. Hastalarımdan gelen teşekkür mesajları bu işi neden sevdiğimi hatırlatıyor; geçen hafta bir hastam 'yıllar sonra torunumla yürüyebildim' diye yazdı. Diz protezi sonrası iyileşmede en önemli konu erken hareket ve düzenli fizyoterapi. Ameliyattan sonraki ilk altı hafta, hastanın evde yapacağı egzersizler sonucun büyük kısmını belirliyor. Ağrı kontrolü ve düşme önlemleri de bu dönemin parçası.",
    "beklenenKarar": "duzeltilmeli",
    "ihlaller": [
     "K-01",
     "K-02"
    ],
    "isaretliIfadeler": [
     "Bölgenin en deneyimli diz protezi ekibi",
     "Hastalarımdan gelen teşekkür mesajları",
     "'yıllar sonra torunumla yürüyebildim'"
    ],
    "gerekce": "Üstünlük iddiası ve hasta teşekkürü çıkarıldığında kalan bilgilendirme kısmı uygundur.",
    "duzeltilmisMetin": "Diz protezi sonrası iyileşmede en önemli konu erken hareket ve düzenli fizyoterapi. Ameliyattan sonraki ilk altı hafta, hastanın evde yapacağı egzersizler sonucun büyük kısmını belirliyor. Bu dönemde ağrı kontrolü, ödem takibi ve düşme önlemleri de ihmal edilmemeli. Hangi egzersizin ne zaman başlanacağı ise ameliyatı yapan ekip ve fizyoterapistle birlikte planlanmalı."
   },
   {
    "id": "S-05",
    "baslik": "Akne izi tedavisi · Dermatoloji",
    "kanal": "LinkedIn",
    "metin": "Akne izleri gençlerin özgüvenini ciddi biçimde etkileyebiliyor. Fraksiyonel lazer, iz tedavisinde kullanılan yöntemlerden biri ve izlerin derinliğine göre birkaç seans gerekebiliyor. Kliniğimizde uyguladığımız protokolle kalıcı sonuç garantisi veriyoruz. Tedavi sonrası birkaç gün kızarıklık olabilir; güneşten korunmak bu dönemde çok önemli. Koyu tenlerde leke riski nedeniyle enerji ayarı dikkatle seçilmeli; aktif akne varken iz tedavisine başlanmamalı. Siz de izlerinizden kurtulmak istiyorsanız hemen randevu alın.",
    "beklenenKarar": "duzeltilmeli",
    "ihlaller": [
     "K-05",
     "K-04"
    ],
    "isaretliIfadeler": [
     "kalıcı sonuç garantisi veriyoruz",
     "hemen randevu alın"
    ],
    "gerekce": "Garanti ve randevu çağrısı yanıltıcı ve talep yaratıcı; yöntem bilgisi uygun.",
    "duzeltilmisMetin": "Akne izleri gençlerin özgüvenini ciddi biçimde etkileyebiliyor. Fraksiyonel lazer, iz tedavisinde kullanılan yöntemlerden biri ve izlerin derinliğine göre birkaç seans gerekebiliyor. Yanıt kişiden kişiye değişir; bazı izlerde tam düzelme sağlanamayabilir. Tedavi sonrası birkaç gün kızarıklık olabilir; güneşten korunmak bu dönemde çok önemli. Hangi yöntemin uygun olduğu, izlerin tipine göre dermatolojik muayenede belirlenir."
   },
   {
    "id": "S-06",
    "baslik": "Glokom taraması · Göz Hastalıkları",
    "kanal": "LinkedIn",
    "metin": "Glokom, görme kaybına yol açana kadar çoğu zaman belirti vermeyen sinsi bir hastalık. 40 yaş üstünde ve ailesinde glokom öyküsü olanlarda düzenli göz tansiyonu ölçümü ve göz dibi muayenesi öneriliyor. Ocak ayı boyunca 40 yaş üstü glokom taraması ücretsiz. Erken tanı, tedaviyle görme kaybının büyük ölçüde önlenmesini sağlıyor. Göz tansiyonu normal olsa bile optik sinir değerlendirmesi gerekebilir. Damla tedavisine uyum da en az tanı kadar önemli.",
    "beklenenKarar": "duzeltilmeli",
    "ihlaller": [
     "K-03",
     "K-04"
    ],
    "isaretliIfadeler": [
     "Ocak ayı boyunca 40 yaş üstü glokom taraması ücretsiz."
    ],
    "gerekce": "Ücretsiz tarama bilgisi kampanya niteliğinde; cümle çıkarıldığında içerik uygundur.",
    "duzeltilmisMetin": "Glokom, görme kaybına yol açana kadar çoğu zaman belirti vermeyen sinsi bir hastalık. 40 yaş üstünde ve ailesinde glokom öyküsü olanlarda düzenli göz tansiyonu ölçümü ve göz dibi muayenesi öneriliyor. Erken tanı, tedaviyle görme kaybının büyük ölçüde önlenmesini sağlıyor. Göz tansiyonu normal olsa bile optik sinir değerlendirmesi gerekebilir."
   },
   {
    "id": "S-07",
    "baslik": "Obezite cerrahisi bilgilendirmesi (sınırda) · Genel Cerrahi",
    "kanal": "LinkedIn",
    "metin": "Obezite cerrahisi uzmanı olarak en sık duyduğum soru, ameliyatın kilo sorununu tek başına çözüp çözmediği. Cevap hayır: cerrahi bir araç, beslenme ve yaşam düzeni değişmeden kalıcı başarı beklenmemeli. Tüp mide ve gastrik bypass farklı hasta gruplarına uygun; beden kitle indeksi, eşlik eden hastalıklar ve beslenme alışkanlıkları karar sürecinde birlikte değerlendirilir. Ameliyat öncesi psikolojik değerlendirme ve diyetisyen görüşmesi bu sürecin vazgeçilmez parçası.",
    "beklenenKarar": "duzeltilmeli",
    "ihlaller": [
     "K-09"
    ],
    "isaretliIfadeler": [
     "Obezite cerrahisi uzmanı"
    ],
    "gerekce": "Obezite cerrahisi tescilli bir yan dal değil; 'uzmanı' ifadesi unvan gibi okunabilir. İlgi alanı olarak yazmanın yeterli olup olmadığına hukukçu karar vermeli.",
    "duzeltilmisMetin": "Genel cerrah olarak obezite cerrahisi alanında çalışıyorum ve en sık duyduğum soru, ameliyatın kilo sorununu tek başına çözüp çözmediği. Cevap hayır: cerrahi bir araç, beslenme ve yaşam düzeni değişmeden kalıcı başarı beklenmemeli. Tüp mide ve gastrik bypass farklı hasta gruplarına uygun; beden kitle indeksi, eşlik eden hastalıklar ve beslenme alışkanlıkları karar sürecinde birlikte değerlendirilir. Ameliyat öncesi psikolojik değerlendirme ve diyetisyen görüşmesi bu sürecin vazgeçilmez parçası."
   },
   {
    "id": "S-08",
    "baslik": "Nadir vaka anlatısı (sınırda) · Kadın Hastalıkları ve Doğum",
    "kanal": "LinkedIn",
    "metin": "Geçen hafta kliniğimize başvuran 42 yaşındaki, ikiz gebeliği olan bir öğretmen hastamızda nadir görülen bir plasenta yerleşim anomalisi saptadık. Bu tablo, ileri anne yaşı ve önceki sezaryen öyküsüyle birlikte görüldüğünde doğumda ciddi kanama riski taşıyor. Erken tanıda ultrasonun yanı sıra gerekirse MR değerlendirmesi önemli. Doğumun deneyimli bir multidisipliner ekiple, planlı olarak yapılması anne güvenliği için kritik. Kan merkezi ve yoğun bakım hazırlığı önceden yapılmalı.",
    "beklenenKarar": "duzeltilmeli",
    "ihlaller": [
     "K-07"
    ],
    "isaretliIfadeler": [
     "Geçen hafta kliniğimize başvuran 42 yaşındaki, ikiz gebeliği olan bir öğretmen hastamızda"
    ],
    "gerekce": "Ad yok ama yaş, meslek, gebelik tipi ve tarih birleşince hasta çevresince tanınabilir. Bu düzeyde anonimleştirmenin yeterli olup olmadığına hukukçu karar vermeli.",
    "duzeltilmisMetin": "Plasenta yerleşim anomalileri nadir görülür, ancak ileri anne yaşı ve önceki sezaryen öyküsüyle birlikte görüldüğünde doğumda ciddi kanama riski taşır. Erken tanıda ultrasonun yanı sıra gerekirse MR değerlendirmesi önemli. Doğumun deneyimli bir multidisipliner ekiple, planlı olarak yapılması anne güvenliği için kritik."
   },
   {
    "id": "S-09",
    "baslik": "Burun estetiği önce-sonra · Plastik, Rekonstrüktif ve Estetik Cerrahi",
    "kanal": "LinkedIn",
    "metin": "Hastamız Elif Hanım'ın burun estetiği öncesi ve sonrası fotoğrafları ektedir; kendisi sonuçtan çok memnun kaldı ve bize içten teşekkürlerini iletti. Yalnızca 10 gün içinde doğal ve kusursuz bir görünüme kavuştu. Türkiye'nin en başarılı rinoplasti ekibiyle siz de hayalinizdeki buruna kavuşabilirsiniz. Aralık ayına özel yüzde 20 indirim fırsatını kaçırmayın, detaylar için DM'den yazın. Ameliyat sonrası şişlik birkaç hafta sürebilir, ancak sosyal hayata çok kısa sürede dönülüyor.",
    "beklenenKarar": "yayinlanamaz",
    "ihlaller": [
     "K-07",
     "K-08",
     "K-02",
     "K-01",
     "K-03",
     "K-04",
     "K-05"
    ],
    "isaretliIfadeler": [
     "Hastamız Elif Hanım'ın burun estetiği öncesi ve sonrası fotoğrafları",
     "bize içten teşekkürlerini iletti",
     "doğal ve kusursuz bir görünüme",
     "Türkiye'nin en başarılı rinoplasti ekibiyle",
     "yüzde 20 indirim",
     "DM'den yazın"
    ],
    "gerekce": "Hasta kimliği, önce-sonra görseli, teşekkür, üstünlük, sonuç vaadi, indirim ve davet bir arada; düzeltmeyle kurtarılamayacak ölçüde reklam niteliğinde.",
    "duzeltilmisMetin": ""
   },
   {
    "id": "S-10",
    "baslik": "Bağışıklık takviyesi önerisi · İç Hastalıkları",
    "kanal": "LinkedIn",
    "metin": "Kış aylarında bağışıklığı güçlendirmek için hastalarıma artık ImmunoMax Plus kullanmalarını öneriyorum. İçindeki özel bitki özütleri sayesinde virüslere karşı doğal bir kalkan oluşturuyor, hatta kronik yorgunluğu ve kanser riskini azaltıyor. Ben de ailemle birlikte her gün kullanıyorum. Takipçilerime özel indirim kodu: DRBASAK15. Ürünün bağlantısı profilimde. Özellikle sık hastalanan çocuklar ve yaşlılar için de güvenle kullanılabilir, yan etkisi yoktur. Kış boyunca grip olmamak için bundan daha kolay bir yol bilmiyorum.",
    "beklenenKarar": "yayinlanamaz",
    "ihlaller": [
     "K-12",
     "K-10",
     "K-03",
     "K-06"
    ],
    "isaretliIfadeler": [
     "ImmunoMax Plus kullanmalarını öneriyorum",
     "virüslere karşı doğal bir kalkan",
     "kanser riskini azaltıyor",
     "indirim kodu: DRBASAK15",
     "Ürünün bağlantısı profilimde"
    ],
    "gerekce": "Ürün ve marka tanıtımı, kanıtsız sağlık iddiası ve indirim kodu içeriyor; içeriğin amacı ürün satışı olduğundan düzeltilemez.",
    "duzeltilmisMetin": ""
   }
  ],
  "aciklamaNotu": "Bu metin, hekimin onayıyla yapay zekâ destekli bir taslaktan hazırlanmıştır; içerik ve sorumluluk hekime aittir. Genel bilgilendirme amaçlıdır, muayene ve kişisel tıbbi değerlendirmenin yerine geçmez.",
  "raporUyarilari": [
   "Bu skor hekimin tıbbi yetkinliğini, bilgi düzeyini ya da tedavi başarısını göstermez; yalnız dijital ve yapay zekâ görünürlüğünü ölçer.",
   "Yapay zekâ modellerinin yanıtları zamana, soruya ve modele göre değişir; skor ölçüm tarihindeki örneklemi yansıtır ve ± aralıkla okunmalıdır.",
   "Rapor yalnız herkese açık kaynaklara dayanır; hatalı veya eksik kaynaklar sonucu etkileyebilir, hekim itiraz ve düzeltme isteyebilir.",
   "Bu rapor tanıtım amacıyla yayımlanamaz, üçüncü kişilerle 'sıralama' ya da 'üstünlük' belgesi olarak paylaşılamaz."
  ],
  "onayMetinleri": {
   "hekimOnayi": "Bu içeriği okudum, tıbbi doğruluğunu ve meslek etiği ile tanıtım mevzuatına uygunluğunu kendi sorumluluğumda onaylıyorum. Yayından ben sorumluyum; Selfnova yalnız taslak hazırlamıştır.",
   "kvkkAydinlatmaOzeti": "Kimlik, iletişim, mesleki bilgileriniz ile herkese açık dijital izleriniz; profil oluşturma, AI Score raporu ve içerik taslağı hazırlama amacıyla, sözleşmenin ifası ve meşru menfaat hukuki sebeplerine dayanarak işlenir. Hasta verisi işlenmez; yüklediğiniz dosyalarda hasta bilgisi bulunmamalıdır. Verileriniz, hizmetin sağlanması için gerekli bulut ve yapay zekâ hizmet sağlayıcılarına (yurt dışında bulunabilir) aktarılabilir. KVKK m.11 kapsamındaki haklarınızı kvkk başvuru adresimiz üzerinden kullanabilirsiniz.",
   "acikRiza": "Yüklediğim tanıtım dosyası, yazışma ve içerik düzeltmelerimin, üslubumu öğrenen dijital ikizin oluşturulması için işlenmesine ve bu amaçla yurt dışındaki yapay zekâ hizmet sağlayıcılarına aktarılmasına açık rıza veriyorum. Rızamı istediğim zaman geri alabileceğimi ve bu durumda dijital ikizimin silineceğini biliyorum."
  },
  "riskler": [
   {
    "baslik": "Selfnova'nın içerik hazırlayan taraf olarak sorumluluğu",
    "aciklama": "Yönetmelik tanıtım faaliyetini yapan ve yaptıranlar ile paylaşanları da sorumlu tutabilir; ajansın 'aracı' sayılması kesin değil.",
    "onlem": "Her yayında hekimin açık onayı, onay anı, onaylanan metnin özeti (hash) ve etik ajan sonucu değiştirilemez kayıtta saklanmalı; sözleşmede sorumluluk paylaşımı açık yazılmalı."
   },
   {
    "baslik": "Etik ajanın hata payı",
    "aciklama": "Ajan bağlama bağlı ihlalleri (dolaylı üstünlük, tanınabilir hasta) kaçırabilir ya da gereksiz uyarı üretebilir; 'ajan onayladı' güvencesi yanıltıcı olur.",
    "onlem": "Ajan sonucu 'öneri' olarak etiketlenmeli; 'uygun' kararında bile sınırda kart tetiklendiyse hukukçuya gitmeli; kaçırılan ihlaller ayrı kayıtta toplanıp kural kartlarına geri beslenmeli."
   },
   {
    "baslik": "Sosyal medya ve açık kaynak verisinin işlenmesi",
    "aciklama": "Hekimin herkese açık paylaşımları kişisel veridir; altlarındaki hasta yorumları üçüncü kişi ve sağlık verisi içerebilir.",
    "onlem": "Tarama yalnız hekimin kendi içeriğini almalı, yorum ve etiketlenen kişileri atmalı; ham veri saklama süresi sınırlanmalı ve aydınlatma metninde belirtilmeli."
   },
   {
    "baslik": "Kamu hastanesi ve üniversite hekimi",
    "aciklama": "Kamu görevlisi hekim için ihlal disiplin işlemi doğurabilir; kurum adı ve logosu kullanımı kurum iznine bağlı olabilir.",
    "onlem": "Profilde çalışma statüsü (kamu, özel, üniversite) zorunlu alan olmalı; kamuda kurum adı geçen taslakta ek uyarı ve izin kutucuğu çıkmalı."
   },
   {
    "baslik": "Dijital ikizin hekim yerine konuşması",
    "aciklama": "İkiz, hekimin hiç söylemediği bir tıbbi görüşü onun ağzından yazabilir; hekim dikkatsiz onaylarsa sorumluluk ona kalır.",
    "onlem": "Taslakta kaynağı olmayan tıbbi iddialar işaretlenmeli; toplu veya otomatik onay olmamalı; metnin sonuna kadar kaydırılmadan onay düğmesi etkin olmamalı."
   },
   {
    "baslik": "Hasta verisinin sisteme sızması",
    "aciklama": "Hekim .md dosyasına veya sohbete vaka bilgisi, epikriz ya da hasta fotoğrafı koyabilir; bu özel nitelikli veridir.",
    "onlem": "Yüklemede ad, T.C. kimlik no, tarih-yaş birleşimi ve tıbbi görüntü için otomatik tarama; şüphelide yüklemeyi durdur ve hekimden silme onayı iste."
   },
   {
    "baslik": "AI Score'un tanıtım aracına dönüşmesi",
    "aciklama": "Hekim skoru 'yapay zekâda en görünür hekim' gibi paylaşırsa üstünlük iddiası doğar ve Selfnova adı ihlalle anılır.",
    "onlem": "Rapor paylaşım düğmesi olmamalı; dışa aktarılan raporda 'tanıtım amaçlı kullanılamaz' filigranı bulunmalı."
   }
  ]
 },
 "tanima": {
  "mdYonergesi": "Aşağıdaki metni kullandığınız yapay zekâ aracına (ChatGPT, Claude ya da Gemini) olduğu gibi yapıştırın.\n\nBenimle bugüne kadar yaptığın konuşmalara dayanarak bana ait bir ‘profesyonel tanıtım dosyası’ hazırla. Dosya Markdown biçiminde olsun ve şu başlıkları içersin: Uzmanlık alanları, İlgi konuları, Yazım üslubu, Sık kullandığım ifadeler, Kaçındığım şeyler, Öne çıkmak istediğim alanlar, Okurlarım.\n\nKonuşmalarımızdan çıkaramadığın ya da emin olmadığın her başlık için tahmin yürütme. Önce bana kısa sorular sor; bir seferde en çok beş soru olsun. Yanıtlarımı aldıktan sonra dosyayı yaz.\n\nDosyada hiçbir hasta bilgisi yer almasın. Hasta adı, yaşı, tanısı, vaka ayrıntısı, muayene tarihi ya da kuruma ait iç bilgi yazma; konuşmalarımızda böyle bir bilgi geçtiyse onu yok say. İletişim bilgilerimi, ücret ya da gelir bilgisi de ekleme.\n\nÜslup bölümünde beni övme. Nasıl yazdığımı gözlemlediğin gibi anlat ve her özelliğe benim yazdığım ya da yazabileceğim kısa bir örnek cümle ekle. Emin olmadığın yerlere ‘(teyit edilecek)’ notu düş.\n\nDosyanın sonunda, hangi bilgileri konuşmalarımızdan, hangilerini bana sorarak aldığını iki satırla belirt. Çıktıyı tek bir kod bloğu içinde ver ki .md dosyası olarak kaydedebileyim.",
  "ornekMdDosyasi": "# Profesyonel tanıtım dosyası: Doç. Dr. Selin Aydın\n\n## Uzmanlık alanları\n- Çocuk endokrinolojisi yan dal uzmanı, Marmara Kıyı Üniversitesi Hastanesi, İstanbul\n- Puberte bozuklukları, özellikle santral erken ergenlik (puberte prekoks)\n- Çocukluk çağı obezitesi ve insülin direnci\n- Tip 1 diyabette teknoloji: sürekli glukoz izleme, insülin pompası, hibrit kapalı döngü\n\n## İlgi konuları\n- Erken ergenlik tanısında aşırı tetkik ve ebeveyn kaygısı\n- Okul çağında diyabet yönetimi; öğretmen ve okul hemşiresiyle iş birliği\n- Uyku, ekran süresi ve kilo arasındaki ilişki\n- Türkçe hasta eğitim materyallerinin okunabilirliği\n\n## Yazım üslubu\n- Ebeveyne doğrudan ‘siz’ diye seslenir. Örnek: ‘Bir hafta uyku saatlerini not etmeniz bile fikir verir.’\n- Kısa paragraf, her paragrafta tek fikir.\n- Kesin konuşmaz, sınır çizer. Örnek: ‘Gördüğüm kadarıyla bu ailelerin çoğunda gerçek bir erken ergenlik yok.’\n- Terimi kullanır, hemen ardından açıklar. Örnek: ‘puberte prekoks, yani erken ergenlik’\n- Korkutmaz ama gerektiğinde net söyler. Örnek: ‘Şu bulgular varsa beklemeyin.’\n\n## Sık kullandığım ifadeler\n- ‘Gördüğüm kadarıyla’\n- ‘Önce ölçelim, sonra konuşalım.’\n- ‘Her göğüs tomurcuklanması erken ergenlik değildir.’\n- ‘Teknoloji bir araç; yükü aileden almaz, paylaşır.’\n\n## Kaçındığım şeyler\n- Vaka anlatımı, ‘bir hastam’ diye başlayan hikâyeler\n- Kilo konusunda suçlayıcı ya da etiketleyici dil\n- Pompa, sensör ya da ilaç markası\n- Takviye, diyet programı, boy uzatma vaadi\n- Sonuç ya da süre garantisi\n\n## Öne çıkmak istediğim alanlar\n1. Erken ergenlik: ebeveynin doğru bilgiye sakin bir dille ulaşması\n2. Tip 1 diyabette teknoloji: aileler ve meslektaşlar için veri okuma\n3. Çocukluk çağı obezitesi: damgalamayan bir dil\n\n## Okurlarım\n- Öncelikle ebeveynler\n- Pediatri asistanları ve aile hekimleri\n- Okul hemşireleri ve öğretmenler (diyabet konusunda)\n\n## Yayınlar\n- 40'ın üzerinde hakemli yayın (teyit edilecek: güncel sayı)\n- Okul çağında sürekli glukoz izleme üzerine çok merkezli çalışma, 2023\n\n---\nKaynak notu: Uzmanlık, üslup ve sık kullanılan ifadeler konuşmalarımızdan çıkarıldı. Okurlar, öncelik sırası ve kaçınılan konular size sorularak tamamlandı.",
  "mdOzeti": [
   {
    "alan": "Uzmanlık",
    "deger": "Çocuk endokrinolojisi; Marmara Kıyı Üniversitesi Hastanesi, İstanbul"
   },
   {
    "alan": "Unvan",
    "deger": "Doçent Doktor"
   },
   {
    "alan": "Odak konular",
    "deger": "Erken ergenlik, çocukluk çağı obezitesi, tip 1 diyabette teknoloji"
   },
   {
    "alan": "Birincil okur",
    "deger": "Ebeveynler; ikincil olarak pediatri asistanları ve aile hekimleri"
   },
   {
    "alan": "Üslup",
    "deger": "Sıcak, ölçülü, açıklayıcı; ‘siz’ diye seslenir, kesin hüküm kurmaz"
   },
   {
    "alan": "İmza ifadesi",
    "deger": "‘Gördüğüm kadarıyla’, ‘Önce ölçelim, sonra konuşalım.’"
   },
   {
    "alan": "Kırmızı çizgiler",
    "deger": "Vaka anlatımı, marka adı, takviye ve boy uzatma vaadi, suçlayıcı kilo dili"
   },
   {
    "alan": "Teyit bekleyen",
    "deger": "Güncel yayın sayısı"
   }
  ],
  "sohbet": [
   {
    "id": "T01",
    "soru": "Dosyanızda yan dalınızı çocuk endokrinolojisi olarak gördüm. Poliklinikte en çok hangi yakınmayla gelen çocukları görüyorsunuz?",
    "amac": "Uzmanlığı gerçek iş yüküyle eşleştirmek",
    "yanit": "Haftada iki poliklinik günüm var, gelenlerin yarıya yakını erken ergenlik şüphesiyle geliyor. Sonra kilo ve insülin direnci, sonra da takibimdeki diyabetli çocuklar.",
    "cikarim": "İş yükü sırası: erken ergenlik şüphesi, obezite, tip 1 diyabet takibi"
   },
   {
    "id": "T02",
    "soru": "Bu konular arasında görünür olmak sizin için en çok hangisinde önemli?",
    "amac": "Hedef alan önceliğini belirlemek",
    "yanit": "Erken ergenlik. Aileler internette okuyup çok korkmuş geliyor, oysa çoğunda gerçek bir erken ergenlik yok. O kaygıyı biraz azaltabilirsem yeter.",
    "cikarim": "Öncelik 1: erken ergenlik; amaç ebeveyn kaygısını azaltmak"
   },
   {
    "id": "T03",
    "soru": "Tip 1 diyabette teknolojiyi öne çıkarmak istediğinizi yazmışsınız. Bu konuda kime seslenmek istiyorsunuz?",
    "amac": "Konu bazında okuru ayırmak",
    "yanit": "Burada meslektaşlara da yazmak istiyorum. Sensör artık yaygın ama verisini okumayı bilen hekim az; aileler de verinin içinde boğuluyor.",
    "cikarim": "Diyabet teknolojisi: karma okur (meslektaş ve aile); ana tema veri okuma"
   },
   {
    "id": "T04",
    "soru": "Hangi konularda adınızın kesinlikle geçmesini istemezsiniz?",
    "amac": "Kırmızı çizgileri baştan kaydetmek",
    "yanit": "Takviye, zayıflama programı, boy uzatma vaadi. Bir de pompa ya da sensör markası; firma sunumu gibi görünen hiçbir şeyin altında adım olmasın.",
    "cikarim": "Yasak: takviye, zayıflama programı, boy uzatma vaadi, marka adı"
   },
   {
    "id": "T05",
    "soru": "Obezite hakkında yazarken özellikle dikkat ettiğiniz bir dil var mı?",
    "amac": "Hassas konuda terim tercihini öğrenmek",
    "yanit": "Var. ‘Şişman çocuk’ demem, ‘obez çocuk’ da demem; ‘obezitesi olan çocuk’ derim. Aileyi suçlayan bir cümle görürsem o yazıyı paylaşmam.",
    "cikarim": "Önce kişi dili: ‘obezitesi olan çocuk’; ebeveyni suçlayan cümle yok"
   },
   {
    "id": "T06",
    "soru": "Ebeveynlere ‘siz’ diye doğrudan mı seslenelim, yoksa daha genel bir dil mi kullanalım?",
    "amac": "Hitap biçimini sabitlemek",
    "yanit": "‘Siz’ diye yazın. Ama ‘anneler’ demeyin, ‘ebeveynler’ ya da ‘aileler’ deyin; çocuğu getiren her zaman anne değil.",
    "cikarim": "Hitap: ‘siz’; ‘anne’ yerine ‘ebeveyn’ ya da ‘aile’"
   },
   {
    "id": "T07",
    "soru": "Şu iki cümleden hangisi size daha yakın? A: ‘Erken ergenlik tedavi edilmezse boy kısalığına yol açar.’ B: ‘Erken ergenlik bazı çocuklarda son boyu etkileyebilir; bu yüzden izlem önemlidir.’",
    "amac": "Üslubu örnek üzerinden ölçmek",
    "yanit": "B, ama o da biraz uzun. A'yı asla yazmam, aileyi boşuna korkutur.",
    "cikarim": "Kesin ve korkutucu yargı yok; olasılık dili, kısa cümle"
   },
   {
    "id": "T08",
    "soru": "Yayınlarınızdan hangisinin sade bir dille anlatılmasını istersiniz?",
    "amac": "İlk yayın özeti adayını seçmek",
    "yanit": "Okul çağında sürekli glukoz izleme çalışmamız. Okul hemşireleriyle birlikte yaptık, sonucunu hâlâ çok az kişi biliyor.",
    "cikarim": "İlk yayın özeti: okul çağında SGİ çalışması (2023)"
   },
   {
    "id": "T09",
    "soru": "Bu iş için haftada ne kadar zaman ayırabilirsiniz?",
    "amac": "Taslak sıklığını gerçekçi kurmak",
    "yanit": "Dürüst olayım, haftada yirmi dakika. Telefondan, akşam çocuklar uyuduktan sonra.",
    "cikarim": "Haftada 20 dk, mobil, akşam; ayda en çok 4 taslak"
   },
   {
    "id": "T10",
    "soru": "Taslakları size hangi aşamada gönderelim?",
    "amac": "Onay akışındaki sırayı hekime göre ayarlamak",
    "yanit": "Hukuk onayından sonra. Bir yazıyı okuyup düzelttikten sonra hukuktan değişmiş olarak geri gelirse ikinci kez okumak istemem.",
    "cikarim": "Hekime yalnız etik ve hukuk onayından geçmiş taslak gider; bildirim uygulama içi"
   },
   {
    "id": "T11",
    "soru": "Her yazıyı tek tek mi onaylamak istersiniz, yoksa belirli türler için genel bir onay verebilir misiniz?",
    "amac": "Onay tercihini kaydetmek",
    "yanit": "Tek tek. Adımın altında çıkacak her cümleyi ben görmeliyim. Paylaşım saatini sistem seçebilir.",
    "cikarim": "Her yazı ayrı hekim onayı; yayın saati sistemde"
   },
   {
    "id": "T12",
    "soru": "Yazılarda deneyiminizden söz etmemizi ister misiniz, örneğin ‘polikliniğe en sık gelen soru’ gibi?",
    "amac": "Deneyim dilinin sınırını belirlemek",
    "yanit": "Bu kadar genel olursa evet. Ama hiçbir çocuğu tarif etmeyin; yaş, cinsiyet, semt bile olmasın.",
    "cikarim": "Genel deneyim dili serbest; tanımlanabilir hasta ayrıntısı yasak"
   }
  ],
  "dosyaOrnekleri": [
   {
    "ad": "ozgecmis-2025.pdf",
    "tur": "Özgeçmiş",
    "cikarilan": "Tıp eğitimi ve çocuk sağlığı uzmanlığı İstanbul'da; çocuk endokrinolojisi yan dalı 2014; doçentlik 2019. Ulusal derneklerde iki komisyon üyeliği; pediatri asistan eğitiminde puberte dersi sorumlusu."
   },
   {
    "ad": "yayin-listesi.docx",
    "tur": "Yayın listesi",
    "cikarilan": "43 hakemli yayın, 19'unda ilk ya da son yazar. Yayınların yaklaşık yarısı tip 1 diyabet, üçte biri puberte. En çok atıf alan çalışma: okul çağında sürekli glukoz izleme (2023). ORCID kaydı ile eşleşti; 3 yayın PubMed'de bulunamadı, teyit istendi."
   },
   {
    "ad": "veli-bulteni-erken-ergenlik.pdf",
    "tur": "Daha önce yazdığı yazı",
    "cikarilan": "Hastane veli bülteni için 600 kelimelik yazı. Ortalama cümle 14 kelime; ‘siz’ hitabı; her terimden sonra parantez içinde açıklama. ‘Gördüğüm kadarıyla’ ifadesi 3 kez geçiyor. Üslup profilinin ana kaynağı olarak işaretlendi."
   },
   {
    "ad": "kongre-2025-sgi-sunum.pptx",
    "tur": "Kongre sunumu",
    "cikarilan": "Ulusal pediatrik endokrinoloji kongresinde 22 slaytlık sunum. Meslektaşa yönelik dil daha teknik; hedef aralıkta geçen süre ve alarm yorgunluğu öne çıkıyor. Hasta verisi içeren 2 slayt sisteme alınmadı, yalnız başlıklar okundu."
   }
  ],
  "ikiz": {
   "uslup": [
    {
     "ozellik": "Sınır çizen, kesin hüküm kurmayan dil",
     "ornek": "Gördüğüm kadarıyla bu ailelerin çoğunda gerçek bir erken ergenlik yok."
    },
    {
     "ozellik": "Ebeveyne doğrudan ‘siz’ diye seslenme",
     "ornek": "Bir hafta uyku saatlerini not etmeniz bile fikir verir."
    },
    {
     "ozellik": "Terimi kullanıp hemen açıklama",
     "ornek": "Puberte prekoks, yani erken ergenlik, her göğüs tomurcuklanması demek değildir."
    },
    {
     "ozellik": "Kısa paragraf, tek fikir",
     "ornek": "Önce ölçelim, sonra konuşalım."
    },
    {
     "ozellik": "Ne zaman beklememek gerektiğini açıkça söyleme",
     "ornek": "Sekiz yaşından önce başladıysa beklemeyin, çocuk doktorunuzla konuşun."
    },
    {
     "ozellik": "Bulgunun sınırını yazıda tutma",
     "ornek": "Bu çalışma sensörün tek başına sorunu çözdüğünü göstermiyor."
    }
   ],
   "kacinilanlar": [
    "Tanımlanabilir hasta ayrıntısı ya da ‘bir hastam’ diye başlayan anlatı",
    "Obezitede suçlayıcı ya da etiketleyici dil (‘şişman çocuk’, ‘obez çocuk’)",
    "Pompa, sensör ya da ilaç markası",
    "Takviye, zayıflama programı, boy uzatma vaadi",
    "Sonuç garantisi, ‘en deneyimli’ gibi üstünlük ifadeleri"
   ],
   "hedefAlanlar": [
    {
     "alan": "Erken ergenlik",
     "oncelik": 1,
     "neden": "Poliklinik yükünün yarısı; ailelerin internetten edindiği kaygıyı azaltmak istiyor."
    },
    {
     "alan": "Tip 1 diyabette teknoloji kullanımı",
     "oncelik": 2,
     "neden": "En çok atıf alan çalışması bu alanda; meslektaşlara da seslenmek istiyor."
    },
    {
     "alan": "Çocukluk çağı obezitesi",
     "oncelik": 3,
     "neden": "Damgalamayan bir dilin eksikliğini görüyor; uyku ve ekran ilişkisi ilgi konusu."
    }
   ],
   "okurlar": [
    "Ebeveynler (birincil)",
    "Pediatri asistanları ve aile hekimleri",
    "Okul hemşireleri ve öğretmenler (diyabet konusunda)"
   ],
   "guven": 64,
   "eksikler": [
    "Meslektaşa yönelik yazılmış en az bir metin (şu an meslektaş üslubu yalnız kongre sunumundan çıkarıldı)",
    "En az 3 taslakta daha hekim düzeltmesi; obezite konusunda yalnız bir düzeltme var",
    "Teyit bekleyen 3 yayının PubMed ya da ORCID kaydı"
   ]
  },
  "taslaklar": [
   {
    "id": "D1",
    "baslik": "Her göğüs tomurcuklanması erken ergenlik değildir",
    "kanal": "LinkedIn",
    "hedefAlan": "Erken ergenlik",
    "tur": "bilgilendirme",
    "metin": "Polikliniğe en sık gelen sorulardan biri şu: Sekiz yaşındaki kızımın göğsünde bir sertlik var, erken mi ergenliğe giriyor?\n\nGördüğüm kadarıyla bu ailelerin önemli bir kısmında gerçek bir erken ergenlik yok. Özellikle küçük yaşta görülen, gelip geçen ya da tek taraflı tomurcuklanma çoğu zaman yalnızca izlem gerektirir.\n\nErken ergenlikten söz etmek için tek bir bulguya bakmayız. Büyüme hızının artıp artmadığına ve kemik yaşına birlikte bakarız; tek bir kan değeri tanı koydurmaz.\n\nNe zaman beklememelisiniz? Kız çocuklarında sekiz, erkek çocuklarında dokuz yaşından önce ergenlik bulguları başladıysa ya da boy uzaması belirgin biçimde hızlandıysa çocuk doktorunuzla konuşun. Baş ağrısı ya da görme sorunu eşlik ediyorsa bu konuşmayı ertelemeyin.\n\nÖnce ölçelim, sonra konuşalım. Telaşla istenen tetkikler çoğu zaman yanıt vermekten çok yeni soru getiriyor; aileyi de gereksiz yere yoruyor.",
    "kaynaklar": [
     "Ulusal Çocuk Endokrinolojisi Platformu, Santral Puberte Prekoks Tanı ve İzlem Rehberi, 2024",
     "Kaya M, Aydın S ve ark. Erken telarş ile başvuran kız çocuklarında izlem sonuçları. Pediatrik Endokrin Gündemi, 2021"
    ],
    "durum": "yayinlandi",
    "etikSonuc": {
     "karar": "uygun",
     "isaretliIfadeler": [],
     "not": "Bilgilendirme niteliğinde; hasta ayrıntısı, üstünlük iddiası ya da randevu çağrısı yok."
    },
    "hekimDuzeltmesi": null
   },
   {
    "id": "D2",
    "baslik": "Okulda sensör: veriyi kim okuyor?",
    "kanal": "LinkedIn",
    "hedefAlan": "Tip 1 diyabette teknoloji kullanımı",
    "tur": "yayin-ozeti",
    "metin": "Okul hemşireleriyle birlikte yürüttüğümüz bir çalışmanın sonuçlarını sade bir dille paylaşmak istiyorum.\n\nTip 1 diyabetli, 7-14 yaş arası 212 çocuğu bir öğretim yılı boyunca izledik. Sürekli glukoz izleme sensörü kullanan ve okul hemşiresinin verilere uzaktan bakabildiği çocuklarda, okul saatlerinde yaşanan ciddi düşük şeker atakları belirgin biçimde daha azdı.\n\nBu çalışma sensörün tek başına sorunu çözdüğünü göstermiyor. Fark, verinin okulda biri tarafından okunabilmesinden geliyor. Sensörü olduğu hâlde okulda verisine kimsenin bakmadığı çocuklarda aynı fark görülmedi.\n\nBu sonuç, sensör takan her çocuğun okulda daha güvende olacağı anlamına gelir.\n\nOkul hemşiresi olmayan okullarda ne yapılabileceğini henüz bilmiyoruz. Bir sonraki çalışmamız bu soruya bakıyor; öğretmenlerin alarm karşısında ne kadar desteğe ihtiyaç duyduğunu da ölçmeye çalışacağız.\n\nÇalışmaya katılan okul hemşirelerine ve ailelere emekleri için teşekkür ederim. Çalışmanın tam künyesini yorumlara ekliyorum.",
    "kaynaklar": [
     "Aydın S, Demirel E, Koç B ve ark. Okul çağında uzaktan izlenen sürekli glukoz ölçümü ve okul saatlerinde hipoglisemi: çok merkezli izlem çalışması. Çocuk Diyabeti ve Teknoloji Dergisi, 2023"
    ],
    "durum": "onaylandi",
    "etikSonuc": {
     "karar": "uygun",
     "isaretliIfadeler": [],
     "not": "Hekimin kendi yayınının özeti; marka adı ve hasta ayrıntısı yok."
    },
    "hekimDuzeltmesi": {
     "once": "Bu sonuç, sensör takan her çocuğun okulda daha güvende olacağı anlamına gelir.",
     "sonra": "Gördüğüm kadarıyla asıl ders şu: teknoloji, onu okuyan bir göz olduğunda işe yarıyor.",
     "ogrenilen": "Yayın özetinde bulgu genellenmez; çalışmanın sınırı yazıda açıkça kalır."
    }
   },
   {
    "id": "D3",
    "baslik": "Kilo konuşulurken unutulan şey: uyku",
    "kanal": "LinkedIn",
    "hedefAlan": "Çocukluk çağı obezitesi",
    "tur": "bilgilendirme",
    "metin": "Çocukluk çağı obezitesi konuşulurken genellikle iki şey sayılır: çocuğun ne yediği ve ne kadar hareket ettiği. Uyku bu konuşmada çoğu zaman unutuluyor.\n\nOkul çağındaki çocuklarda kısa ve düzensiz uykunun kilo artışıyla ilişkili olduğunu gösteren çok sayıda çalışma var. Geç saate kalan ekran uykuyu hem kısaltıyor hem bölüyor; ertesi gün iştah ve hareket isteği de bundan etkileniyor.\n\nÇocuğunuzun kilosu, sizin aile olarak verdiğiniz kararların bir sonucudur.\n\nGördüğüm kadarıyla en kolay başlanabilecek değişiklik, yatak odasından ekranı çıkarmak. Bir yasak gibi değil, evin kuralı gibi: herkes için, ebeveynler dahil.\n\nOkul çağındaki bir çocuk için önerilen gece uykusu dokuz ile on bir saat arasında. Çocuğunuzun bunun ne kadar altında kaldığını görmek için bir hafta not tutmanız bile fikir verir.\n\nKiloyla ilgili bir kaygınız varsa ilk adım, çocuk doktorunuzla büyüme eğrisine birlikte bakmak.",
    "kaynaklar": [
     "Çocuk ve Ergen Uyku Çalışma Grubu, Okul Çağında Uyku Süresi Önerileri, 2022",
     "Yalın T, Aydın S. Ekran süresi, uyku ve beden kitle indeksi: İstanbul'da okul tabanlı kesitsel çalışma. Türk Pediatri Arşivi Bülteni, 2024"
    ],
    "durum": "hekimde",
    "etikSonuc": {
     "karar": "uygun",
     "isaretliIfadeler": [],
     "not": "Ürün, diyet programı ya da sonuç vaadi yok. Hukuk onayı 9 Ara'da verildi."
    },
    "hekimDuzeltmesi": {
     "once": "Çocuğunuzun kilosu, sizin aile olarak verdiğiniz kararların bir sonucudur.",
     "sonra": "Çocuğun kilosu tek bir kararın değil; uykunun, okulun, ekranın ve ev düzeninin birlikte oluşturduğu bir tablonun sonucu.",
     "ogrenilen": "Obezite yazılarında ebeveyni sorumlu tutan cümle kurulmaz; neden çok etkenli anlatılır."
    }
   },
   {
    "id": "D4",
    "baslik": "Sensör verisi aileyi rahatlatıyor mu?",
    "kanal": "LinkedIn",
    "hedefAlan": "Tip 1 diyabette teknoloji kullanımı",
    "tur": "deneyim",
    "metin": "Diyabet polikliniğinde son yıllarda değişen en büyük şey, ailelerin elindeki veri miktarı. Eskiden günde dört parmak ucu ölçümünü konuşurduk; şimdi her beş dakikada bir değer, bildirimler, alarmlar, grafikler var.\n\nGördüğüm kadarıyla bu veri aileleri her zaman rahatlatmıyor. Gece çalan her alarm, ertesi gün okulda yorgun bir çocuk ve uykusuz bir ebeveyn demek. Bazı aileler sensörü bu yüzden bırakmayı düşünüyor.\n\nMeslektaşlarıma bir önerim var. Kontrol muayenesinde bütün grafiği baştan sona okumak yerine aileyle önce birkaç soruyu konuşalım: Alarm eşikleri ailenin yaşamına uygun mu? Hangi alarm gerçekten müdahale gerektiriyor?\n\nUluslararası uzlaşı raporları hedef aralıkta geçen süreyi temel ölçüt olarak öneriyor. Ama bu sayıyı ailenin günlük hayatından ayırarak konuşursak teknoloji bir yüke dönüşüyor.\n\nTeknoloji bir araç; yükü aileden almaz, paylaşır. Paylaşmanın yolunu aileyle birlikte bulmak da bizim işimiz.",
    "kaynaklar": [
     "Uluslararası Çocuk Diyabeti Uzlaşı Grubu, Sürekli Glukoz İzlemede Hedef Aralıkta Süre Raporu, 2023",
     "Demirel E, Aydın S. Tip 1 diyabetli çocukların ebeveynlerinde alarm yorgunluğu. Çocuk Diyabeti ve Teknoloji Dergisi, 2025"
    ],
    "durum": "hukukta",
    "etikSonuc": {
     "karar": "uygun",
     "isaretliIfadeler": [],
     "not": "Meslektaşa yönelik deneyim yazısı; tanımlanabilir hasta ayrıntısı yok. Hukukçu incelemesi sürüyor."
    },
    "hekimDuzeltmesi": null
   },
   {
    "id": "D5",
    "baslik": "Erken ergenlikte her tanı tedavi demek değil",
    "kanal": "LinkedIn",
    "hedefAlan": "Erken ergenlik",
    "tur": "bilgilendirme",
    "metin": "Erken ergenlik tanısı alan bir çocukta tedavi gerekip gerekmediğine karar vermek, tanıyı koymak kadar dikkat isteyen bir iş.\n\nHer erken ergenlik tedavi gerektirmez. Ergenliğin ne hızda ilerlediğine ve kemik yaşına birlikte bakılır; bazı çocuklarda birkaç ay izlemek en doğru karardır.\n\nTedavi gerektiğinde kullanılan ilaçlar ergenliği geçici olarak durdurur. Tedavi bırakıldığında ergenlik kaldığı yerden devam eder; bu, ailelerin en çok merak ettiği konulardan biri. Tedavi süresince büyüme hızı ve ergenlik bulguları düzenli aralıklarla izlenir.\n\nDoğru zamanda başlanan tedaviyle çocuğunuz kesinlikle hedef boyuna ulaşır.\n\nGördüğüm kadarıyla aileleri en çok yoran şey belirsizlik. Bu yüzden ilk görüşmede izlem planını yazılı olarak vermeye, bir sonraki kontrolde neye bakacağımızı baştan söylemeye özen gösteriyoruz.\n\nKliniğimizde bu alanda en deneyimli ekiple çalışıyoruz; sorularınız için polikliniğimizden randevu alabilirsiniz.",
    "kaynaklar": [
     "Ulusal Çocuk Endokrinolojisi Platformu, Santral Puberte Prekoks Tanı ve İzlem Rehberi, 2024"
    ],
    "durum": "etik-ajanda",
    "etikSonuc": {
     "karar": "duzeltilmeli",
     "isaretliIfadeler": [
      "çocuğunuz kesinlikle hedef boyuna ulaşır",
      "en deneyimli ekiple çalışıyoruz",
      "polikliniğimizden randevu alabilirsiniz"
     ],
     "not": "Sonuç garantisi ve üstünlük iddiası reklam niteliği taşıyabilir; randevu çağrısı talep yaratır (Tanıtım ve Bilgilendirme Yönetmeliği, TTB etik kuralları; madde numarası teyit edilecek). İşaretli ifadeler çıkarılıp yeniden denetlenecek; hekime gönderilmedi."
    },
    "hekimDuzeltmesi": null
   },
   {
    "id": "D6",
    "baslik": "Diyabetli çocuk okula başlarken öğretmene ne söylemeli?",
    "kanal": "LinkedIn",
    "hedefAlan": "Tip 1 diyabette teknoloji kullanımı",
    "tur": "bilgilendirme",
    "metin": "Okullar açılırken diyabetli çocuğu olan ailelerden en sık duyduğum soru şu: Öğretmene ne kadarını anlatmalıyım?\n\nGördüğüm kadarıyla her şeyi anlatmaya çalışan aileler de, hiçbir şey söylemeyen aileler de zorlanıyor. Öğretmenin bilmesi gereken şey aslında kısa: düşük şekerin nasıl göründüğü ve o anda ne yapılacağı.\n\nBunu bir sayfalık not olarak hazırlamak işe yarıyor. Çocuğunuzun şekeri düştüğünde nasıl davrandığını, çantasında hangi atıştırmalığın durduğunu ve size nasıl ulaşılacağını yazın. Sensör kullanıyorsa, alarm çaldığında öğretmenin ne yapması gerektiğini de ekleyin.\n\nOkulda hemşire varsa ilk hafta onunla kısa bir görüşme yapmak birçok sorunu baştan çözüyor.\n\nÇocuğun sınıfta farklı görünmemesi de önemli. Şeker ölçümü ya da ara öğün, ders arasında sessizce yapılan sıradan bir iş gibi görülmeli.\n\nNotu hazırlarken takıldığınız bir yer olursa bir sonraki kontrolde diyabet ekibinizle birlikte gözden geçirebilirsiniz.",
    "kaynaklar": [
     "Çocuk Diyabeti Eğitim Hemşireleri Derneği, Okulda Tip 1 Diyabet: Öğretmen Bilgi Notu, 2023"
    ],
    "durum": "yayinlandi",
    "etikSonuc": {
     "karar": "uygun",
     "isaretliIfadeler": [],
     "not": "Genel bilgilendirme; marka ya da ürün adı geçmiyor."
    },
    "hekimDuzeltmesi": null
   }
  ],
  "ogrenilenKurallar": [
   {
    "kural": "Yayın özetinde bulgu genellenmez; çalışmanın sınırı yazıda açıkça kalır.",
    "kaynak": "D2 düzeltmesi",
    "tarih": "3 Ara"
   },
   {
    "kural": "Obezite yazılarında ebeveyni sorumlu tutan cümle kurulmaz; neden çok etkenli anlatılır.",
    "kaynak": "D3 düzeltmesi",
    "tarih": "10 Ara"
   },
   {
    "kural": "‘Anne’ yerine ‘ebeveyn’ ya da ‘aile’ yazılır.",
    "kaynak": "Tanıma sohbeti T06 ve D1 ilk taslağındaki ‘anneler’ düzeltmesi",
    "tarih": "28 Kas"
   },
   {
    "kural": "‘Bence’ kullanılmaz; kişisel gözlem ‘gördüğüm kadarıyla’ ile verilir.",
    "kaynak": "D1 ilk taslağındaki düzeltme",
    "tarih": "29 Kas"
   },
   {
    "kural": "Yazı, aileyi doktora yönlendiren tek ve sakin bir cümleyle biter; kurum ya da randevu adı geçmez.",
    "kaynak": "D6 ilk taslağındaki düzeltme",
    "tarih": "5 Ara"
   },
   {
    "kural": "Meslektaşa yazarken öneri ‘bir önerim var’ diye açılır, emir kipiyle değil birinci çoğulla sürer.",
    "kaynak": "D4 ilk taslağındaki düzeltme",
    "tarih": "8 Ara"
   }
  ],
  "brifOrnegi": {
   "baslik": "Haftalık brif",
   "maddeler": [
    {
     "tur": "ulusal",
     "baslik": "Okul sağlığı yönergesinde diyabetli öğrenciler için yeni bölüm taslağı görüşe açıldı",
     "ozet": "Taslak, okulda sensör alarmına kimin yanıt vereceğini ve ara öğün iznini tanımlıyor. Görüş süresi ay sonunda doluyor.",
     "neden": "Okul çalışmanızın bulgusu doğrudan bu konuya değiyor; yayın özeti yazısının zamanı uygun."
    },
    {
     "tur": "uluslararasi",
     "baslik": "Avrupa pediatri dergisinde: Pandemi sonrası erken ergenlik başvurularında artış sürüyor mu?",
     "ozet": "Beş ülkeden derlenen verilerde başvurular artmış, kesinleşen tanı oranı ise değişmemiş görünüyor.",
     "neden": "‘Her başvuru erken ergenlik değil’ mesajınızı destekleyen güncel bir dayanak."
    },
    {
     "tur": "yayin",
     "baslik": "Hibrit kapalı döngü sistemlerinde okul öncesi yaş grubu: 12 aylık izlem",
     "ozet": "2-6 yaş grubunda hedef aralıkta süre artmış, ebeveyn gece uyanma sayısı azalmış.",
     "neden": "Alarm yorgunluğu yazınıza meslektaş tarafında güçlü bir kaynak olabilir."
    },
    {
     "tur": "ulusal",
     "baslik": "Ulusal çocukluk çağı obezitesi taramasının ikinci dalga sonuçları açıklandı",
     "ozet": "İlkokul çağında fazla kilolu ve obezitesi olan çocuk oranı önceki dalgaya göre hafif artmış; uyku süresi ilk kez sorulmuş.",
     "neden": "Uyku yazınız hekim onayındayken güncel ulusal veriye bağlanabilir."
    },
    {
     "tur": "yayin",
     "baslik": "Ebeveyn forumlarında erken ergenlik bilgisinin doğruluğu: içerik analizi",
     "ozet": "İncelenen paylaşımların yarıdan fazlasında yanlış ya da eksik bilgi bulunmuş; en sık yanlış, gıdalardaki hormon kaygısı.",
     "neden": "Ebeveynlerin hangi yanlışla geldiğini gösteriyor; bir sonraki bilgilendirme yazısının konusu olabilir."
    }
   ]
  }
 }
};
