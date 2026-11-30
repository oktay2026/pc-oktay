import type {
  ContactChannelInfo,
  EngineeringCapability,
  NovenixSolution,
} from '../types/novenix';

export const NOVENIX_CONTACT_INFO: ContactChannelInfo = {
  companyName: {
    en: 'Novenix Technology Group',
    tr: 'Novenix Teknoloji Grubu',
  },
  address: 'Ferhatpaşa Mah. 16. Sokak No: 82, Daire: 2, Ataşehir / İstanbul, Türkiye',
  phoneDisplay: '+90 (533) 949 23 90',
  phoneUri: 'tel:+905339492390',
  whatsappNumber: '905339492390',
  email: 'info@novenix.tech',
  websiteUrl: 'http://novenix.tech/',
  latitude: 40.9854,
  longitude: 29.1742,
};

export const NOVENIX_CAPABILITIES: EngineeringCapability[] = [
  {
    id: 'cap_electronics',
    title: { en: 'Electronic R&D', tr: 'Elektronik Ar-Ge' },
    description: {
      en: 'Schematic capture, multi-layer high-speed PCB layout, EMC/EMI compliance, and embedded firmware.',
      tr: 'Şematik tasarım, çok katmanlı yüksek hızlı PCB dizaynı, EMC/EMI uyumluluk ve gömülü yazılım.',
    },
    deliverables: [
      { en: 'Multi-layer Impedance PCB', tr: 'Çok Katmanlı Empedanslı PCB' },
      { en: 'ARM / STM32 / ESP32 RTOS', tr: 'ARM / STM32 / ESP32 RTOS' },
      { en: 'CAN / RS-485 / LoRa / BLE', tr: 'CAN / RS-485 / LoRa / BLE' },
    ],
    icon: 'CIRCUIT',
  },
  {
    id: 'cap_mechanical',
    title: { en: '3D CAD & Thermal', tr: '3D CAD & Termal' },
    description: {
      en: 'Industrial enclosure design, sheet-metal & CNC prototyping, structural FEA and thermal CFD simulations.',
      tr: 'Endüstriyel kasa tasarımı, sac/CNC prototipleme, yapısal FEA ve termal CFD simülasyonları.',
    },
    deliverables: [
      { en: 'IP65/IP67 Rugged Enclosures', tr: 'IP65/IP67 Dayanıklı Kasalar' },
      { en: 'FEA Structural Analysis', tr: 'FEA Yapısal Analiz' },
      { en: 'CFD Thermal Management', tr: 'CFD Termal Yönetim' },
    ],
    icon: 'LAYERS',
  },
  {
    id: 'cap_manufacturing',
    title: { en: 'SMD / THT Production', tr: 'SMD / THT Üretim' },
    description: {
      en: 'Turnkey PCB fabrication, global component sourcing, automated SMD/THT assembly, and QC test rigs.',
      tr: 'Anahtar teslim PCB tedariği, komponent tedariği, otomatik SMD/THT dizgi ve test düzenekleri.',
    },
    deliverables: [
      { en: 'Automated Pick & Place', tr: 'Otomatik Dizgi Hattı' },
      { en: 'Turnkey BOM Procurement', tr: 'Anahtar Teslim Komponent' },
      { en: 'Automated Functional Test', tr: 'Otomatik Fonksiyonel Test' },
    ],
    icon: 'BOLT',
  },
  {
    id: 'cap_software',
    title: { en: 'IoT & Cloud Apps', tr: 'IoT & Bulut Yazılım' },
    description: {
      en: 'Microservice backends, real-time MQTT telemetry dashboards, and native iOS/Android field apps.',
      tr: 'Mikrohizmet sunucu mimarisi, gerçek zamanlı MQTT panelleri ve iOS/Android saha uygulamaları.',
    },
    deliverables: [
      { en: 'Android & iOS Companion Apps', tr: 'Android & iOS Uygulamaları' },
      { en: 'Cloud Fleet Telemetry', tr: 'Bulut Filo Telemetrisi' },
      { en: 'OTA Firmware Infrastructure', tr: 'OTA Yazılım Güncelleme' },
    ],
    icon: 'ANALYTICS',
  },
];

export const NOVENIX_SOLUTIONS: NovenixSolution[] = [
  {
    id: 'gpu_defense',
    code: 'NVX-GPU-400',
    title: { en: 'Ground Power Unit (GPU)', tr: 'Yer Güç Ünitesi (GPU)' },
    subtitle: {
      en: '28V DC / 400Hz Aerospace Ground Support Power System',
      tr: '28V DC / 400Hz Havacılık Yer Destek Güç Sistemi',
    },
    category: 'DEFENSE_AVIATION',
    sector: { en: 'Defense & Aviation', tr: 'Savunma & Havacılık' },
    summary: {
      en: 'Engineered for ramp and hangar operations, delivering ultra-clean regulated aircraft power with continuous thermal, voltage, and current-ripple protection.',
      tr: 'Apron ve hangar operasyonları için geliştirilen; termal, gerilim ve dalgalanma korumalı yüksek kararlılıklı havacılık güç ünitesi.',
    },
    highlights: [
      { en: 'MIL-STD-704 compliant power conditioning', tr: 'MIL-STD-704 uyumlu güç regülasyonu' },
      { en: 'Active overload & short-circuit isolation', tr: 'Aktif aşırı yük ve kısa devre izolasyonu' },
      { en: 'Remote CAN-bus & telemetry diagnostics', tr: 'Uzaktan CAN-bus ve telemetri tanılama' },
    ],
    specs: [
      { key: { en: 'Output Rail', tr: 'Çıkış Hattı' }, value: { en: '28.5V DC / 400Hz AC', tr: '28.5V DC / 400Hz AC' } },
      { key: { en: 'Enclosure', tr: 'Koruma Sınıfı' }, value: { en: 'IP65 Anodized Aluminum', tr: 'IP65 Eloksal Alüminyum' } },
      { key: { en: 'Interfaces', tr: 'Arayüzler' }, value: { en: 'CAN / RS-485 / Ethernet', tr: 'CAN / RS-485 / Ethernet' } },
      { key: { en: 'Operating Temp', tr: 'Çalışma Sıcaklığı' }, value: { en: '-30°C to +55°C', tr: '-30°C / +55°C' } },
    ],
    imageUrl: '/assets/images/img_defense_gpu.jpg',
    icon: 'BOLT',
    isFlagship: true,
  },
  {
    id: 'data_logger',
    code: 'NVX-DL-16X',
    title: { en: 'Industrial & Flight Data Logger', tr: 'Veri Günlükleyici (Data Logger)' },
    subtitle: {
      en: 'Multi-Channel High-Speed Isolated Telemetry Recorder',
      tr: 'Çok Kanallı Yüksek Hızlı İzole Telemetri Kaydedici',
    },
    category: 'DEFENSE_AVIATION',
    sector: { en: 'Defense, Aviation & Automotive', tr: 'Savunma, Havacılık & Otomotiv' },
    summary: {
      en: 'Captures synchronized analog, digital, and fieldbus telemetry streams in harsh vibration and EMI environments with fail-safe black-box flash storage.',
      tr: 'Yüksek titreşim ve EMI ortamlarında senkronize analog, dijital ve saha veriyolu verilerini güvenli belleğe kaydeden kara kutu mimarisi.',
    },
    highlights: [
      { en: 'Galvanically isolated 16-channel analog front-end', tr: 'Galvanik izole 16 kanallı analog giriş' },
      { en: 'Dual redundant non-volatile circular storage', tr: 'Çift yedekli kalıcı dairesel bellek' },
      { en: 'Hardware RTC & GPS PPS time synchronization', tr: 'Donanımsal RTC ve GPS PPS zaman senkronizasyonu' },
    ],
    specs: [
      { key: { en: 'Bus Support', tr: 'Veriyolları' }, value: { en: 'CAN-FD, RS-485, ARINC-429', tr: 'CAN-FD, RS-485, ARINC-429' } },
      { key: { en: 'Sampling', tr: 'Örnekleme' }, value: { en: 'Up to 100 kS/s sync', tr: '100 kS/s senkron' } },
      { key: { en: 'Power Input', tr: 'Besleme' }, value: { en: '9V–36V DC Isolated', tr: '9V–36V DC İzole' } },
      { key: { en: 'Sync Export', tr: 'Veri Aktarımı' }, value: { en: 'LTE / Wi-Fi / USB-C', tr: 'LTE / Wi-Fi / USB-C' } },
    ],
    icon: 'ANALYTICS',
    isFlagship: false,
  },
  {
    id: 'novxlockers',
    code: 'NVX-LOCK-PRO',
    title: { en: 'Novxlockers Smart Parcel Systems', tr: 'Novxlockers Akıllı Kargo Dolapları' },
    subtitle: {
      en: 'Modular Apartment & Urban Smart Delivery Locker Ecosystem',
      tr: 'Modüler Apartman & Şehir İçi Akıllı Teslimat Otomatı Ekosistemi',
    },
    category: 'SMART_SYSTEMS',
    sector: { en: 'Smart Cities & Logistics', tr: 'Akıllı Şehirler & Lojistik' },
    summary: {
      en: 'End-to-end smart parcel locker hardware and cloud software suite enabling contactless 24/7 courier drop-off, OTP/QR pickup, and fleet analytics.',
      tr: '7/24 temassız kurye teslimatı, OTP/QR ile teslim alma ve bulut filo yönetimi sunan uçtan uca akıllı kargo otomatı platformu.',
    },
    highlights: [
      { en: 'Modular locker bays expandable up to 120 doors', tr: '120 göze kadar genişletilebilir modüler yapı' },
      { en: 'Offline-capable OTP & QR code unlocking', tr: 'Çevrimdışı çalışabilen OTP & QR kilit açma' },
      { en: 'Real-time courier & resident mobile notifications', tr: 'Anlık kurye ve kullanıcı mobil bildirimleri' },
    ],
    specs: [
      { key: { en: 'Controller', tr: 'Kontrolcü' }, value: { en: 'Novxlockers / Solderprof Core', tr: 'Novxlockers / Solderprof Çekirdek' } },
      { key: { en: 'Connectivity', tr: 'Bağlantı' }, value: { en: '4G LTE / Ethernet / BLE', tr: '4G LTE / Ethernet / BLE' } },
      { key: { en: 'Security', tr: 'Güvenlik' }, value: { en: 'Tamper Sensor + CCTV Ready', tr: 'Darbe Sensörü + Kamera Desteği' } },
      { key: { en: 'UI Display', tr: 'Ekran' }, value: { en: '10.1" High-Bright Touch', tr: '10.1" Yüksek Parlaklık Dokunmatik' } },
    ],
    imageUrl: '/assets/images/img_smart_locker.jpg',
    icon: 'LOCKER',
    isFlagship: true,
  },
  {
    id: 'solderprof_ctrl',
    code: 'NVX-SP-32',
    title: { en: 'Smart Locker Control Board (Solderprof)', tr: 'Akıllı Dolap Kontrol Kartı (Solderprof)' },
    subtitle: {
      en: 'Industrial Daisy-Chain Solenoid & Sensor Controller PCB',
      tr: 'Endüstriyel Zincir Bağlantılı Kilit & Sensör Kontrol Kartı',
    },
    category: 'SMART_SYSTEMS',
    sector: { en: 'IoT & Automated Vending', tr: 'IoT & Otomasyon' },
    summary: {
      en: 'Purpose-built smart locker driver PCB featuring protected MOSFET lock channels, optical door-state feedback, and daisy-chain RS-485 addressing.',
      tr: 'Korumalı MOSFET kilit kanalları, optik kapak durum sensörü geri bildirimi ve zincir RS-485 adresleme sunan özel kontrol kartı.',
    },
    highlights: [
      { en: '32 independent protected solenoid channels per node', tr: 'Modül başına 32 bağımsız korumalı kilit çıkışı' },
      { en: 'Hardware flyback & thermal fault diagnostics', tr: 'Donanımsal geri tepme ve termal arıza algılama' },
      { en: 'Drop-in SDK for Linux, Android & MCU hosts', tr: 'Linux, Android ve MCU sistemler için hazır SDK' },
    ],
    specs: [
      { key: { en: 'Channels', tr: 'Kanal Sayısı' }, value: { en: '16 / 32 Lock Outputs', tr: '16 / 32 Kilit Çıkışı' } },
      { key: { en: 'Protocol', tr: 'Protokol' }, value: { en: 'Modbus RTU / Custom CRC', tr: 'Modbus RTU / Özel CRC' } },
      { key: { en: 'Drive Supply', tr: 'Sürücü Beslemesi' }, value: { en: '12V / 24V DC 10A', tr: '12V / 24V DC 10A' } },
      { key: { en: 'Isolation', tr: 'İzolasyon' }, value: { en: '2.5kV Bus Protection', tr: '2.5kV Hat Koruması' } },
    ],
    icon: 'CIRCUIT',
  },
  {
    id: 'smart_med_cart',
    code: 'NVX-MED-2FA',
    title: { en: 'Smart Medication & Treatment Cart', tr: 'Akıllı İlaç ve Tedavi Arabası' },
    subtitle: {
      en: 'Biometric 2FA Hospital Cart with Cold-Chain & HBYS Sync',
      tr: 'Çift Faktörlü Doğrulama, Soğuk Zincir ve HBYS Entegreli Tıbbi Çözüm',
    },
    category: 'BIOMEDICAL',
    sector: { en: 'Biomedical & Healthcare', tr: 'Biyomedikal & Sağlık' },
    summary: {
      en: 'Protects clinical medication workflows with two-factor RFID + PIN/biometric drawer access, continuous cold-chain thermal telemetry, and hospital HBYS integration.',
      tr: 'Çift faktörlü kimlik doğrulama, kesintisiz soğuk zincir sıcaklık takibi ve HBYS entegrasyonu ile hastane ilaç güvenliğini en üst düzeye taşır.',
    },
    highlights: [
      { en: 'Two-factor nurse authentication per patient drawer', tr: 'Hasta çekmecesi bazlı çift faktörlü yetkilendirme' },
      { en: '2°C–8°C cold-chain compartment alarm logging', tr: '2°C–8°C soğuk zincir bölmesi alarm kaydı' },
      { en: 'Seamless HL7 / HBYS hospital software integration', tr: 'HL7 / HBYS hastane yazılımı ile tam entegrasyon' },
    ],
    specs: [
      { key: { en: 'Auth Modes', tr: 'Doğrulama' }, value: { en: 'RFID Badge + PIN / Bio', tr: 'RFID Kart + PIN / Biyometrik' } },
      { key: { en: 'Thermal Log', tr: 'Sıcaklık Takibi' }, value: { en: '±0.2°C Calibrated Probe', tr: '±0.2°C Kalibreli Sensör' } },
      { key: { en: 'Battery Autonomy', tr: 'Batarya Ömrü' }, value: { en: '16h LiFePO4 Hot-Swap', tr: '16 Saat LiFePO4 Değiştirilebilir' } },
      { key: { en: 'Integration', tr: 'Entegrasyon' }, value: { en: 'HBYS / HL7 / Wi-Fi 6', tr: 'HBYS / HL7 / Wi-Fi 6' } },
    ],
    icon: 'MEDICAL',
    isFlagship: true,
  },
  {
    id: 'turnkey_rd',
    code: 'NVX-OEM-LAB',
    title: { en: 'Turnkey R&D & Mass Production', tr: 'Anahtar Teslim Ar-Ge & Seri Üretim' },
    subtitle: {
      en: 'From Whiteboard Concept to Certified Hardware Product',
      tr: 'Fikirden Sertifikalı Seri Üretim Donanım Ürününe Uçtan Uca Süreç',
    },
    category: 'CUSTOM_RD',
    sector: { en: 'Cross-Industry OEM', tr: 'Tüm Endüstriyel Sektörler' },
    summary: {
      en: 'Partner with Novenix Ataşehir R&D Lab for custom electronics, mechanical CAD, embedded firmware, cloud/mobile software, and full SMD/THT manufacturing.',
      tr: 'Özel elektronik tasarım, mekanik CAD, gömülü yazılım, bulut/mobil uygulama ve SMD/THT seri üretim süreçleri için tek noktadan çözüm ortağı.',
    },
    highlights: [
      { en: 'IP-protected clean-sheet hardware & firmware R&D', tr: 'Fikri mülkiyet korumalı sıfırdan donanım & yazılım' },
      { en: 'DFM / DFT optimization for scalable manufacturing', tr: 'Seri üretime uygun DFM / DFT optimizasyonu' },
      { en: 'CE, EMC, and environmental pre-compliance testing', tr: 'CE, EMC ve çevresel ön uygunluk testleri' },
    ],
    specs: [
      { key: { en: 'PCB Layers', tr: 'PCB Katmanı' }, value: { en: '2 to 16+ Layers HDI', tr: '2 – 16+ Katman HDI' } },
      { key: { en: 'Simulation', tr: 'Simülasyon' }, value: { en: 'FEA Structural & CFD', tr: 'FEA Yapısal & CFD Termal' } },
      { key: { en: 'Assembly', tr: 'Dizgi' }, value: { en: '0201 SMD / BGA / THT', tr: '0201 SMD / BGA / THT' } },
      { key: { en: 'Software Stack', tr: 'Yazılım' }, value: { en: 'C/C++, Kotlin, Cloud', tr: 'C/C++, Kotlin, Bulut' } },
    ],
    imageUrl: '/assets/images/img_hero_lab.jpg',
    icon: 'LAYERS',
  },
];

export function getSolutionById(id: string): NovenixSolution | undefined {
  return NOVENIX_SOLUTIONS.find((s) => s.id === id);
}
