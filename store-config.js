/* ============================================================
   STORE CONFIG — edit THIS file only. No programming needed.
   - Change store name, WhatsApp number, contacts below.
   - Add/remove products in the "products" list. Copy a block,
     change id (must be unique), names, price (in IDR), category,
     badge ("new" | "best" | "promo" | null), variants, hue (0-360,
     controls the generated placeholder artwork colour).
   - Names/descriptions are per-language: id / en / ko.
   - Prices are plain numbers, e.g. 149000 means Rp149.000.
   Sample data below is fictional demo data — replace it all.
   ============================================================ */
window.STORE_CONFIG = {
  store: {
    name: "Toko Nusantara",
    tagline: {
      id: "Produk pilihan pengrajin lokal, dikirim ke seluruh Indonesia.",
      en: "Handpicked local artisan goods, shipped across Indonesia.",
      ko: "현지 장인의 엄선 상품, 인도네시아 전역 배송."
    },
    // REPLACE with the seller's real WhatsApp number (country code, digits only).
    whatsapp: "6281234567890",
    email: "hello@example.com",
    instagram: "https://instagram.com/",
    address: "Jl. Contoh No. 1, Jakarta (sample address — replace)"
  },
  currency: "IDR",
  categories: [
    { id: "fashion",  name: { id: "Fashion",   en: "Fashion",   ko: "패션" } },
    { id: "home",     name: { id: "Rumah",     en: "Home",      ko: "홈" } },
    { id: "beauty",   name: { id: "Kecantikan",en: "Beauty",    ko: "뷰티" } },
    { id: "food",     name: { id: "Kuliner",   en: "Food",      ko: "식품" } }
  ],
  products: [
    { id:"batik-shirt", category:"fashion", price:249000, compareAt:329000, badge:"promo", hue:24,
      name:{id:"Kemeja Batik Mega Mendung",en:"Mega Mendung Batik Shirt",ko:"메가 멘둥 바틱 셔츠"},
      desc:{id:"Katun premium motif mega mendung, jahitan rapi, adem dipakai seharian.",en:"Premium cotton mega mendung motif, neat stitching, cool all day.",ko:"프리미엄 코튼 메가 멘둥 패턴, 깔끔한 봉제, 하루 종일 시원합니다."},
      variants:{size:["S","M","L","XL"],color:["Biru","Cokelat","Hitam"]} },
    { id:"tenun-scarf", category:"fashion", price:159000, badge:"best", hue:350,
      name:{id:"Syal Tenun Ikat",en:"Ikat Woven Scarf",ko:"이캇 직조 스카프"},
      desc:{id:"Ditenun tangan oleh pengrajin, setiap helai unik.",en:"Hand-woven by artisans; every piece is unique.",ko:"장인이 손으로 짠, 하나하나가 특별한 제품."},
      variants:{color:["Merah","Indigo","Krem"]} },
    { id:"rattan-bag", category:"fashion", price:189000, badge:"new", hue:38,
      name:{id:"Tas Rotan Anyaman",en:"Woven Rattan Bag",ko:"라탄 직조 가방"},
      desc:{id:"Rotan alami, ringan, muat dompet dan ponsel.",en:"Natural rattan, light, fits wallet and phone.",ko:"천연 라탄, 가볍고 지갑과 휴대폰 수납 가능."},
      variants:{color:["Natural","Cokelat Tua"]} },
    { id:"ceramic-set", category:"home", price:299000, badge:"best", hue:200,
      name:{id:"Set Keramik 4 Cangkir",en:"Ceramic Cup Set of 4",ko:"세라믹 컵 4개 세트"},
      desc:{id:"Keramik stoneware glasir matte, aman microwave.",en:"Matte-glazed stoneware, microwave safe.",ko:"무광 유약 스톤웨어, 전자레인지 사용 가능."},
      variants:{color:["Putih","Sage","Terracotta"]} },
    { id:"scented-candle", category:"home", price:89000, compareAt:119000, badge:"promo", hue:45,
      name:{id:"Lilin Aroma Kopi & Kayu Manis",en:"Coffee & Cinnamon Candle",ko:"커피 시나몬 캔들"},
      desc:{id:"Soy wax, sumbu kayu, bakar ±35 jam.",en:"Soy wax, wooden wick, ~35 h burn time.",ko:"소이 왁스, 우드 심지, 약 35시간 연소."},
      variants:{size:["100g","200g"]} },
    { id:"bamboo-lamp", category:"home", price:349000, badge:"new", hue:90,
      name:{id:"Lampu Meja Bambu",en:"Bamboo Table Lamp",ko:"대나무 테이블 램프"},
      desc:{id:"Anyaman bambu, cahaya hangat, kabel USB-C.",en:"Woven bamboo, warm light, USB-C powered.",ko:"대나무 직조, 따뜻한 빛, USB-C 전원."},
      variants:{color:["Natural","Hitam"]} },
    { id:"coconut-soap", category:"beauty", price:45000, badge:"best", hue:140,
      name:{id:"Sabun Minyak Kelapa",en:"Coconut Oil Soap",ko:"코코넛 오일 비누"},
      desc:{id:"Cold-process, tanpa parfum sintetis, 100 g.",en:"Cold-process, no synthetic fragrance, 100 g.",ko:"콜드 프로세스, 합성 향료 없음, 100g."},
      variants:{size:["1 pcs","3 pcs"]} },
    { id:"herbal-oil", category:"beauty", price:79000, badge:null, hue:160,
      name:{id:"Minyak Herbal Serai",en:"Lemongrass Herbal Oil",ko:"레몬그라스 허벌 오일"},
      desc:{id:"Minyak pijat serai dan jahe, botol 60 ml.",en:"Lemongrass & ginger massage oil, 60 ml.",ko:"레몬그라스와 생강 마사지 오일, 60ml."},
      variants:{size:["60ml","120ml"]} },
    { id:"coffee-beans", category:"food", price:135000, badge:"best", hue:28,
      name:{id:"Kopi Arabika Gayo 200g",en:"Gayo Arabica Coffee 200g",ko:"가요 아라비카 커피 200g"},
      desc:{id:"Sangrai medium, catatan cokelat dan jeruk.",en:"Medium roast, chocolate & citrus notes.",ko:"미디엄 로스트, 초콜릿과 시트러스 노트."},
      variants:{size:["200g","500g"],color:["Whole Bean","Ground"]} },
    { id:"honey", category:"food", price:115000, compareAt:145000, badge:"promo", hue:50,
      name:{id:"Madu Hutan Murni 350ml",en:"Pure Forest Honey 350ml",ko:"순수 산림 꿀 350ml"},
      desc:{id:"Madu hutan tanpa tambahan gula, uji lab tersedia.",en:"Forest honey, no added sugar, lab-tested.",ko:"설탕 무첨가 산림 꿀, 검사 완료."},
      variants:{size:["350ml","700ml"]} },
    { id:"chili-sauce", category:"food", price:38000, badge:"new", hue:8,
      name:{id:"Sambal Bawang Botol",en:"Shallot Chili Sauce",ko:"샬롯 칠리 소스"},
      desc:{id:"Cabai rawit dan bawang goreng, level pedas sedang.",en:"Bird's-eye chili & fried shallot, medium heat.",ko:"타이 칠리와 튀긴 샬롯, 중간 매운맛."},
      variants:{size:["150g","300g"]} },
    { id:"palm-sugar", category:"food", price:52000, badge:null, hue:33,
      name:{id:"Gula Aren Organik 500g",en:"Organic Palm Sugar 500g",ko:"유기농 팜슈가 500g"},
      desc:{id:"Gula aren semut, larut cepat untuk kopi dan teh.",en:"Granulated palm sugar, dissolves fast in coffee & tea.",ko:"과립 팜슈가, 커피와 차에 빠르게 녹습니다."},
      variants:{size:["500g","1kg"]} }
  ]
};
