/**
 * Model: Konfigurasi utama usaha (mudah diubah untuk tiap klien)
 */
(function (global) {
  const AppMVC = (global.AppMVC = global.AppMVC || {});
  AppMVC.Model = AppMVC.Model || {};

  const siteConfig = {
    brandName: 'Dapur Sakinah',
    brandTagline: 'Aqiqah Syariah & Katering',
    serviceArea: 'Jakarta, Depok, Bekasi & Tangerang Selatan',
    whatsappNumber: '6281234567890',
    whatsappDisplay: '0812-3456-7890',
    defaultWaMessage:
      'Assalamualaikum Dapur Sakinah, saya ingin konsultasi mengenai paket aqiqah / katering untuk acara kami.',
    kitchenAddress:
      'Jl. Kemang Timur Dalam No. 18, Bangka, Mampang Prapatan, Jakarta Selatan 12730',
    mapsQueryUrl: 'https://maps.google.com/?q=Kemang+Timur+Jakarta+Selatan',
    mapsEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=106.8145%2C-6.2715%2C106.8325%2C-6.2565&layer=mapnik&marker=-6.2640%2C106.8235',
    operatingHours: [
      { days: 'Senin – Sabtu', hours: '07.00 – 20.00 WIB' },
      { days: 'Minggu & Libur', hours: '07.00 – 17.00 WIB' },
      { days: 'Antar Subuh / Pagi', hours: 'Sesuai jadwal acara' },
    ],
    socials: {
      instagram: 'https://instagram.com/dapursakinah.id',
      instagramHandle: '@dapursakinah.id',
      tiktok: 'https://tiktok.com/@dapursakinah.id',
      tiktokHandle: '@dapursakinah.id',
    },
    navLinks: [
      { label: 'Paket', href: '#paket' },
      { label: 'Galeri', href: '#galeri' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Kontak', href: '#kontak' },
    ],
  };

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  AppMVC.Model.siteConfig = siteConfig;
  AppMVC.Model.buildWhatsAppUrl = buildWhatsAppUrl;
})(window);
