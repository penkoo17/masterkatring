/**
 * Model: Konten halaman (Galeri iOS Stack, Testimoni, FAQ)
 */
(function (global) {
  const AppMVC = (global.AppMVC = global.AppMVC || {});
  AppMVC.Model = AppMVC.Model || {};

  const contentData = {
    galleryItems: [
      {
        id: 'sajian-aqiqah',
        src: './assets/images/hero-dish.jpg',
        alt: 'Hidangan aqiqah nasi kebuli basmati, gulai kambing, sate bakar, dan acar segar',
        title: 'Sajian Aqiqah Kebuli',
        caption: 'Nasi basmati rempah, gulai daging empuk tanpa bau prengus, dan sate bakar.',
        tag: 'Aqiqah',
      },
      {
        id: 'kemasan-box',
        src: './assets/images/gallery-box.jpg',
        alt: 'Tumpukan kemasan nasi box kraft dan krem yang rapi dengan satu box terbuka berisi nasi, ayam bakar, telur balado, tumis buncis, sambal, dan pisang',
        title: 'Kemasan Box Bersekat',
        caption: 'Box kaku food-grade dengan sekat rapat agar lauk tidak bercampur saat dikirim.',
        tag: 'Nasi Box',
      },
      {
        id: 'meja-prasmanan',
        src: './assets/images/gallery-prasmanan.jpg',
        alt: 'Meja prasmanan katering berlapis taplak linen krem dengan chafing dish rapi, piring keramik bertumpuk, serbet lipat, dan aksen daun hijau segar',
        title: 'Meja Prasmanan Buffet',
        caption: 'Penataan linen krem hangat lengkap chafing dish, piring keramik, dan pramusaji.',
        tag: 'Prasmanan',
      },
      {
        id: 'rempah-dapur',
        src: './assets/images/parallax-backdrop.jpg',
        alt: 'Rempah segar nusantara, daun pisang, dan bahan baku pilihan dapur Dapur Sakinah',
        title: 'Rempah & Dapur Higienis',
        caption: 'Diolah pagi hari dari bahan segar bersertifikat halal MUI tanpa pengawet.',
        tag: 'Standar Dapur',
      },
    ],

    testimonials: [
      {
        id: 't1',
        name: 'Nadia & Fajar Pratama',
        locationAndEvent: 'Cilandak · Aqiqah Anak Pertama',
        portions: '65 box Kebuli',
        quote:
          'Video penyembelihan dikirim pagi hari menyebut nama anak kami dengan jelas. Daging empuk, tidak prengus, dan tiba 30 menit sebelum acara.',
      },
      {
        id: 't2',
        name: 'Hendra Wijaya',
        locationAndEvent: 'Depok · Rapat Tahunan Kantor',
        portions: '80 box Nusantara',
        quote:
          'Kemasan kaku dan rapi jadi enak dibagikan ke tamu manajemen. Bumbu ayam kampung dan rendangnya pas, admin juga sigap saat revisi H-2.',
      },
      {
        id: 't3',
        name: 'Ibu Ratna Kusuma',
        locationAndEvent: 'Bintaro · Lamaran Keluarga',
        portions: '150 porsi Prasmanan',
        quote:
          'Penataan meja linen krem terlihat tenang dan rapi. Pramusaji sigap membersihkan piring dan sop iganya habis duluan dipuji keluarga besan.',
      },
    ],

    faqItems: [
      {
        id: 'min-order',
        question: 'Berapa minimal pemesanan untuk masing-masing layanan?',
        answer:
          'Untuk Aqiqah minimal 1 ekor (mulai 50 box). Untuk Nasi Box minimal 25–30 box tergantung paket yang dipilih. Untuk Prasmanan minimal 100 porsi agar peralatan saji dan pramusaji dapat kami sediakan secara penuh.',
      },
      {
        id: 'batas-pesan',
        question: 'Paling lambat H-berapa saya harus memesan?',
        answer:
          'Nasi Box minimal H-2, Aqiqah minimal H-3 (atau H-4 untuk 2 ekor), dan Prasmanan minimal H-7. Untuk kebutuhan mendadak di bawah batas tersebut, silakan hubungi admin WA untuk cek ketersediaan jadwal dapur.',
      },
      {
        id: 'tester',
        question: 'Apakah tersedia tester menu dan bagaimana syarat atau biayanya?',
        answer:
          'Tester tersedia untuk pesanan Aqiqah dan Prasmanan. Untuk Prasmanan minimal 150 porsi, tester gratis untuk 2 orang setelah penguncian tanggal. Untuk tester sebelum booking, dikenakan biaya pengganti bahan Rp 75.000 (1 porsi sampel) yang akan dipotong penuh dari tagihan saat jadi memesan.',
      },
      {
        id: 'revisi-menu',
        question: 'Bagaimana kebijakan revisi menu atau perubahan jumlah porsi?',
        answer:
          'Perubahan jenis lauk atau penambahan/pengurangan jumlah porsi dapat dilakukan maksimal H-2 pukul 15.00 WIB untuk Nasi Box & Aqiqah, serta H-4 untuk Prasmanan, tanpa biaya tambahan di luar selisih harga porsi.',
      },
      {
        id: 'dp-pelunasan',
        question: 'Berapa besar DP dan kapan pelunasan dilakukan?',
        answer:
          'DP sebesar 30% dibayarkan saat mengunci tanggal acara melalui transfer bank atas nama usaha. Pelunasan 70% dilakukan paling lambat H-1 sebelum proses penyembelihan/memasak dimulai, atau saat pesanan tiba di lokasi khusus layanan COD yang disepakati.',
      },
    ],
  };

  class FaqModel {
    constructor() {
      this.items = contentData.faqItems;
      this.openId = this.items[0]?.id ?? null;
    }

    toggle(id) {
      this.openId = this.openId === id ? null : id;
    }
  }

  AppMVC.Model.contentData = contentData;
  AppMVC.Model.FaqModel = FaqModel;
})(window);
