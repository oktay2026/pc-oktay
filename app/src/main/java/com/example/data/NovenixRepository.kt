package com.example.data

import com.example.R

object NovenixRepository {

    val contactInfo = ContactChannelInfo(
        companyName = LocalizedText(
            en = "Novenix Technology Group",
            tr = "Novenix Teknoloji Grubu",
        ),
        address = "Ferhatpaşa Mah. 16. Sokak No: 82, Daire: 2, Ataşehir / İstanbul, Türkiye",
        phoneDisplay = "+90 (533) 949 23 90",
        phoneUri = "tel:+905339492390",
        whatsappNumber = "905339492390",
        email = "info@novenix.tech",
        websiteUrl = "http://novenix.tech/",
        latitude = 40.9854,
        longitude = 29.1742,
    )

    val capabilities: List<EngineeringCapability> = listOf(
        EngineeringCapability(
            id = "cap_electronics",
            title = LocalizedText("Electronic R&D", "Elektronik Ar-Ge"),
            description = LocalizedText(
                en = "Schematic capture, multi-layer high-speed PCB layout, EMC/EMI compliance, and embedded firmware.",
                tr = "Şematik tasarım, çok katmanlı yüksek hızlı PCB dizaynı, EMC/EMI uyumluluk ve gömülü yazılım.",
            ),
            deliverables = listOf(
                LocalizedText("Multi-layer Impedance PCB", "Çok Katmanlı Empedanslı PCB"),
                LocalizedText("ARM / STM32 / ESP32 RTOS", "ARM / STM32 / ESP32 RTOS"),
                LocalizedText("CAN / RS-485 / LoRa / BLE", "CAN / RS-485 / LoRa / BLE"),
            ),
            icon = SolutionIcon.CIRCUIT,
        ),
        EngineeringCapability(
            id = "cap_mechanical",
            title = LocalizedText("3D CAD & Thermal", "3D CAD & Termal"),
            description = LocalizedText(
                en = "Industrial enclosure design, sheet-metal & CNC prototyping, structural FEA and thermal CFD simulations.",
                tr = "Endüstriyel kasa tasarımı, sac/CNC prototipleme, yapısal FEA ve termal CFD simülasyonları.",
            ),
            deliverables = listOf(
                LocalizedText("IP65/IP67 Rugged Enclosures", "IP65/IP67 Dayanıklı Kasalar"),
                LocalizedText("FEA Structural Analysis", "FEA Yapısal Analiz"),
                LocalizedText("CFD Thermal Management", "CFD Termal Yönetim"),
            ),
            icon = SolutionIcon.LAYERS,
        ),
        EngineeringCapability(
            id = "cap_manufacturing",
            title = LocalizedText("SMD / THT Production", "SMD / THT Üretim"),
            description = LocalizedText(
                en = "Turnkey PCB fabrication, global component sourcing, automated SMD/THT assembly, and QC test rigs.",
                tr = "Anahtar teslim PCB tedariği, komponent tedariği, otomatik SMD/THT dizgi ve test düzenekleri.",
            ),
            deliverables = listOf(
                LocalizedText("Automated Pick & Place", "Otomatik Dizgi Hattı"),
                LocalizedText("Turnkey BOM Procurement", "Anahtar Teslim Komponent"),
                LocalizedText("Automated Functional Test", "Otomatik Fonksiyonel Test"),
            ),
            icon = SolutionIcon.BOLT,
        ),
        EngineeringCapability(
            id = "cap_software",
            title = LocalizedText("IoT & Cloud Apps", "IoT & Bulut Yazılım"),
            description = LocalizedText(
                en = "Microservice backends, real-time MQTT telemetry dashboards, and native iOS/Android field apps.",
                tr = "Mikrohizmet sunucu mimarisi, gerçek zamanlı MQTT panelleri ve iOS/Android saha uygulamaları.",
            ),
            deliverables = listOf(
                LocalizedText("Android & iOS Companion Apps", "Android & iOS Uygulamaları"),
                LocalizedText("Cloud Fleet Telemetry", "Bulut Filo Telemetrisi"),
                LocalizedText("OTA Firmware Infrastructure", "OTA Yazılım Güncelleme"),
            ),
            icon = SolutionIcon.ANALYTICS,
        ),
    )

    val solutions: List<NovenixSolution> = listOf(
        NovenixSolution(
            id = "gpu_defense",
            code = "NVX-GPU-400",
            title = LocalizedText("Ground Power Unit (GPU)", "Yer Güç Ünitesi (GPU)"),
            subtitle = LocalizedText(
                en = "28V DC / 400Hz Aerospace Ground Support Power System",
                tr = "28V DC / 400Hz Havacılık Yer Destek Güç Sistemi",
            ),
            category = SolutionCategory.DEFENSE_AVIATION,
            sector = LocalizedText("Defense & Aviation", "Savunma & Havacılık"),
            summary = LocalizedText(
                en = "Engineered for ramp and hangar operations, delivering ultra-clean regulated aircraft power with continuous thermal, voltage, and current-ripple protection.",
                tr = "Apron ve hangar operasyonları için geliştirilen; termal, gerilim ve dalgalanma korumalı yüksek kararlılıklı havacılık güç ünitesi.",
            ),
            highlights = listOf(
                LocalizedText("MIL-STD-704 compliant power conditioning", "MIL-STD-704 uyumlu güç regülasyonu"),
                LocalizedText("Active overload & short-circuit isolation", "Aktif aşırı yük ve kısa devre izolasyonu"),
                LocalizedText("Remote CAN-bus & telemetry diagnostics", "Uzaktan CAN-bus ve telemetri tanılama"),
            ),
            specs = listOf(
                SpecItem(LocalizedText("Output Rail", "Çıkış Hattı"), LocalizedText("28.5V DC / 400Hz AC", "28.5V DC / 400Hz AC")),
                SpecItem(LocalizedText("Enclosure", "Koruma Sınıfı"), LocalizedText("IP65 Anodized Aluminum", "IP65 Eloksal Alüminyum")),
                SpecItem(LocalizedText("Interfaces", "Arayüzler"), LocalizedText("CAN / RS-485 / Ethernet", "CAN / RS-485 / Ethernet")),
                SpecItem(LocalizedText("Operating Temp", "Çalışma Sıcaklığı"), LocalizedText("-30°C to +55°C", "-30°C / +55°C")),
            ),
            imageRes = R.drawable.img_defense_gpu,
            icon = SolutionIcon.BOLT,
            isFlagship = true,
        ),
        NovenixSolution(
            id = "data_logger",
            code = "NVX-DL-16X",
            title = LocalizedText("Industrial & Flight Data Logger", "Veri Günlükleyici (Data Logger)"),
            subtitle = LocalizedText(
                en = "Multi-Channel High-Speed Isolated Telemetry Recorder",
                tr = "Çok Kanallı Yüksek Hızlı İzole Telemetri Kaydedici",
            ),
            category = SolutionCategory.DEFENSE_AVIATION,
            sector = LocalizedText("Defense, Aviation & Automotive", "Savunma, Havacılık & Otomotiv"),
            summary = LocalizedText(
                en = "Captures synchronized analog, digital, and fieldbus telemetry streams in harsh vibration and EMI environments with fail-safe black-box flash storage.",
                tr = "Yüksek titreşim ve EMI ortamlarında senkronize analog, dijital ve saha veriyolu verilerini güvenli belleğe kaydeden kara kutu mimarisi.",
            ),
            highlights = listOf(
                LocalizedText("Galvanically isolated 16-channel analog front-end", "Galvanik izole 16 kanallı analog giriş"),
                LocalizedText("Dual redundant non-volatile circular storage", "Çift yedekli kalıcı dairesel bellek"),
                LocalizedText("Hardware RTC & GPS PPS time synchronization", "Donanımsal RTC ve GPS PPS zaman senkronizasyonu"),
            ),
            specs = listOf(
                SpecItem(LocalizedText("Bus Support", "Veriyolları"), LocalizedText("CAN-FD, RS-485, ARINC-429", "CAN-FD, RS-485, ARINC-429")),
                SpecItem(LocalizedText("Sampling", "Örnekleme"), LocalizedText("Up to 100 kS/s sync", "100 kS/s senkron")),
                SpecItem(LocalizedText("Power Input", "Besleme"), LocalizedText("9V–36V DC Isolated", "9V–36V DC İzole")),
                SpecItem(LocalizedText("Sync Export", "Veri Aktarımı"), LocalizedText("LTE / Wi-Fi / USB-C", "LTE / Wi-Fi / USB-C")),
            ),
            imageRes = null,
            icon = SolutionIcon.ANALYTICS,
            isFlagship = false,
        ),
        NovenixSolution(
            id = "novxlockers",
            code = "NVX-LOCK-PRO",
            title = LocalizedText("Novxlockers Smart Parcel Systems", "Novxlockers Akıllı Kargo Dolapları"),
            subtitle = LocalizedText(
                en = "Modular Apartment & Urban Smart Delivery Locker Ecosystem",
                tr = "Modüler Apartman & Şehir İçi Akıllı Teslimat Otomatı Ekosistemi",
            ),
            category = SolutionCategory.SMART_SYSTEMS,
            sector = LocalizedText("Smart Cities & Logistics", "Akıllı Şehirler & Lojistik"),
            summary = LocalizedText(
                en = "End-to-end smart parcel locker hardware and cloud software suite enabling contactless 24/7 courier drop-off, OTP/QR pickup, and fleet analytics.",
                tr = "7/24 temassız kurye teslimatı, OTP/QR ile teslim alma ve bulut filo yönetimi sunan uçtan uca akıllı kargo otomatı platformu.",
            ),
            highlights = listOf(
                LocalizedText("Modular locker bays expandable up to 120 doors", "120 göze kadar genişletilebilir modüler yapı"),
                LocalizedText("Offline-capable OTP & QR code unlocking", "Çevrimdışı çalışabilen OTP & QR kilit açma"),
                LocalizedText("Real-time courier & resident mobile notifications", "Anlık kurye ve kullanıcı mobil bildirimleri"),
            ),
            specs = listOf(
                SpecItem(LocalizedText("Controller", "Kontrolcü"), LocalizedText("Novxlockers / Solderprof Core", "Novxlockers / Solderprof Çekirdek")),
                SpecItem(LocalizedText("Connectivity", "Bağlantı"), LocalizedText("4G LTE / Ethernet / BLE", "4G LTE / Ethernet / BLE")),
                SpecItem(LocalizedText("Security", "Güvenlik"), LocalizedText("Tamper Sensor + CCTV Ready", "Darbe Sensörü + Kamera Desteği")),
                SpecItem(LocalizedText("UI Display", "Ekran"), LocalizedText("10.1\" High-Bright Touch", "10.1\" Yüksek Parlaklık Dokunmatik")),
            ),
            imageRes = R.drawable.img_smart_locker,
            icon = SolutionIcon.LOCKER,
            isFlagship = true,
        ),
        NovenixSolution(
            id = "solderprof_ctrl",
            code = "NVX-SP-32",
            title = LocalizedText("Smart Locker Control Board (Solderprof)", "Akıllı Dolap Kontrol Kartı (Solderprof)"),
            subtitle = LocalizedText(
                en = "Industrial Daisy-Chain Solenoid & Sensor Controller PCB",
                tr = "Endüstriyel Zincir Bağlantılı Kilit & Sensör Kontrol Kartı",
            ),
            category = SolutionCategory.SMART_SYSTEMS,
            sector = LocalizedText("IoT & Automated Vending", "IoT & Otomasyon"),
            summary = LocalizedText(
                en = "Purpose-built smart locker driver PCB featuring protected MOSFET lock channels, optical door-state feedback, and daisy-chain RS-485 addressing.",
                tr = "Korumalı MOSFET kilit kanalları, optik kapak durum sensörü geri bildirimi ve zincir RS-485 adresleme sunan özel kontrol kartı.",
            ),
            highlights = listOf(
                LocalizedText("32 independent protected solenoid channels per node", "Modül başına 32 bağımsız korumalı kilit çıkışı"),
                LocalizedText("Hardware flyback & thermal fault diagnostics", "Donanımsal geri tepme ve termal arıza algılama"),
                LocalizedText("Drop-in SDK for Linux, Android & MCU hosts", "Linux, Android ve MCU sistemler için hazır SDK"),
            ),
            specs = listOf(
                SpecItem(LocalizedText("Channels", "Kanal Sayısı"), LocalizedText("16 / 32 Lock Outputs", "16 / 32 Kilit Çıkışı")),
                SpecItem(LocalizedText("Protocol", "Protokol"), LocalizedText("Modbus RTU / Custom CRC", "Modbus RTU / Özel CRC")),
                SpecItem(LocalizedText("Drive Supply", "Sürücü Beslemesi"), LocalizedText("12V / 24V DC 10A", "12V / 24V DC 10A")),
                SpecItem(LocalizedText("Isolation", "İzolasyon"), LocalizedText("2.5kV Bus Protection", "2.5kV Hat Koruması")),
            ),
            imageRes = null,
            icon = SolutionIcon.CIRCUIT,
        ),
        NovenixSolution(
            id = "smart_med_cart",
            code = "NVX-MED-2FA",
            title = LocalizedText("Smart Medication & Treatment Cart", "Akıllı İlaç ve Tedavi Arabası"),
            subtitle = LocalizedText(
                en = "Biometric 2FA Hospital Cart with Cold-Chain & HBYS Sync",
                tr = "Çift Faktörlü Doğrulama, Soğuk Zincir ve HBYS Entegreli Tıbbi Çözüm",
            ),
            category = SolutionCategory.BIOMEDICAL,
            sector = LocalizedText("Biomedical & Healthcare", "Biyomedikal & Sağlık"),
            summary = LocalizedText(
                en = "Protects clinical medication workflows with two-factor RFID + PIN/biometric drawer access, continuous cold-chain thermal telemetry, and hospital HBYS integration.",
                tr = "Çift faktörlü kimlik doğrulama, kesintisiz soğuk zincir sıcaklık takibi ve HBYS entegrasyonu ile hastane ilaç güvenliğini en üst düzeye taşır.",
            ),
            highlights = listOf(
                LocalizedText("Two-factor nurse authentication per patient drawer", "Hasta çekmecesi bazlı çift faktörlü yetkilendirme"),
                LocalizedText("2°C–8°C cold-chain compartment alarm logging", "2°C–8°C soğuk zincir bölmesi alarm kaydı"),
                LocalizedText("Seamless HL7 / HBYS hospital software integration", "HL7 / HBYS hastane yazılımı ile tam entegrasyon"),
            ),
            specs = listOf(
                SpecItem(LocalizedText("Auth Modes", "Doğrulama"), LocalizedText("RFID Badge + PIN / Bio", "RFID Kart + PIN / Biyometrik")),
                SpecItem(LocalizedText("Thermal Log", "Sıcaklık Takibi"), LocalizedText("±0.2°C Calibrated Probe", "±0.2°C Kalibreli Sensör")),
                SpecItem(LocalizedText("Battery Autonomy", "Batarya Ömrü"), LocalizedText("16h LiFePO4 Hot-Swap", "16 Saat LiFePO4 Değiştirilebilir")),
                SpecItem(LocalizedText("Integration", "Entegrasyon"), LocalizedText("HBYS / HL7 / Wi-Fi 6", "HBYS / HL7 / Wi-Fi 6")),
            ),
            imageRes = null,
            icon = SolutionIcon.MEDICAL,
            isFlagship = true,
        ),
        NovenixSolution(
            id = "turnkey_rd",
            code = "NVX-OEM-LAB",
            title = LocalizedText("Turnkey R&D & Mass Production", "Anahtar Teslim Ar-Ge & Seri Üretim"),
            subtitle = LocalizedText(
                en = "From Whiteboard Concept to Certified Hardware Product",
                tr = "Fikirden Sertifikalı Seri Üretim Donanım Ürününe Uçtan Uca Süreç",
            ),
            category = SolutionCategory.CUSTOM_RD,
            sector = LocalizedText("Cross-Industry OEM", "Tüm Endüstriyel Sektörler"),
            summary = LocalizedText(
                en = "Partner with Novenix Ataşehir R&D Lab for custom electronics, mechanical CAD, embedded firmware, cloud/mobile software, and full SMD/THT manufacturing.",
                tr = "Özel elektronik tasarım, mekanik CAD, gömülü yazılım, bulut/mobil uygulama ve SMD/THT seri üretim süreçleri için tek noktadan çözüm ortağı.",
            ),
            highlights = listOf(
                LocalizedText("IP-protected clean-sheet hardware & firmware R&D", "Fikri mülkiyet korumalı sıfırdan donanım & yazılım"),
                LocalizedText("DFM / DFT optimization for scalable manufacturing", "Seri üretime uygun DFM / DFT optimizasyonu"),
                LocalizedText("CE, EMC, and environmental pre-compliance testing", "CE, EMC ve çevresel ön uygunluk testleri"),
            ),
            specs = listOf(
                SpecItem(LocalizedText("PCB Layers", "PCB Katmanı"), LocalizedText("2 to 16+ Layers HDI", "2 – 16+ Katman HDI")),
                SpecItem(LocalizedText("Simulation", "Simülasyon"), LocalizedText("FEA Structural & CFD", "FEA Yapısal & CFD Termal")),
                SpecItem(LocalizedText("Assembly", "Dizgi"), LocalizedText("0201 SMD / BGA / THT", "0201 SMD / BGA / THT")),
                SpecItem(LocalizedText("Software Stack", "Yazılım"), LocalizedText("C/C++, Kotlin, Cloud", "C/C++, Kotlin, Bulut")),
            ),
            imageRes = R.drawable.img_hero_lab,
            icon = SolutionIcon.LAYERS,
        ),
    )

    fun getSolutionById(id: String): NovenixSolution? = solutions.find { it.id == id }
}
