const raw = [
  [
    "SN65HVD1781DR",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "interface ICs",
    "RS-485 / RS-422 transceiver",
    "RS-485 transceiver",
    "data rate 1Mbps, operating voltage 3.3V to 5V, with ±70V bus fault protection",
    "8 pin SOIC package",
    "industrial-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "INA199B2QDCKRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "analog ICs",
    "current transmitter and monitor",
    "current-shunt monitor",
    "gain 100V / V, common-mode voltage -0.3V to 26V, analog voltage output",
    "6 pin SC70 / SOT-363 package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "ADS1015BQDGSRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "data converters",
    "analog-to-digital converter (ADC)",
    "12-bit digital analog-to-digital converter",
    "data rate 3.3 kSPS, 4 channel, integrated PGA / reference / comparator, I2C interface",
    "10 pin VSSOP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "LM74800QDRRRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "ideal diode controller",
    "ideal diode controller",
    "operating voltage 3V to 65V, drives back-to-back N channel MOSFET, reverse-polarity protection",
    "12 pin WSON package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "LMV796QMFX / NOPB",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "analog ICs",
    "operational amplifier",
    "low-noise operational amplifier",
    "bandwidth 17MHz, slew rate, ultra-low-noise 5.8 nV / √Hz, single-channel, supply voltage 1.8V to 5.5V",
    "5 pin SOT-23 package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "SN74LVC3G17DCTR",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "analog ICs",
    "Schmitt trigger / buffer",
    "triple non-inverting Schmitt-trigger buffer",
    "operating voltage 1.65V to 5.5V, high / low-level drive current ±32mA",
    "8 pin SSOP / VSSOP package",
    "industrial-grade operating temperature -40℃ to +85℃",
    "JEDEC, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "TPS3809K33QDBVRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "voltage supervisor (reset IC)",
    "voltage supervisory reset IC",
    "threshold voltage 2.93V (for 3.3V system), active-low push-pull reset output",
    "3 pin SOT-23 package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "TXB0104QPWRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "interface ICs",
    "voltage level translator",
    "4-bit bidirectional voltage level translator",
    "supports automatic direction sensing, data rate, ±15kV ESD protection",
    "14 pin TSSOP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "OPT3001DNPRQ1",
    "Texas Instruments",
    "sensor",
    "integrated circuits (IC) (IC)",
    "ambient light sensor",
    "digital ambient light sensor (ALS)",
    "high-precision human-eye spectral matching response, measurement range 0.01 lux to 83k lux, I2C interface",
    "6 pin USON package",
    "automotive-grade operating temperature -40℃ to +105℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "ISO7741FDWR",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "isolator",
    "digital isolator",
    "quad-channel digital isolator",
    "data rate 100Mbps, 3 positive / 1 inverting channel configuration, withstands 5000 Vrms isolation voltage, CMTI 85 kV / µs",
    "16 pin SOIC wide-body package",
    "industrial-grade operating temperature -55℃ to +125℃",
    "VDE, UL, CSA, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "LMV796MFX / NOPB",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "analog ICs",
    "operational amplifier",
    "low-noise operational amplifier",
    "bandwidth 17MHz, noise density 5.8 nV / √Hz, single-channel, operating voltage 1.8V to 5.5V",
    "5 pin SOT-23 package",
    "industrial-grade operating temperature -40℃ to +125℃",
    "RoHS",
    "confirmed by official datasheet"
  ],
  [
    "LSF0204YZPR",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "interface ICs",
    "voltage level translator",
    "4-channel bidirectional voltage level translator",
    "supports directionless control, data rate, open-drain / push-pull translation",
    "12 pin DSBGA package",
    "industrial-grade operating temperature -40℃ to +85℃",
    "RoHS",
    "confirmed by official datasheet"
  ],
  [
    "BQ79656PAPRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "battery management ICs",
    "automotive-grade series precision battery monitor and balancer",
    "supports up to 16-cell series battery monitoring, integrated current sensor, ASIL-D functional safety",
    "64 pin HTQFP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, ISO 26262, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "DRV8245HQPWPRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "analog ICs",
    "brushed DC motor driver",
    "40V 10A H H-bridge motor driver",
    "operating voltage 40V, maximum output current 10A, hardware configuration mode",
    "28 pin HTSSOP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "TAS6584QPHDRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "audio and video ICs",
    "D Class-D audio amplifier",
    "45V 10A quad-channel digital input D Class-D audio amplifier",
    "supply voltage up to 45V, output current 10A, integrated current sensing and real-time load diagnostics",
    "64 pin HTQFP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "DRV8245HQPWPRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "analog ICs",
    "brushed DC motor driver",
    "40V 10A H H-bridge motor driver",
    "operating voltage 40V, maximum output current 10A, hardware configuration mode",
    "28 pin HTSSOP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "duplicate entry, same as above"
  ],
  [
    "LMR14030SSQDDARQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "step-down switching regulator",
    "3.5A 40V step-down DC-DC converter",
    "input voltage 4V to 40V, output current 3.5A, adjustable switching frequency / 2.5MHz",
    "8 pin SOIC-EP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "TPS7A1601AQDGNRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "linear regulator (LDO)",
    "ultra-low quiescent current LDO regulator",
    "maximum input voltage 60V, output current 100mA, adjustable output, ultra-low quiescent current IQ",
    "8 pin HVSSOP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "DRV8889AQWRGERQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "analog ICs",
    "stepper motor driver",
    "50V 1.5A bipolar stepper motor driver",
    "operating voltage 50V, maximum output current 1.5A, integrated digital microstepping and Smart Tune function",
    "24 pin VQFN package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "TPS62992QRYTRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "step-down switching regulator",
    "2A high-efficiency synchronous step-down converter",
    "input voltage 3V to 17V, output current 2A, adjustable output, integrated DCS-Control control topology",
    "9 pin TFQFN package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "BQ79656PAPRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "battery management ICs",
    "automotive-grade series precision battery monitor and balancer",
    "supports up to 16-cell series battery monitoring, integrated current sensor, ASIL-D functional safety",
    "64 pin HTQFP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, ISO 26262, RoHS",
    "duplicate entry, same as above"
  ],
  [
    "ICM-42688P",
    "InvenSense",
    "sensor",
    "inertial sensor",
    "MEMS six-axis IMU",
    "high-performance six-axis inertial measurement unit",
    "integrated 3-axis accelerometer and 3-axis gyroscope, supports high-precision external clock input, low power",
    "14 pin LGA package",
    "industrial-grade operating temperature -40℃ to +85℃",
    "RoHS",
    "confirmed by official datasheet"
  ],
  [
    "TPS92633QPWPRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "LED driver",
    "automotive-grade 3-channel serial / hardware configuration LED driver",
    "supports high-side constant-current output, diagnostic functions, maximum output current per channel up to 100mA above",
    "20 pin HTSSOP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "TPS62442QWRQRRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "step-down switching regulator",
    "dual-channel synchronous step-down DC-DC converter",
    "input voltage 2.7V to 6V, dual output (up to 4A / 2A), high switching frequency",
    "18 pin VQFN package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "DRV8243HQRXYRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "analog ICs",
    "brushed DC motor driver",
    "40V 4.5A H H-bridge motor driver",
    "operating voltage 40V, maximum output current 4.5A, hardware configuration interface",
    "14 pin VQFN package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "DRV8718SQRVJRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "analog ICs",
    "gate driver / multi-channel driver",
    "automotive-grade octal intelligent high-side / low-side switch driver",
    "supports SPI control, integrates comprehensive protection and diagnostic functions, drives relays / LED / solenoid valves",
    "32 pin VQFN package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "TPS2065QDGNRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "power switch / distribution switch",
    "current-limited power distribution switch",
    "continuous output current 1.5A, integrated overcurrent protection, enable control, low on-resistance",
    "8 pin MSOP / HVSSOP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "INA240A2QPWRQ1",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "analog ICs",
    "current transmitter and monitor",
    "high-accuracy bidirectional current-sense amplifier",
    "with enhanced PWM suppression, gain 50V / V, common-mode voltage -4V to 80V",
    "14 pin TSSOP package",
    "automotive-grade operating temperature -40℃ to +125℃",
    "AEC-Q100, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "THVD1510DR",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "interface ICs",
    "RS-485 / RS-422 transceiver",
    "RS-485 / RS-422 transceiver",
    "data rate 30 Mbps, ±16kV IEC ESD protection, 3.3V to 5V wide supply, 1 / 8 unit load",
    "8 pin SOIC package",
    "industrial-grade operating temperature -40℃ to +125℃",
    "TIA / EIA-485, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "ST25R3916B-AQWT",
    "STMicroelectronics",
    "integrated circuits (IC) (IC)",
    "RF and microwave ICs",
    "NFC / RFID reader IC",
    "high-performance NFC general-purpose reader IC",
    "supports NFC forum, EMVCo, ISO 14443 A / B, ISO 15693, FeliCa, high output power, integrated active waveform shaping (AWS)",
    "32 pin QFN package",
    "industrial-grade operating temperature -40℃ to +125℃",
    "ISO / IEC 14443, NFC Forum, RoHS",
    "confirmed by official datasheet"
  ],
  [
    "TPSM82902SISR",
    "Texas Instruments",
    "integrated circuits (IC) (IC)",
    "power management ICs",
    "integrated inductor DC-DC regulator",
    "2A miniature synchronous step-down power module",
    "integrated inductor, input voltage 2.7V to 6V, output current 2A, high-efficiency output",
    "10 pin MicroSiP / QFN package",
    "industrial-grade operating temperature -40℃ to +125℃",
    "RoHS",
    "confirmed by official datasheet"
  ],
  [
    "AD5432YRMZ-REEL7",
    "Analog Devices",
    "integrated circuits (IC) (IC)",
    "data converters",
    "digital-to-analog converter (DAC) (DAC)",
    "10-bit serial-input multiplying digital-to-analog converter",
    "single-channel, voltage output, settling time, low power, miniature package",
    "10 pin MSOP package",
    "industrial-grade operating temperature -40℃ to +125℃",
    "RoHS",
    "confirmed by official datasheet"
  ]
];

const safeId = (mpn) => mpn.replaceAll('/', '-');
const mapImageNotes = {
  'LM74800QDRRRQ1': 'The supplied material is a local image from the model folder; refer to the material collection record for image type and source.',
  'ICM-42688P': 'The supplied material is a local package image from the model folder; it is not described as an actual photograph with readable marking.',
};
const imageFor = (mpn) => {
  const map = {
    'LM74800QDRRRQ1': '/assets/images/LM74800QDRRRQ1.jpg',
    'ICM-42688P': '/assets/images/icm-42688-p-package.jpg',
  };
  return map[mpn] || '/assets/images/logo-horizontal.png';
};
const imageNoteFor = (mpn) => mapImageNotes[mpn] || 'The supplied material is a YIXINOU logo placeholder; no reliable matching local product image was found. Request a photograph of the corresponding lot before purchase.';

const toPart = (r) => {
  const [mpn, brand, family, category, subcategory, fn, specs, pkg, temp, standards, source] = r;
  const title = `${mpn} | ${brand} ${subcategory} | YIXINOU`;
  const summary = `${mpn} is a ${subcategory} from ${brand}, classified under ${family} / ${category} / ${subcategory}. Provided function: ${fn}. This page lists only the currently provided model, brand, category, specification, package, operating temperature and certification/standard; contact YIXINOU for a quotation on stock, price, MOQ, and lead time.`;
  const properties = [['Brand / Manufacturer', brand], ['Product family', family], ['Product category', category], ['Product subcategory', subcategory], ['Function', fn], ['Provided specifications', specs], ['Package', pkg], ['Operating temperature', temp], ['Certification / standard', standards]];
  const faq = [
    { q: `How can I request ${mpn} price and availability?`, a: `Please provide part number ${mpn}, required quantity, target delivery date, and destination. YIXINOU will verify inventory, price, MOQ, and lead time. This page does not provide actual stock or a quotation.` },
    { q: `What information is confirmed for ${mpn}?`, a: `The currently supplied information is: Brand / Manufacturer ${brand}; Product family ${family}; Product category ${category}; Product subcategory ${subcategory}; Function ${fn}; Key specifications ${specs}; Package ${pkg}; Operating temperature ${temp}; Certification / standard ${standards}. Source: ${source}.` },
    { q: `Can you provide a replacement for ${mpn}?`, a: `Replacement selection may be based on ${family} / ${category} / ${subcategory}, but it must be confirmed against the datasheet, function, provided specifications, package/pins, operating temperature, and certification/standard. No replacement model is specified in the current materials.` },
  ];
  const keywords = `${mpn}, ${brand}, ${family}, ${category}, ${subcategory}, ${fn}, ${specs}, ${pkg}, ${temp}, ${standards}`;
  const standardsList = String(standards).split(',').map((s) => s.trim()).filter(Boolean);
  return { mpn, brand, title, category: `${family} / ${category} / ${subcategory}`, categoryHref: '/all-products', summary, img: imageFor(mpn), alt: `${brand} ${mpn} ${subcategory} product image`, imageNote: imageNoteFor(mpn), specs: properties, about: summary, standards: standardsList, features: [fn, specs, pkg, temp, standards], applications: [`For procurement, BOM review, and selection evaluation related to ${category} / ${subcategory}.`, 'Specific end-use applications are not provided in the current materials; verify them against the manufacturer documentation and the buyer design requirements.'], faq, keywords };
};

export const CHIPS32 = Object.fromEntries(raw.map((r) => [r[0], toPart(r)]));
export const CHIPS32_RAW_COUNT = raw.length;
export const CHIPS32_MODELS = [...new Set(raw.map((r) => r[0]))];
export { safeId };
