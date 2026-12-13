/**
 * Model: Data Katalog Paket & Harga + State Filter Kategori
 * Field opsional pada tiap objek paket:
 * - badge?: string      (render <Badge> hanya bila terisi, mis. "Best Seller", "Paling Laris")
 * - termsNote?: string  (tampil di bawah harga/deskripsi hanya bila terisi)
 */
(function (global) {
  const AppMVC = (global.AppMVC = global.AppMVC || {});
  AppMVC.Model = AppMVC.Model || {};

  const packageCategories = [
    {
      id: 'semua',
      label: 'Semua',
      description:
        'Seluruh pilihan layanan kami — mulai dari Aqiqah sesuai syariah, Nasi Box rumahan, hingga Prasmanan buffet lengkap.',
    },
    {
      id: 'aqiqah',
      label: 'Aqiqah',
      description:
        '1 atau 2 ekor domba/kambing cukup umur sesuai syariah, lengkap dokumentasi foto & video penyembelihan serta sertifikat.',
    },
    {
      id: 'nasi-box',
      label: 'Nasi Box',
      description:
        'Hidangan rumahan untuk pengajian, rapat kantor, tasyakuran, dan santunan dengan kemasan rapi anti tumpah.',
    },
    {
      id: 'prasmanan',
      label: 'Prasmanan',
      description:
        'Sajian meja buffet lengkap peralatan saji, pemanas, piring keramik, dan petugas pramusaji selama acara berlangsung.',
    },
  ];

  const initialPackages = [
    // AQIQAH
    {
      id: 'aqiqah-sederhana',
      category: 'aqiqah',
      name: 'Aqiqah Hemat 1 Ekor',
      portions: '50 box siap santap',
      priceRange: 'Rp 2.450.000',
      summary: 'Cocok untuk tasyakuran keluarga inti dan pembagian ke tetangga sekitar.',
      details: [
        '1 ekor domba betina sehat & cukup umur',
        '2 olahan: Sate 150 tusuk + Gulai 50 porsi',
        'Nasi putih, acar segar, kerupuk, buah pisang',
        'Dokumentasi video penyembelihan & sertifikat',
      ],
      packaging: 'Box kraft 20×20 cm + kartu doa anak + sendok tisu',
      termsNote: 'Minimal pemesanan H\u20113. Gratis ongkir radius 15 km dari dapur.',
    },
    {
      id: 'aqiqah-kebuli-utama',
      category: 'aqiqah',
      name: 'Aqiqah Kebuli 1 Ekor',
      portions: '65 box siap santap',
      priceRange: 'Rp 3.150.000',
      summary:
        'Pilihan favorit keluarga dengan nasi kebuli rempah basmati dan daging empuk tanpa bau prengus.',
      details: [
        '1 ekor domba jantan bobot pilihan',
        'Nasi Kebuli basmati + Kambing Goreng Rempah',
        'Gulai / Tongseng 65 porsi, sambal goreng kentang, acar nanas',
        'Dokumentasi foto, video penyembelihan & sertifikat berbingkai',
      ],
      packaging: 'Box rigid cream 22×22 cm + mika sekat + kartu doa anak',
      badge: 'Best Seller',
      termsNote: 'Minimal pemesanan H\u20113. Tersedia opsi salurkan langsung ke panti asuhan.',
    },
    {
      id: 'aqiqah-putra-lengkap',
      category: 'aqiqah',
      name: 'Aqiqah Putra 2 Ekor',
      portions: '120 box siap santap',
      priceRange: 'Rp 5.850.000',
      summary: 'Paket lengkap 2 ekor domba sesuai sunnah untuk aqiqah anak laki-laki.',
      details: [
        '2 ekor domba sehat memenuhi syarat syariah',
        'Pilihan 2 menu utama: Sate, Gulai, Rendang, atau Tongseng',
        'Nasi putih / kebuli, telur balado, acar, kerupuk udang, air mineral',
        'Dokumentasi lengkap tiap ekor + 2 sertifikat aqiqah',
      ],
      packaging: 'Box rigid cream 22×22 cm + goodie bag spunbond',
      badge: 'Paling Laris',
      termsNote: 'Minimal H\u20114. Gratis ongkir area Jabodetabek (S&K berlaku).',
    },

    // NASI BOX
    {
      id: 'box-rumahan',
      category: 'nasi-box',
      name: 'Nasi Box Rumahan',
      portions: 'Mulai 30 box',
      priceRange: 'Rp 32.000 – Rp 36.000 / box',
      summary: 'Menu harian yang akrab di lidah untuk pengajian rutin, rapat, dan kegiatan komunitas.',
      details: [
        'Nasi putih pulen',
        'Ayam bakar madu atau ayam goreng lengkuas',
        'Tumis buncis bakso / capcay, sambal terasi, lalapan',
        'Kerupuk dan buah potong / pisang',
      ],
      packaging: 'Box kraft food-grade 20×20 cm + sendok & tisu',
      termsNote: 'Minimal order 30 box. Pemesanan paling lambat H\u20112.',
    },
    {
      id: 'box-nusantara',
      category: 'nasi-box',
      name: 'Nasi Box Nusantara',
      portions: 'Mulai 30 box',
      priceRange: 'Rp 42.000 – Rp 48.000 / box',
      summary:
        'Lauk lebih lengkap dengan cita rasa khas Nusantara untuk tamu undangan dan acara kantor.',
      details: [
        'Nasi putih atau nasi liwet daun jeruk',
        'Empal gentong kering / Rendang sapi / Ayam kampung bakar',
        'Telur balado, perkedel kentang, urap atau tumis daun pepaya',
        'Sambal bajak, kerupuk udang, puding cup & air mineral',
      ],
      packaging: 'Box rigid cream 22×22 cm bersekat rapat',
      badge: 'Best Seller',
      termsNote: 'Minimal order 30 box. Revisi menu maksimal H\u20112.',
    },
    {
      id: 'box-kebuli-sultan',
      category: 'nasi-box',
      name: 'Nasi Kebuli & Mandhi Box',
      portions: 'Mulai 25 box',
      priceRange: 'Rp 49.000 – Rp 58.000 / box',
      summary: 'Sajian khas Timur Tengah berempah lembut untuk syukuran rumah baru dan acara keluarga.',
      details: [
        'Nasi kebuli / mandhi beras basmati',
        'Pilihan lauk: Ayam panggang rempah atau daging sapi/kambing',
        'Sambosa isi daging, acar nanas, sambal tomat segar',
        'Emping melinjo dan kurma 3 butir',
      ],
      packaging: 'Box rigid cream 22×22 cm + sendok garpu tebal',
    },

    // PRASMANAN
    {
      id: 'prasmanan-silaturahmi',
      category: 'prasmanan',
      name: 'Prasmanan Silaturahmi',
      portions: 'Minimal 100 porsi',
      priceRange: 'Rp 68.000 / porsi',
      summary: 'Sajian meja buffet rapi untuk pengajian keluarga, lamaran, dan halal bihalal di rumah.',
      details: [
        'Nasi putih + Nasi goreng rempah',
        'Sup kimlo atau soto ayam bening',
        'Ayam rica / rolade saus jamur + Kakap asam manis',
        'Capcay, kerupuk, sambal, buah potong, es teh & air mineral',
      ],
      packaging: 'Meja buffet linen krem, pemanas chafing dish, piring keramik & 2 pramusaji',
      termsNote: 'Minimal 100 porsi. Booking tanggal minimal H\u20117.',
    },
    {
      id: 'prasmanan-walimah',
      category: 'prasmanan',
      name: 'Prasmanan Walimah & Kantor',
      portions: 'Minimal 150 porsi',
      priceRange: 'Rp 85.000 / porsi',
      summary:
        'Kombinasi lauk daging sapi, unggas, dan pondokan ringan untuk acara resmi berkapasitas sedang.',
      details: [
        'Nasi putih + Nasi kebuli / nasi liwet',
        'Sop iga bening atau soto Betawi',
        'Rendang daging sapi / Dendeng balado + Ayam bakar kecap',
        'Asinan sayur, kerupuk udang, aneka kue tampah, es buah & infused water',
      ],
      packaging: 'Full set meja buffet, dekorasi daun segar, alat makan keramik & 3 pramusaji',
      badge: 'Paling Laris',
      termsNote: 'Minimal 150 porsi. Gratis tester untuk 2 orang setelah konfirmasi tanggal.',
    },
    {
      id: 'prasmanan-gubukan',
      category: 'prasmanan',
      name: 'Prasmanan + 2 Gubukan',
      portions: 'Minimal 200 porsi',
      priceRange: 'Rp 105.000 / porsi',
      summary:
        'Paket lengkap acara besar dengan tambahan dua stan pondokan hangat yang dimasak di tempat.',
      details: [
        'Seluruh menu Prasmanan Walimah & Kantor',
        '2 pilihan gubukan (100 porsi/stan): Kambing Guling, Bakso Malang, Zuppa Soup, atau Siomay',
        'Puding potong, buah segar musiman, teh tarik hangat & air mineral',
      ],
      packaging: 'Meja buffet utama + 2 meja gubukan + peralatan lengkap & 4 pramusaji',
      termsNote: 'Minimal 200 porsi. DP 30% untuk mengunci jadwal acara.',
    },
  ];

  class PackageModel {
    constructor() {
      this.activeCategory = 'semua';
      this.categories = packageCategories;
      this.packages = initialPackages;
    }

    setActiveCategory(categoryId) {
      if (this.categories.some((c) => c.id === categoryId)) {
        this.activeCategory = categoryId;
      }
    }

    getActiveCategoryMeta() {
      return this.categories.find((c) => c.id === this.activeCategory) || this.categories[0];
    }

    getCategoryLabel(categoryId) {
      return this.categories.find((c) => c.id === categoryId)?.label ?? categoryId;
    }

    getFilteredPackages() {
      if (this.activeCategory === 'semua') {
        return this.packages;
      }
      return this.packages.filter((pkg) => pkg.category === this.activeCategory);
    }

    createPackageWaUrl(pkg) {
      const { siteConfig, buildWhatsAppUrl } = AppMVC.Model;
      const categoryLabel =
        this.categories.find((c) => c.id === pkg.category)?.label ?? pkg.category;
      const message = [
        `Assalamualaikum ${siteConfig.brandName}, saya tertarik dengan paket berikut:`,
        `- Kategori: ${categoryLabel}`,
        `- Paket: ${pkg.name} (${pkg.portions})`,
        `- Kisaran harga: ${pkg.priceRange}`,
        ``,
        `Boleh dibantu informasi ketersediaan jadwal dan rincian menunya?`,
      ].join('\n');
      return buildWhatsAppUrl(message);
    }
  }

  AppMVC.Model.PackageModel = PackageModel;
})(window);
