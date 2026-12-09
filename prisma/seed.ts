import {
  PrismaClient,
  ProgramType,
  TrainingMethod,
} from "@prisma/client";

const prisma = new PrismaClient();

type SeedModuleGroup = {
  group: "DASAR" | "INTI" | "PENUNJANG";
  label: string;
  items: string[];
};

type SeedSchedule = {
  startDate: string;
  endDate: string;
  dateLabel: string;
  shortDateLabel: string;
  locationDetail: string;
  quotaTotal: number;
  quotaRemaining: number;
};

type SeedTestimonial = {
  alumniName: string;
  roleCompany: string;
  rating: number;
  comment: string;
};

type SeedCourse = {
  slug: string;
  title: string;
  fullTitle: string;
  type: ProgramType;
  category: "K3 Konstruksi" | "K3 Umum" | "K3 Listrik" | "Lingkungan & ISO";
  method: TrainingMethod;
  methodDetail: string;
  certType: "Kemnaker RI" | "BNSP" | "Non-Sertifikasi";
  location: "Yogyakarta" | "Jakarta" | "Surabaya" | "Balikpapan" | "Online via Zoom";
  badgeText: string;
  description: string;
  imageUrl: string;
  popularityScore: number;
  moduleGroups: SeedModuleGroup[];
  requirements: string[];
  facilities: string[];
  trainingMethods: string[];
  schedules: SeedSchedule[];
  testimonials?: SeedTestimonial[];
};

const UNSPLASH_IMAGES = {
  heightConstruction:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  safetyEngineer:
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
  forkliftWarehouse:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
  firstAidMedical:
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
  electricalPanel:
    "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
  corporateTraining:
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  fireSafety:
    "https://images.unsplash.com/photo-1599708153386-62bf3f035c78?auto=format&fit=crop&w=1200&q=80",
  craneIndustrial:
    "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80",
  scaffoldingSite:
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
  industrialPlant:
    "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=1200&q=80",
  officeMeeting:
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
  miningSafety:
    "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80",
  factoryControl:
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
  environmentalLab:
    "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80",
  defensiveDriving:
    "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
  ergonomicOffice:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
};

function buildStandardModules(
  dasar: string[],
  inti: string[],
  penunjang: string[]
): SeedModuleGroup[] {
  return [
    { group: "DASAR", label: "Kelompok Dasar", items: dasar },
    { group: "INTI", label: "Kelompok Inti", items: inti },
    { group: "PENUNJANG", label: "Kelompok Penunjang", items: penunjang },
  ];
}

const DEFAULT_REQUIREMENTS_KEMNAKER = [
  "Pendidikan minimal SMA/SMK sederajat (atau sesuai ketentuan Permenaker terkait)",
  "Fotokopi KTP dan ijazah terakhir yang masih berlaku",
  "Surat keterangan sehat dari dokter / klinik fasilitas kesehatan",
  "Pas foto berwarna latar merah ukuran 3x4 dan 4x6 (softcopy)",
  "Surat rekomendasi atau penugasan dari perusahaan (untuk delegasi korporat)",
];

const DEFAULT_REQUIREMENTS_NON_CERT = [
  "Terbuka untuk praktisi HSE, supervisor operasional, HRD, teknisi, maupun mahasiswa tingkat akhir",
  "Membawa laptop atau perangkat yang terhubung internet stabil (khusus kelas Online/Hybrid)",
  "Mengisi formulir pendaftaran dan konfirmasi kehadiran sebelum hari pelaksanaan",
];

const DEFAULT_FACILITIES_CERT = [
  "Sertifikat Resmi & Lisensi / Kartu Kewenangan K3 (Kemnaker RI / BNSP)",
  "Modul pelatihan digital & cetak sesuai kurikulum resmi terbaru",
  "Training kit eksklusif FRESH Consultant (tas, blocknote, pulpen, lanyard)",
  "Pendampingan ujian teori, praktik lapangan, dan penyusunan laporan",
  "Coffee break & makan siang selama sesi tatap muka / praktik lapangan",
  "Akses grup alumni & konsultasi pasca pelatihan bersama praktisi PJK3",
];

const DEFAULT_FACILITIES_NON_CERT = [
  "E-Certificate & Sertifikat Cetak dari PT FRESH GALANG MANDIRI (PJK3 Resmi)",
  "Softcopy materi presentasi, template form K3 (JSA/HIRADC/Checklist), dan studi kasus",
  "Sesi diskusi interaktif & bedah kasus lapangan bersama trainer senior tersertifikasi",
  "Dokumentasi kegiatan dan laporan evaluasi peserta (untuk kebutuhan HRD perusahaan)",
];

const coursesData: SeedCourse[] = [
  // =========================================================================
  // 16 PROGRAM SERTIFIKASI (Halaman 1: 12 item, Halaman 2: 4 item)
  // =========================================================================
  {
    slug: "pembinaan-sertifikasi-tkbt-tingkat-2",
    title: "TKBT Tingkat 2 (Tenaga Kerja Bangunan Tinggi)",
    fullTitle:
      "Pembinaan dan Sertifikasi Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat 2 by KEMNAKER RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Konstruksi",
    method: TrainingMethod.HYBRID,
    methodDetail: "Hybrid (Teori Online + Praktik Lapangan)",
    certType: "Kemnaker RI",
    location: "Yogyakarta",
    badgeText: "Terakreditasi Kemnaker RI • Sertifikat & Lisensi Resmi",
    description:
      "Program pembinaan resmi Kemnaker RI yang dirancang khusus bagi pekerja konstruksi, teknisi telekomunikasi, dan tim pemeliharaan gedung yang bekerja pada ketinggian menggunakan lantai kerja tetap maupun bergerak. Peserta dibekali kompetensi inspeksi APD jatuh, sistem penahan jatuh (fall arrest), prosedur penyelamatan darurat, serta penerapan Permenaker No. 9 Tahun 2016.",
    imageUrl: UNSPLASH_IMAGES.heightConstruction,
    popularityScore: 99,
    moduleGroups: buildStandardModules(
      [
        "Kebijakan dan Peraturan Perundang-undangan K3 Pekerjaan pada Ketinggian (Permenaker No. 9/2016)",
        "Prinsip Dasar Identifikasi Bahaya dan Penilaian Risiko Bekerja di Ketinggian",
      ],
      [
        "Karakteristik Lantai Kerja Tetap, Lantai Kerja Sementara, dan Akses Tangga Aman",
        "Pemilihan, Inspeksi, dan Penggunaan Full Body Harness, Lanyard, serta Fall Arrester",
        "Teknik Pemasangan Anchor Point, Lifeline Horizontal/Vertikal, dan Faktor Jatuh (Fall Factor)",
        "Prosedur Kerja Aman, Pengendalian Benda Jatuh, dan Pencegahan Suspension Trauma",
        "Simulasi Tanggap Darurat dan Teknik Evakuasi Korban di Ketinggian",
      ],
      [
        "Praktik Lapangan Pemasangan APD Jatuh & Pengujian Peralatan",
        "Ujian Teori Berbasis Sistem Teman K3 & Evaluasi Praktik oleh Penguji Kemnaker RI",
      ]
    ),
    requirements: [
      "Pendidikan minimal SLTP / SMA / SMK sederajat",
      "Berbadan sehat jasmani & rohani serta tidak memiliki fobia ketinggian (surat dokter)",
      "Usia minimal 18 tahun saat mendaftar pembinaan",
      "Melampirkan scan KTP, ijazah terakhir, dan pas foto latar merah",
      "Menggunakan pakaian kerja dan sepatu safety saat sesi praktik lapangan",
    ],
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Pemaparan materi teori interaktif oleh instruktur PJK3 & pengawas Kemnaker RI",
      "Studi kasus kecelakaan kerja konstruksi bangunan tinggi di Indonesia",
      "Praktik langsung pemakaian full body harness, anchor system, dan rescue drill di tower training",
      "Evaluasi teori & ujian praktik sertifikasi resmi",
    ],
    schedules: [
      {
        startDate: "2027-01-12T08:00:00.000Z",
        endDate: "2027-01-15T17:00:00.000Z",
        dateLabel: "12 - 15 Januari 2027",
        shortDateLabel: "12 Januari 2027",
        locationDetail: "Yogyakarta (Training Center FGM & Tower Praktik)",
        quotaTotal: 20,
        quotaRemaining: 7,
      },
      {
        startDate: "2027-02-09T08:00:00.000Z",
        endDate: "2027-02-12T17:00:00.000Z",
        dateLabel: "9 - 12 Februari 2027",
        shortDateLabel: "9 Februari 2027",
        locationDetail: "Yogyakarta (Training Center FGM & Tower Praktik)",
        quotaTotal: 20,
        quotaRemaining: 14,
      },
      {
        startDate: "2027-03-16T08:00:00.000Z",
        endDate: "2027-03-19T17:00:00.000Z",
        dateLabel: "16 - 19 Maret 2027",
        shortDateLabel: "16 Maret 2027",
        locationDetail: "Jakarta (Training Center Mitra FGM)",
        quotaTotal: 25,
        quotaRemaining: 18,
      },
    ],
    testimonials: [
      {
        alumniName: "Budi Santoso, S.T.",
        roleCompany: "HSE Coordinator — PT Wijaya Karya Bangunan Gedung",
        rating: 5,
        comment:
          "Sesi praktik lapangan sangat realistis dan instruktur dari FRESH Consultant menguasai regulasi Permenaker 9/2016 secara mendalam. Proses penerbitan lisensi Kemnaker juga dibantu sampai tuntas.",
      },
      {
        alumniName: "Rizky Pratama",
        roleCompany: "Site Supervisor — PT Tower Bersama Infrastructure",
        rating: 5,
        comment:
          "Alat praktik full body harness dan anchor point sangat lengkap serta terkalibrasi. Tim teknisi lapangan kami jadi jauh lebih disiplin dalam inspeksi sebelum naik struktur.",
      },
      {
        alumniName: "Dwi Lestari",
        roleCompany: "HRD Training Specialist — PT Adhi Persada Properti",
        rating: 5,
        comment:
          "Koordinasi pendaftaran peserta korporat sangat cepat dan transparan. Laporan kelulusan serta dokumen administrasi sertifikasi diterima tepat waktu.",
      },
    ],
  },
  {
    slug: "pelatihan-ahli-k3-umum-kemnaker-ri",
    title: "Pelatihan Ahli K3 Umum Kemnaker RI",
    fullTitle: "Pembinaan dan Sertifikasi Calon Ahli K3 Umum (AK3U) Resmi Kemnaker RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.ONLINE,
    methodDetail: "Online Live Interaktif via Zoom + PKL Virtual",
    certType: "Kemnaker RI",
    location: "Online via Zoom",
    badgeText: "Terakreditasi Kemnaker RI • SKP & Kartu Kewenangan",
    description:
      "Program pembinaan unggulan selama 12 hari kerja untuk mencetak calon Ahli K3 Umum yang kompeten dalam mengawasi penerapan UU No. 1 Tahun 1970, menyusun program P2K3, melakukan inspeksi lapangan, dan memimpin sistem manajemen K3 di perusahaan.",
    imageUrl: UNSPLASH_IMAGES.safetyEngineer,
    popularityScore: 98,
    moduleGroups: buildStandardModules(
      [
        "Kebijakan Nasional K3 dan UU No. 1 Tahun 1970 tentang Keselamatan Kerja",
        "Kelembagaan, Keahlian K3, dan Peran Panitia Pembina K3 (P2K3)",
      ],
      [
        "Pengawasan Norma K3 Pesawat Uap, Bejana Tekan, dan Pesawat Angkat Angkut",
        "Pengawasan Norma K3 Listrik, Penanggulangan Kebakaran, dan Konstruksi Bangunan",
        "Pengawasan Norma Kesehatan Kerja, Lingkungan Kerja, dan Bahan Berbahaya",
        "Sistem Manajemen K3 (SMK3 PP No. 50/2012) & Audit Internal K3",
        "Manajemen Risiko K3, Statistik Kecelakaan Kerja, dan Pelaporan Insiden",
      ],
      [
        "Praktik Kerja Lapangan (PKL) Observasi Penerapan K3 Perusahaan",
        "Seminar Laporan PKL & Ujian Sertifikasi Calon Ahli K3 Umum Kemnaker RI",
      ]
    ),
    requirements: [
      "Pendidikan minimal D3 / S1 dari semua jurusan",
      "Melampirkan scan ijazah terakhir, KTP, CV, dan pas foto latar merah",
      "Memiliki laptop dengan kamera aktif dan koneksi internet stabil untuk sesi Zoom",
      "Surat keterangan bekerja (untuk penerbitan SKP & Kartu Kewenangan)",
    ],
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Pembelajaran daring live bersama praktisi senior dan narasumber Kemnaker RI",
      "Diskusi kelompok, studi kasus audit SMK3, dan simulasi rapat P2K3",
      "Praktik Kerja Lapangan (PKL) terpandu dan presentasi laporan hasil observasi",
    ],
    schedules: [
      {
        startDate: "2027-01-18T08:00:00.000Z",
        endDate: "2027-01-30T17:00:00.000Z",
        dateLabel: "18 - 30 Januari 2027",
        shortDateLabel: "18 Januari 2027",
        locationDetail: "Online via Zoom (Live Interactive Class)",
        quotaTotal: 30,
        quotaRemaining: 11,
      },
      {
        startDate: "2027-02-15T08:00:00.000Z",
        endDate: "2027-02-27T17:00:00.000Z",
        dateLabel: "15 - 27 Februari 2027",
        shortDateLabel: "15 Februari 2027",
        locationDetail: "Online via Zoom (Live Interactive Class)",
        quotaTotal: 30,
        quotaRemaining: 21,
      },
    ],
    testimonials: [
      {
        alumniName: "Andi Kurniawan",
        roleCompany: "HSE Officer — PT Indofood CBP Sukses Makmur",
        rating: 5,
        comment:
          "Materi sangat terstruktur dari dasar regulasi hingga penyusunan laporan PKL. Mentor sangat responsif membantu persiapan ujian Teman K3.",
      },
      {
        alumniName: "Siti Rahmawati",
        roleCompany: "Fresh Graduate Teknik Industri — Alumni Batch 42",
        rating: 5,
        comment:
          "Sertifikat AK3U dari FRESH Consultant langsung membantu saya diterima sebagai Junior HSE Engineer di perusahaan manufaktur.",
      },
    ],
  },
  {
    slug: "sertifikasi-operator-forklift-kelas-2",
    title: "Sertifikasi Operator Forklift Kelas II",
    fullTitle: "Pembinaan dan Sertifikasi Operator Forklift Kelas II (Kapasitas s.d. 15 Ton) Kemnaker RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Konstruksi",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Tatap Muka + Praktik Unit Forklift",
    certType: "Kemnaker RI",
    location: "Surabaya",
    badgeText: "Terakreditasi Kemnaker RI • SIO Forklift Kelas II",
    description:
      "Pelatihan resmi untuk operator pesawat angkat dan angkut (Forklift kapasitas sampai dengan 15 ton) guna memperoleh Lisensi K3 / SIO Kemnaker RI sesuai Permenaker No. 8 Tahun 2020.",
    imageUrl: UNSPLASH_IMAGES.forkliftWarehouse,
    popularityScore: 95,
    moduleGroups: buildStandardModules(
      [
        "Kebijakan K3 dan Peraturan Perundang-undangan Pesawat Angkat dan Angkut (Permenaker No. 8/2020)",
        "Dasar-dasar Keselamatan Kerja Operasional Gudang & Area Bongkar Muat",
      ],
      [
        "Pengetahuan Mesin, Sistem Hidrolik, Transmisi, dan Komponen Utama Forklift",
        "Membaca Load Chart, Pusat Gravitasi, dan Stabilitas Pengangkatan Beban",
        "Pemeriksaan Harian (P2H) dan Perawatan Preventif Unit Forklift",
        "Teknik Pengoperasian Aman di Area Sempit, Tanjakan, dan Penumpukan Rak",
      ],
      [
        "Praktik Manuver, Pengangkatan, dan Stacking Beban pada Unit Forklift",
        "Ujian Teori & Evaluasi Praktik Penerbitan SIO Kemnaker RI",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_KEMNAKER,
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Teori kelas mengenai stabilitas beban dan regulasi Permenaker 8/2020",
      "Inspeksi P2H langsung pada unit forklift diesel dan elektrik",
      "Uji praktik manuver lapangan dengan skenario beban nyata",
    ],
    schedules: [
      {
        startDate: "2027-01-20T08:00:00.000Z",
        endDate: "2027-01-22T17:00:00.000Z",
        dateLabel: "20 - 22 Januari 2027",
        shortDateLabel: "20 Januari 2027",
        locationDetail: "Surabaya (Industrial Training Yard Rungkut)",
        quotaTotal: 20,
        quotaRemaining: 8,
      },
      {
        startDate: "2027-03-03T08:00:00.000Z",
        endDate: "2027-03-05T17:00:00.000Z",
        dateLabel: "3 - 5 Maret 2027",
        shortDateLabel: "3 Maret 2027",
        locationDetail: "Surabaya (Industrial Training Yard Rungkut)",
        quotaTotal: 20,
        quotaRemaining: 16,
      },
    ],
    testimonials: [
      {
        alumniName: "Hendra Wijaya",
        roleCompany: "Warehouse Supervisor — PT Unilever Oleochemical",
        rating: 5,
        comment:
          "Operator kami jadi paham betul soal load chart dan pengecekan P2H harian sebelum menyalakan unit. Sangat direkomendasikan untuk tim logistik.",
      },
    ],
  },
  {
    slug: "pembinaan-petugas-p3k-di-tempat-kerja",
    title: "Pembinaan Petugas P3K di Tempat Kerja",
    fullTitle: "Pembinaan dan Sertifikasi Petugas Pertolongan Pertama Pada Kecelakaan (P3K) Kemnaker RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.HYBRID,
    methodDetail: "Hybrid (Teori Online + Praktik CPR & Balut Bidai)",
    certType: "Kemnaker RI",
    location: "Jakarta",
    badgeText: "Terakreditasi Kemnaker RI • Lisensi Petugas P3K",
    description:
      "Program pembinaan resmi sesuai Permenakertrans No. PER.15/MEN/VIII/2008 untuk membekali karyawan dengan keterampilan pertolongan pertama gawat darurat, resusitasi jantung paru (RJP/CPR), penanganan perdarahan, luka bakar, hingga evakuasi korban kecelakaan kerja.",
    imageUrl: UNSPLASH_IMAGES.firstAidMedical,
    popularityScore: 94,
    moduleGroups: buildStandardModules(
      [
        "Dasar-dasar Kesehatan Kerja dan Peraturan P3K di Tempat Kerja (Permenakertrans 15/2008)",
        "Anatomi dan Fisiologi Dasar Tubuh Manusia dalam Kondisi Darurat",
      ],
      [
        "Bantuan Hidup Dasar (BHD), Teknik RJP/CPR, dan Penggunaan AED",
        "Penanganan Gangguan Pernapasan, Tersedak, Syok, dan Pingsan di Area Kerja",
        "Penanganan Perdarahan, Luka Bakar, Keracunan Bahan Kimia, dan Patah Tulang (Balut Bidai)",
        "Manajemen Kotak P3K Standar A/B/C dan Teknik Evakuasi serta Transportasi Korban",
      ],
      [
        "Simulasi Praktik CPR pada Manekin & Teknik Pembalutan/Pembidaian",
        "Ujian Teori & Evaluasi Praktik Sertifikasi Petugas P3K Kemnaker RI",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_KEMNAKER,
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Pemaparan medis praktis oleh dokter perusahaan & instruktur P3K bersertifikat",
      "Hands-on praktik CPR menggunakan manekin dewasa serta AED trainer",
      "Roleplay skenario darurat kecelakaan kerja dan evakuasi tandu",
    ],
    schedules: [
      {
        startDate: "2027-01-25T08:00:00.000Z",
        endDate: "2027-01-27T17:00:00.000Z",
        dateLabel: "25 - 27 Januari 2027",
        shortDateLabel: "25 Januari 2027",
        locationDetail: "Jakarta Selatan (Training Center Kuningan)",
        quotaTotal: 25,
        quotaRemaining: 9,
      },
      {
        startDate: "2027-02-22T08:00:00.000Z",
        endDate: "2027-02-24T17:00:00.000Z",
        dateLabel: "22 - 24 Februari 2027",
        shortDateLabel: "22 Februari 2027",
        locationDetail: "Jakarta Selatan (Training Center Kuningan)",
        quotaTotal: 25,
        quotaRemaining: 19,
      },
    ],
  },
  {
    slug: "sertifikasi-teknisi-k3-listrik-kemnaker",
    title: "Teknisi K3 Listrik Kemnaker RI",
    fullTitle: "Pembinaan dan Sertifikasi Teknisi K3 Listrik Resmi Kemnaker RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Listrik",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Tatap Muka + Praktik Panel & Grounding",
    certType: "Kemnaker RI",
    location: "Yogyakarta",
    badgeText: "Terakreditasi Kemnaker RI • Lisensi Teknisi K3 Listrik",
    description:
      "Program pembinaan resmi Permenaker No. 12 Tahun 2015 bagi teknisi pemeliharaan dan instalasi listrik gedung maupun pabrik agar mampu mencegah kecelakaan tersengat listrik, hubungan singkat, dan kebakaran akibat listrik.",
    imageUrl: UNSPLASH_IMAGES.electricalPanel,
    popularityScore: 93,
    moduleGroups: buildStandardModules(
      [
        "Kebijakan K3 Listrik dan Permenaker No. 12 Tahun 2015 jo. No. 33 Tahun 2015",
        "Persyaratan Umum Instalasi Listrik (PUIL) dan Standar Proteksi Kelistrikan",
      ],
      [
        "Identifikasi Bahaya Kejut Listrik, Arc Flash, dan Klasifikasi Area Berbahaya",
        "Sistem Pembumian (Grounding), Proteksi Petir, dan Pengukuran Tahanan Isolasi",
        "Prosedur Lock Out Tag Out (LOTO) dan Pengujian Panel Distribusi Tegangan Rendah",
        "Pertolongan Pertama Korban Tersengat Listrik & Penanggulangan Kebakaran Listrik",
      ],
      [
        "Praktik Pengukuran Earth Tester, Insulation Tester, dan Inspeksi Panel",
        "Ujian Teori & Evaluasi Praktik Teknisi K3 Listrik",
      ]
    ),
    requirements: [
      "Pendidikan minimal SMK Teknik Listrik / D3 Elektro atau berpengalaman di bidang kelistrikan minimal 2 tahun",
      "Scan KTP, ijazah terakhir, surat keterangan sehat, dan pas foto latar merah",
      "Surat keterangan kerja dari perusahaan",
    ],
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Pembahasan mendalam PUIL dan standar keselamatan instalasi listrik industri",
      "Praktik lapangan pengukuran tahanan pembumian dan inspeksi panel listrik",
      "Evaluasi studi kasus kegagalan proteksi listrik",
    ],
    schedules: [
      {
        startDate: "2027-02-01T08:00:00.000Z",
        endDate: "2027-02-06T17:00:00.000Z",
        dateLabel: "1 - 6 Februari 2027",
        shortDateLabel: "1 Februari 2027",
        locationDetail: "Yogyakarta (Training Center FGM)",
        quotaTotal: 20,
        quotaRemaining: 10,
      },
      {
        startDate: "2027-03-08T08:00:00.000Z",
        endDate: "2027-03-13T17:00:00.000Z",
        dateLabel: "8 - 13 Maret 2027",
        shortDateLabel: "8 Maret 2027",
        locationDetail: "Yogyakarta (Training Center FGM)",
        quotaTotal: 20,
        quotaRemaining: 15,
      },
    ],
  },
  {
    slug: "pelatihan-auditor-smk3-kemnaker-ri",
    title: "Auditor SMK3 Kemnaker RI",
    fullTitle: "Pembinaan dan Sertifikasi Auditor Sistem Manajemen K3 (SMK3) PP 50/2012",
    type: ProgramType.SERTIFIKASI,
    category: "Lingkungan & ISO",
    method: TrainingMethod.ONLINE,
    methodDetail: "Online Live Interaktif via Zoom",
    certType: "Kemnaker RI",
    location: "Online via Zoom",
    badgeText: "Terakreditasi Kemnaker RI • Sertifikat Auditor SMK3",
    description:
      "Pelatihan khusus bagi Ahli K3 dan praktisi HSE untuk menguasai teknik perencanaan, pelaksanaan, verifikasi 166 kriteria audit, serta penyusunan laporan Audit SMK3 berdasarkan PP No. 50 Tahun 2012.",
    imageUrl: UNSPLASH_IMAGES.corporateTraining,
    popularityScore: 92,
    moduleGroups: buildStandardModules(
      [
        "Kebijakan Penerapan SMK3 dan Peraturan Pemerintah No. 50 Tahun 2012",
        "Prinsip, Etika, dan Kompetensi Auditor Sistem Manajemen K3",
      ],
      [
        "Bedah 5 Prinsip, 12 Elemen, dan 166 Kriteria Audit SMK3 (Tingkat Awal, Transisi, Lanjutan)",
        "Penyusunan Audit Plan, Checklist Audit, dan Teknik Wawancara Bukti Objektif",
        "Klasifikasi Temuan Ketidaksesuaian (Kritikal, Mayor, Minor) & Verifikasi Tindakan Perbaikan",
      ],
      [
        "Simulasi Roleplay Opening Meeting, Audit Lapangan Virtual, dan Closing Meeting",
        "Ujian Akhir & Evaluasi Penyusunan Laporan Audit SMK3",
      ]
    ),
    requirements: [
      "Minimal D3/S1 dan diutamakan telah memiliki sertifikat Ahli K3 Umum",
      "Scan KTP, ijazah terakhir, sertifikat AK3U (jika ada), dan pas foto latar merah",
    ],
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Workshop bedah klausul PP 50/2012 dan studi kasus temuan audit nyata",
      "Simulasi audit interaktif berkelompok",
      "Review laporan audit langsung oleh Lead Auditor SMK3",
    ],
    schedules: [
      {
        startDate: "2027-02-08T08:00:00.000Z",
        endDate: "2027-02-11T17:00:00.000Z",
        dateLabel: "8 - 11 Februari 2027",
        shortDateLabel: "8 Februari 2027",
        locationDetail: "Online via Zoom (Live Interactive Class)",
        quotaTotal: 25,
        quotaRemaining: 13,
      },
      {
        startDate: "2027-03-22T08:00:00.000Z",
        endDate: "2027-03-25T17:00:00.000Z",
        dateLabel: "22 - 25 Maret 2027",
        shortDateLabel: "22 Maret 2027",
        locationDetail: "Online via Zoom (Live Interactive Class)",
        quotaTotal: 25,
        quotaRemaining: 20,
      },
    ],
  },
  {
    slug: "sertifikasi-ahli-k3-konstruksi-muda",
    title: "Ahli Muda K3 Konstruksi Kemnaker RI",
    fullTitle: "Pembinaan dan Sertifikasi Ahli Muda K3 Konstruksi by KEMNAKER RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Konstruksi",
    method: TrainingMethod.HYBRID,
    methodDetail: "Hybrid (Teori Online + Kunjungan Proyek Konstruksi)",
    certType: "Kemnaker RI",
    location: "Jakarta",
    badgeText: "Terakreditasi Kemnaker RI • Sertifikat & SKP Konstruksi",
    description:
      "Program sertifikasi wajib bagi tenaga teknik dan HSE proyek infrastruktur, gedung bertingkat, serta EPC guna memastikan pengendalian risiko konstruksi sejak tahap perencanaan hingga serah terima proyek.",
    imageUrl: UNSPLASH_IMAGES.scaffoldingSite,
    popularityScore: 91,
    moduleGroups: buildStandardModules(
      [
        "Undang-undang Jasa Konstruksi & Peraturan K3 Konstruksi Bangunan (Permenaker 01/1980)",
        "Pengetahuan Dasar Pekerjaan Sipil, Struktur, dan Mekanikal Elektrikal Proyek",
      ],
      [
        "Identifikasi Bahaya Pekerjaan Galian, Pondasi, Beton, Baja, dan Pembongkaran",
        "K3 Perancah (Scaffolding), Tangga Kerja, dan Alat Berat Proyek Konstruksi",
        "Penyusunan Rencana Keselamatan Konstruksi (RKK) dan Sistem Izin Kerja (PTW)",
      ],
      [
        "Observasi Lapangan Proyek Konstruksi & Penyusunan Laporan K3 Proyek",
        "Ujian Teori dan Seminar Evaluasi Kemnaker RI",
      ]
    ),
    requirements: [
      "Pendidikan minimal D3/S1 Teknik Sipil, Arsitektur, Mesin, atau bidang teknik terkait",
      "Scan KTP, ijazah terakhir, CV, dan pas foto berwarna latar merah",
    ],
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Pemaparan materi teknis bersama praktisi K3 proyek BUMN & pengawas Kemnaker",
      "Workshop penyusunan dokumen RKK dan HIRADC konstruksi",
      "Kunjungan observasi keselamatan proyek lapangan",
    ],
    schedules: [
      {
        startDate: "2027-02-02T08:00:00.000Z",
        endDate: "2027-02-06T17:00:00.000Z",
        dateLabel: "2 - 6 Februari 2027",
        shortDateLabel: "2 Februari 2027",
        locationDetail: "Jakarta (Training Center MT Haryono)",
        quotaTotal: 25,
        quotaRemaining: 12,
      },
      {
        startDate: "2027-04-05T08:00:00.000Z",
        endDate: "2027-04-09T17:00:00.000Z",
        dateLabel: "5 - 9 April 2027",
        shortDateLabel: "5 April 2027",
        locationDetail: "Jakarta (Training Center MT Haryono)",
        quotaTotal: 25,
        quotaRemaining: 22,
      },
    ],
  },
  {
    slug: "sertifikasi-petugas-peran-kebakaran-kelas-d",
    title: "Petugas Peran Kebakaran (Damkar) Kelas D",
    fullTitle: "Pembinaan dan Sertifikasi Petugas Peran Kebakaran Kelas D Kemnaker RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Tatap Muka + Simulasi Pemadaman Api Nyata",
    certType: "Kemnaker RI",
    location: "Balikpapan",
    badgeText: "Terakreditasi Kemnaker RI • Lisensi Damkar Kelas D",
    description:
      "Pembinaan wajib sesuai Kepmenaker No. KEP.186/MEN/1999 bagi tim tanggap darurat gedung dan industri untuk menguasai teori segitiga api, inspeksi APAR/hydrant, serta teknik pemadaman awal kebakaran.",
    imageUrl: UNSPLASH_IMAGES.fireSafety,
    popularityScore: 90,
    moduleGroups: buildStandardModules(
      [
        "Norma K3 Penanggulangan Kebakaran di Tempat Kerja (Kepmenaker 186/1999)",
        "Teori Api, Anatomi Kebakaran, dan Klasifikasi Kelas Kebakaran (A, B, C, D)",
      ],
      [
        "Sistem Proteksi Kebakaran Aktif dan Pasif (APAR, Hydrant, Sprinkler, Fire Alarm)",
        "Prosedur Inspeksi, Pemeliharaan, dan Penempatan APAR Sesuai Permenaker 04/1980",
        "Organisasi Tanggap Darurat Kebakaran dan Prosedur Evakuasi Penghuni Gedung",
      ],
      [
        "Praktik Pemadaman Api Tradisional (Karung Basah) dan APAR (CO2, Powder, Foam)",
        "Evaluasi Praktik Lapangan & Ujian Sertifikasi Kemnaker RI",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_KEMNAKER,
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Materi kelas interaktif oleh instruktur penanggulangan kebakaran berpengalaman",
      "Simulasi live fire ground menggunakan APAR dan selang hydrant",
      "Latihan koordinasi evakuasi keadaan darurat",
    ],
    schedules: [
      {
        startDate: "2027-01-27T08:00:00.000Z",
        endDate: "2027-01-29T17:00:00.000Z",
        dateLabel: "27 - 29 Januari 2027",
        shortDateLabel: "27 Januari 2027",
        locationDetail: "Balikpapan (Fire Training Ground Kariangau)",
        quotaTotal: 25,
        quotaRemaining: 9,
      },
      {
        startDate: "2027-03-10T08:00:00.000Z",
        endDate: "2027-03-12T17:00:00.000Z",
        dateLabel: "10 - 12 Maret 2027",
        shortDateLabel: "10 Maret 2027",
        locationDetail: "Balikpapan (Fire Training Ground Kariangau)",
        quotaTotal: 25,
        quotaRemaining: 17,
      },
    ],
  },
  {
    slug: "sertifikasi-operator-mobile-crane-kelas-2",
    title: "Operator Mobile Crane Kelas II",
    fullTitle: "Pembinaan dan Sertifikasi Operator Mobile Crane Kelas II Kemnaker RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Konstruksi",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Tatap Muka + Praktik Unit Crane",
    certType: "Kemnaker RI",
    location: "Balikpapan",
    badgeText: "Terakreditasi Kemnaker RI • SIO Crane Kelas II",
    description:
      "Program pembinaan resmi untuk operator mobile crane kapasitas 25–100 ton di sektor konstruksi, pelabuhan, dan migas agar menguasai perencanaan pengangkatan (lifting plan), load chart, serta pengendalian outrigger aman.",
    imageUrl: UNSPLASH_IMAGES.craneIndustrial,
    popularityScore: 89,
    moduleGroups: buildStandardModules(
      [
        "Peraturan Perundang-undangan K3 Pesawat Angkat dan Angkut (Permenaker 8/2020)",
        "Dasar-dasar Keselamatan Pengangkatan Berat (Rigging & Lifting Safety)",
      ],
      [
        "Konstruksi Mobile Crane, Sistem Hidrolik, Boom, Wire Rope, dan Safety Device (LMI)",
        "Perhitungan Beban, Radius Kerja, Pembacaan Load Chart, dan Penempatan Outrigger",
        "Komunikasi Isyarat Tangan (Hand Signal) dan Radio bersama Juru Ikat (Rigger)",
      ],
      [
        "Praktik Inspeksi P2H dan Manuver Pengangkatan Beban di Lapangan",
        "Ujian Teori & Evaluasi Praktik Penerbitan SIO Kemnaker RI",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_KEMNAKER,
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Pemaparan teknis perhitungan load chart dan analisis risiko lifting",
      "Praktik operasional unit crane dengan pendampingan asesor",
      "Simulasi komunikasi operator dan rigger di area kerja",
    ],
    schedules: [
      {
        startDate: "2027-02-16T08:00:00.000Z",
        endDate: "2027-02-19T17:00:00.000Z",
        dateLabel: "16 - 19 Februari 2027",
        shortDateLabel: "16 Februari 2027",
        locationDetail: "Balikpapan (Heavy Equipment Yard)",
        quotaTotal: 15,
        quotaRemaining: 6,
      },
      {
        startDate: "2027-04-12T08:00:00.000Z",
        endDate: "2027-04-15T17:00:00.000Z",
        dateLabel: "12 - 15 April 2027",
        shortDateLabel: "12 April 2027",
        locationDetail: "Balikpapan (Heavy Equipment Yard)",
        quotaTotal: 15,
        quotaRemaining: 12,
      },
    ],
  },
  {
    slug: "sertifikasi-teknisi-perancah-scaffolding",
    title: "Teknisi Perancah (Scaffolding) Kemnaker RI",
    fullTitle: "Pembinaan dan Sertifikasi Teknisi K3 Perancah (Scaffolding) by KEMNAKER RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Konstruksi",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Tatap Muka + Praktik Bongkar Pasang Perancah",
    certType: "Kemnaker RI",
    location: "Surabaya",
    badgeText: "Terakreditasi Kemnaker RI • Lisensi Teknisi Perancah",
    description:
      "Pelatihan teknis pemasangan, pembongkaran, pemeriksaan kelayakan, dan pelabelan (scafftag) perancah tubular maupun frame sesuai standar keselamatan kerja konstruksi Kemnaker RI.",
    imageUrl: UNSPLASH_IMAGES.scaffoldingSite,
    popularityScore: 88,
    moduleGroups: buildStandardModules(
      [
        "Peraturan Perundang-undangan K3 Konstruksi & Standar Perancah",
        "Jenis-jenis Perancah, Komponen Struktur, dan Batas Beban Aman (SWL)",
      ],
      [
        "Teknik Pondasi, Base Plate, Bracing, Guardrail, dan Akses Tangga Perancah",
        "Prosedur Pemasangan dan Pembongkaran Perancah Secara Aman",
        "Inspeksi Kelayakan Perancah dan Sistem Labeling Scafftag (Hijau/Kuning/Merah)",
      ],
      [
        "Praktik Lapangan Perakitan & Inspeksi Struktur Perancah",
        "Ujian Teori & Evaluasi Praktik Teknisi Perancah",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_KEMNAKER,
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Materi kelas struktur dan stabilitas perancah industri",
      "Praktik langsung perakitan dan inspeksi perancah di yard pelatihan",
      "Ujian tertulis dan uji keterampilan pemasangan",
    ],
    schedules: [
      {
        startDate: "2027-02-03T08:00:00.000Z",
        endDate: "2027-02-06T17:00:00.000Z",
        dateLabel: "3 - 6 Februari 2027",
        shortDateLabel: "3 Februari 2027",
        locationDetail: "Surabaya (Training Yard Gresik - Surabaya)",
        quotaTotal: 20,
        quotaRemaining: 11,
      },
      {
        startDate: "2027-03-24T08:00:00.000Z",
        endDate: "2027-03-27T17:00:00.000Z",
        dateLabel: "24 - 27 Maret 2027",
        shortDateLabel: "24 Maret 2027",
        locationDetail: "Surabaya (Training Yard Gresik - Surabaya)",
        quotaTotal: 20,
        quotaRemaining: 16,
      },
    ],
  },
  {
    slug: "sertifikasi-k3-ruang-terbatas-confined-space",
    title: "Petugas K3 Ruang Terbatas (Confined Space) Madya",
    fullTitle: "Pembinaan dan Sertifikasi Petugas K3 Ruang Terbatas (Confined Space) Tingkat Madya",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.HYBRID,
    methodDetail: "Hybrid (Teori Online + Praktik Gas Detector & SCBA)",
    certType: "Kemnaker RI",
    location: "Balikpapan",
    badgeText: "Terakreditasi Kemnaker RI • Lisensi Confined Space",
    description:
      "Pelatihan khusus bagi pekerja tangki, silo, gorong-gorong, dan vessel industri untuk menguasai pengukuran gas berbahaya (O2, LEL, H2S, CO), ventilasi paksa, pemakaian SCBA, dan penyelamatan darurat ruang terbatas.",
    imageUrl: UNSPLASH_IMAGES.industrialPlant,
    popularityScore: 87,
    moduleGroups: buildStandardModules(
      [
        "Regulasi dan Pedoman K3 Bekerja di Ruang Terbatas (Kepdirjen Binwasnaker 113/2006)",
        "Karakteristik Bahaya Atmosfer, Defisiensi Oksigen, Gas Beracun, dan Bahaya Mekanik",
      ],
      [
        "Prosedur Pengukuran dan Pemantauan Gas Menggunakan Multi-Gas Detector",
        "Sistem Izin Kerja Ruang Terbatas (Confined Space Entry Permit), Isolasi, dan Purging",
        "Penggunaan Alat Bantu Pernapasan (SCBA) dan Tripod Rescue System",
      ],
      [
        "Simulasi Praktik Entry, Pemakaian SCBA, dan Evakuasi Ruang Terbatas",
        "Ujian Teori & Evaluasi Praktik Sertifikasi Kemnaker RI",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_KEMNAKER,
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Pembelajaran teori risiko atmosfer dan prosedur entry permit",
      "Hands-on kalibrasi & penggunaan gas detector serta SCBA",
      "Simulasi penyelamatan korban dari manhole terbatas",
    ],
    schedules: [
      {
        startDate: "2027-02-23T08:00:00.000Z",
        endDate: "2027-02-26T17:00:00.000Z",
        dateLabel: "23 - 26 Februari 2027",
        shortDateLabel: "23 Februari 2027",
        locationDetail: "Balikpapan (HSE Practical Center)",
        quotaTotal: 20,
        quotaRemaining: 8,
      },
      {
        startDate: "2027-04-19T08:00:00.000Z",
        endDate: "2027-04-22T17:00:00.000Z",
        dateLabel: "19 - 22 April 2027",
        shortDateLabel: "19 April 2027",
        locationDetail: "Balikpapan (HSE Practical Center)",
        quotaTotal: 20,
        quotaRemaining: 17,
      },
    ],
  },
  {
    slug: "sertifikasi-ahli-k3-listrik-kemnaker",
    title: "Ahli K3 Listrik Kemnaker RI",
    fullTitle: "Pembinaan dan Sertifikasi Calon Ahli K3 Bidang Listrik Resmi Kemnaker RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Listrik",
    method: TrainingMethod.HYBRID,
    methodDetail: "Hybrid (Teori Online + Pemeriksaan Instalasi Lapangan)",
    certType: "Kemnaker RI",
    location: "Jakarta",
    badgeText: "Terakreditasi Kemnaker RI • SKP Ahli K3 Listrik",
    description:
      "Program pembinaan komprehensif bagi insinyur elektro untuk memiliki kewenangan perencanaan, pemeriksaan, dan pengujian instalasi listrik pembangkitan, transmisi, distribusi, hingga pemanfaatan sesuai Permenaker 12/2015.",
    imageUrl: UNSPLASH_IMAGES.electricalPanel,
    popularityScore: 86,
    moduleGroups: buildStandardModules(
      [
        "Kebijakan Pengawasan Norma K3 Listrik dan Permenaker No. 12 Tahun 2015",
        "Standar Nasional & Internasional Instalasi Listrik (PUIL 2020, IEC, NFPA 70E)",
      ],
      [
        "Analisis Sistem Proteksi Arus Lebih, Hubung Singkat, dan Koordinasi Relai",
        "K3 Instalasi Penyalur Petir, Pembumian, dan Kelistrikan di Area Berbahaya (Ex-Proof)",
        "Prosedur Pemeriksaan dan Pengujian (Riksa Uji) Kelayakan Instalasi Listrik",
      ],
      [
        "Praktik Lapangan Riksa Uji Instalasi Listrik & Penyusunan Laporan Teknis",
        "Seminar Laporan & Ujian Sertifikasi Ahli K3 Listrik Kemnaker RI",
      ]
    ),
    requirements: [
      "Pendidikan minimal D3/S1 Teknik Elektro / Listrik dengan pengalaman kerja minimal 2 tahun",
      "Scan KTP, ijazah terakhir, CV, surat keterangan kerja, dan pas foto latar merah",
    ],
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Kuliah intensif dan bedah standar PUIL bersama pakar kelistrikan",
      "Praktik pengukuran thermography, earth tester, dan loop impedance",
      "Presentasi laporan hasil riksa uji lapangan",
    ],
    schedules: [
      {
        startDate: "2027-03-01T08:00:00.000Z",
        endDate: "2027-03-17T17:00:00.000Z",
        dateLabel: "1 - 17 Maret 2027",
        shortDateLabel: "1 Maret 2027",
        locationDetail: "Jakarta (Training Center Slipi & Site Visit)",
        quotaTotal: 20,
        quotaRemaining: 10,
      },
      {
        startDate: "2027-05-03T08:00:00.000Z",
        endDate: "2027-05-19T17:00:00.000Z",
        dateLabel: "3 - 19 Mei 2027",
        shortDateLabel: "3 Mei 2027",
        locationDetail: "Jakarta (Training Center Slipi & Site Visit)",
        quotaTotal: 20,
        quotaRemaining: 16,
      },
    ],
  },
  // --- HALAMAN 2 SERTIFIKASI (Item 13 s/d 16) ---
  {
    slug: "sertifikasi-pengawas-operasional-pertama-pop-bnsp",
    title: "Pengawas Operasional Pertama (POP) BNSP",
    fullTitle: "Diklat dan Uji Kompetensi Pengawas Operasional Pertama (POP) Pertambangan BNSP",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.ONLINE,
    methodDetail: "Online Pembekalan + Uji Kompetensi Asesor BNSP",
    certType: "BNSP",
    location: "Online via Zoom",
    badgeText: "Sertifikasi Resmi BNSP • Skema Pengawas Pertambangan",
    description:
      "Program diklat dan uji kompetensi resmi LSP terlisensi BNSP bagi pengawas lini depan pertambangan mineral dan batubara agar menguasai 8 unit kompetensi keselamatan pertambangan sesuai Kepmen ESDM No. 1827 K/30/MEM/2018.",
    imageUrl: UNSPLASH_IMAGES.miningSafety,
    popularityScore: 85,
    moduleGroups: buildStandardModules(
      [
        "Peraturan Perundang-undangan Keselamatan Pertambangan & Perlindungan Lingkungan",
        "Tugas dan Tanggung Jawab Pengawas Operasional Pertama (POP)",
      ],
      [
        "Pelaksanaan Pertemuan Keselamatan Pertambangan Terencana (Safety Talk)",
        "Pelaksanaan Investigasi Kecelakaan dan Identifikasi Bahaya serta Pengendalian Risiko",
        "Pelaksanaan Inspeksi Keselamatan, Analisis Keselamatan Pekerjaan (JSA), dan Izin Kerja Khusus",
      ],
      [
        "Penyusunan Portofolio & Simulasi Wawancara Asesmen Kompetensi",
        "Uji Kompetensi Resmi Bersama Asesor LSP BNSP",
      ]
    ),
    requirements: [
      "Minimal SMA/SMK dengan pengalaman pertambangan min. 5 tahun, atau D3/S1 dengan pengalaman min. 1 tahun",
      "Scan KTP, ijazah, surat keterangan bekerja di perusahaan tambang/kontraktor tambang, dan portofolio",
    ],
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Pembekalan intensif 8 unit kompetensi POP selama 3 hari",
      "Pendampingan penyusunan dokumen APL-01, APL-02, dan bukti portofolio",
      "Uji tulis dan wawancara kompetensi bersama asesor BNSP",
    ],
    schedules: [
      {
        startDate: "2027-02-10T08:00:00.000Z",
        endDate: "2027-02-13T17:00:00.000Z",
        dateLabel: "10 - 13 Februari 2027",
        shortDateLabel: "10 Februari 2027",
        locationDetail: "Online via Zoom (Pembekalan & Asesmen Jarak Jauh)",
        quotaTotal: 25,
        quotaRemaining: 14,
      },
      {
        startDate: "2027-04-07T08:00:00.000Z",
        endDate: "2027-04-10T17:00:00.000Z",
        dateLabel: "7 - 10 April 2027",
        shortDateLabel: "7 April 2027",
        locationDetail: "Online via Zoom (Pembekalan & Asesmen Jarak Jauh)",
        quotaTotal: 25,
        quotaRemaining: 20,
      },
    ],
  },
  {
    slug: "sertifikasi-operator-boiler-pesawat-uap-kelas-2",
    title: "Operator Boiler (Pesawat Uap) Kelas II",
    fullTitle: "Pembinaan dan Sertifikasi Operator Pesawat Uap (Boiler) Kelas II Kemnaker RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Listrik",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Tatap Muka + Kunjungan Unit Boiler",
    certType: "Kemnaker RI",
    location: "Surabaya",
    badgeText: "Terakreditasi Kemnaker RI • SIO Operator Boiler Kelas II",
    description:
      "Pembinaan operator ketel uap (boiler) kapasitas uap kurang dari 10 ton/jam untuk memastikan pengoperasian efisien, pengendalian kualitas air umpan, dan pencegahan risiko ledakan pesawat uap sesuai Permenaker No. 1 Tahun 1988.",
    imageUrl: UNSPLASH_IMAGES.factoryControl,
    popularityScore: 84,
    moduleGroups: buildStandardModules(
      [
        "Undang-undang Uap 1930, Peraturan Uap 1930, dan Permenaker No. 1 Tahun 1988",
        "Dasar-dasar Termodinamika, Pembakaran Bahan Bakar, dan Perpindahan Panas",
      ],
      [
        "Konstruksi Boiler Pipa Api & Pipa Air beserta Appendages (Safety Valve, Manometer, Gelas Duga)",
        "Pengolahan Air Umpan Boiler (Water Treatment) dan Pencegahan Kerak serta Korosi",
        "Prosedur Start-Up, Pengoperasian Normal, Blowdown, dan Emergency Shutdown Boiler",
      ],
      [
        "Praktik Pemeriksaan Appendages & Simulasi Pengoperasian Boiler",
        "Ujian Teori dan Evaluasi Penerbitan Lisensi Operator Boiler Kelas II",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_KEMNAKER,
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Pembahasan teknis konstruksi dan sistem pengaman ketel uap",
      "Studi kasus kecelakaan ledakan boiler dan mitigasinya",
      "Kunjungan inspeksi langsung ke ruang boiler industri",
    ],
    schedules: [
      {
        startDate: "2027-02-17T08:00:00.000Z",
        endDate: "2027-02-20T17:00:00.000Z",
        dateLabel: "17 - 20 Februari 2027",
        shortDateLabel: "17 Februari 2027",
        locationDetail: "Surabaya (Industrial Training Center)",
        quotaTotal: 20,
        quotaRemaining: 13,
      },
      {
        startDate: "2027-04-14T08:00:00.000Z",
        endDate: "2027-04-17T17:00:00.000Z",
        dateLabel: "14 - 17 April 2027",
        shortDateLabel: "14 April 2027",
        locationDetail: "Surabaya (Industrial Training Center)",
        quotaTotal: 20,
        quotaRemaining: 18,
      },
    ],
  },
  {
    slug: "sertifikasi-tkpk-tingkat-1-kemnaker",
    title: "TKPK Tingkat 1 (Akses Tali / Rope Access)",
    fullTitle: "Pembinaan dan Sertifikasi Tenaga Kerja Pada Ketinggian (TKPK) Tingkat 1 Kemnaker RI",
    type: ProgramType.SERTIFIKASI,
    category: "K3 Konstruksi",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Full Praktik Rope Access di Menara Latih",
    certType: "Kemnaker RI",
    location: "Yogyakarta",
    badgeText: "Terakreditasi Kemnaker RI • Lisensi TKPK Tingkat 1",
    description:
      "Program pembinaan intensif bagi teknisi akses tali (rope access) untuk pekerjaan pembersihan fasad, inspeksi menara, serta pemeliharaan struktur tinggi menggunakan sistem tali ganda sesuai Permenaker No. 9 Tahun 2016.",
    imageUrl: UNSPLASH_IMAGES.heightConstruction,
    popularityScore: 83,
    moduleGroups: buildStandardModules(
      [
        "Regulasi K3 Pekerjaan pada Ketinggian dan Prinsip Sistem Akses Tali Ganda",
        "Pengenalan Peralatan Rope Access (Ascender, Descender, Backup Device, Kernmantle Rope)",
      ],
      [
        "Pembuatan Simpul Kerja Standar, Rigging Dasar, dan Sistem Anchor Redundant",
        "Teknik Manuver Naik (Ascending), Turun (Descending), Pindah Lintasan, dan Melewati Deviasi",
        "Prosedur Penyelamatan Rekan Kerja (Rescue) pada Lintasan Tali Vertikal",
      ],
      [
        "Praktik Intensif 4 Hari di Menara Latih Rope Access FGM",
        "Ujian Praktik & Evaluasi Teori Sertifikasi TKPK Tingkat 1 Kemnaker RI",
      ]
    ),
    requirements: [
      "Pendidikan minimal SMA/SMK sederajat dan sehat jasmani (tidak takut ketinggian)",
      "Surat keterangan sehat dokter, scan KTP, ijazah terakhir, dan pas foto latar merah",
    ],
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "20% teori keselamatan dan standar peralatan EN/UIAA",
      "80% praktik lapangan langsung dengan rasio instruktur dan peserta terjaga",
      "Evaluasi ketangkasan manuver dan penyelamatan korban",
    ],
    schedules: [
      {
        startDate: "2027-03-02T08:00:00.000Z",
        endDate: "2027-03-07T17:00:00.000Z",
        dateLabel: "2 - 7 Maret 2027",
        shortDateLabel: "2 Maret 2027",
        locationDetail: "Yogyakarta (Rope Access Tower FGM)",
        quotaTotal: 16,
        quotaRemaining: 5,
      },
      {
        startDate: "2027-04-20T08:00:00.000Z",
        endDate: "2027-04-25T17:00:00.000Z",
        dateLabel: "20 - 25 April 2027",
        shortDateLabel: "20 April 2027",
        locationDetail: "Yogyakarta (Rope Access Tower FGM)",
        quotaTotal: 16,
        quotaRemaining: 12,
      },
    ],
  },
  {
    slug: "sertifikasi-pengelolaan-limbah-b3-bnsp",
    title: "Penanggung Jawab Pengolahan Limbah B3 (BNSP)",
    fullTitle: "Pelatihan dan Uji Kompetensi Penanggung Jawab Operasional Pengolahan Limbah B3 (PLB3) BNSP",
    type: ProgramType.SERTIFIKASI,
    category: "Lingkungan & ISO",
    method: TrainingMethod.ONLINE,
    methodDetail: "Online Pelatihan + Uji Kompetensi Asesor BNSP",
    certType: "BNSP",
    location: "Online via Zoom",
    badgeText: "Sertifikasi Resmi BNSP • Skema Lingkungan KLHK",
    description:
      "Pelatihan dan sertifikasi kompetensi BNSP bagi staf lingkungan/HSE perusahaan manufaktur, rumah sakit, dan tambang agar patuh terhadap PP No. 22 Tahun 2021 serta pelaporan Festronik & PROPER KLHK.",
    imageUrl: UNSPLASH_IMAGES.environmentalLab,
    popularityScore: 82,
    moduleGroups: buildStandardModules(
      [
        "Regulasi Pengelolaan Limbah B3 (PP No. 22/2021 & PermenLHK No. 6/2021)",
        "Klasifikasi, Karakteristik, Simbol, dan Pelabelan Limbah B3",
      ],
      [
        "Tata Kelola Tempat Penyimpanan Sementara (TPS) Limbah B3 dan Neraca Limbah",
        "Pengoperasian Sistem Pelaporan Elektronik (Festronik & Siraja Limbah KLHK)",
        "Tanggap Darurat Tumpahan Bahan Berbahaya (Spill Response) dan Pengendalian Pencemaran",
      ],
      [
        "Penyusunan Dokumen Bukti Kerja & Studi Kasus Kepatuhan PROPER",
        "Uji Kompetensi Resmi Bersama Asesor LSP Lingkungan BNSP",
      ]
    ),
    requirements: [
      "Minimal SMA/SMK berpengalaman di bidang lingkungan min. 3 tahun, atau D3/S1 berpengalaman min. 1 tahun",
      "Scan KTP, ijazah terakhir, CV, surat tugas perusahaan, dan contoh dokumen kerja TPS B3",
    ],
    facilities: DEFAULT_FACILITIES_CERT,
    trainingMethods: [
      "Pembekalan teknis regulasi KLHK dan tata kelola TPS B3",
      "Simulasi pengisian neraca limbah dan pelaporan digital",
      "Uji kompetensi tulis dan wawancara bersama asesor BNSP",
    ],
    schedules: [
      {
        startDate: "2027-03-09T08:00:00.000Z",
        endDate: "2027-03-11T17:00:00.000Z",
        dateLabel: "9 - 11 Maret 2027",
        shortDateLabel: "9 Maret 2027",
        locationDetail: "Online via Zoom (Pembekalan & Asesmen)",
        quotaTotal: 25,
        quotaRemaining: 15,
      },
      {
        startDate: "2027-05-11T08:00:00.000Z",
        endDate: "2027-05-13T17:00:00.000Z",
        dateLabel: "11 - 13 Mei 2027",
        shortDateLabel: "11 Mei 2027",
        locationDetail: "Online via Zoom (Pembekalan & Asesmen)",
        quotaTotal: 25,
        quotaRemaining: 21,
      },
    ],
  },

  // =========================================================================
  // 14 PROGRAM NON-SERTIFIKASI (Halaman 1: 12 item, Halaman 2: 2 item)
  // =========================================================================
  {
    slug: "training-manajemen-risiko-k3-jsa",
    title: "Training Manajemen Risiko K3 & JSA",
    fullTitle: "Training Manajemen Risiko K3 & Penyusunan Job Safety Analysis (JSA) Praktis",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.ONLINE,
    methodDetail: "Online Live Workshop via Zoom",
    certType: "Non-Sertifikasi",
    location: "Online via Zoom",
    badgeText: "Non-Sertifikasi • E-Certificate PT FRESH GALANG MANDIRI",
    description:
      "Workshop aplikatif selama 2 hari untuk membekali supervisor, tim proyek, dan HSE officer dalam menyusun Job Safety Analysis (JSA) yang tajam, realistis, serta terintegrasi dengan matriks risiko ISO 31000 dan hierarki pengendalian bahaya.",
    imageUrl: UNSPLASH_IMAGES.officeMeeting,
    popularityScore: 95,
    moduleGroups: buildStandardModules(
      [
        "Konsep Bahaya, Risiko, Insiden, dan Hierarki Pengendalian Risiko K3",
        "Kerangka Kerja Manajemen Risiko Berbasis ISO 31000 & ISO 45001",
      ],
      [
        "Langkah Sistematis Pemecahan Tahapan Kerja dan Identifikasi Potensi Bahaya",
        "Teknik Penyusunan Form Job Safety Analysis (JSA) untuk Pekerjaan Risiko Tinggi",
        "Implementasi JSA saat Toolbox Meeting dan Evaluasi Efektivitas Pengendalian",
      ],
      [
        "Workshop Praktik Penyusunan JSA Menggunakan Studi Kasus Perusahaan Peserta",
        "Presentasi, Review Mentor, dan Umpan Balik Perbaikan Dokumen",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Pemaparan interaktif dan bedah contoh JSA industri manufaktur & konstruksi",
      "Latihan kelompok menyusun JSA dari foto/video pekerjaan nyata",
      "Sesi tanya jawab langsung dengan konsultan K3 senior",
    ],
    schedules: [
      {
        startDate: "2027-01-14T08:30:00.000Z",
        endDate: "2027-01-15T16:30:00.000Z",
        dateLabel: "14 - 15 Januari 2027",
        shortDateLabel: "14 Januari 2027",
        locationDetail: "Online via Zoom (Interactive Workshop)",
        quotaTotal: 30,
        quotaRemaining: 12,
      },
      {
        startDate: "2027-02-18T08:30:00.000Z",
        endDate: "2027-02-19T16:30:00.000Z",
        dateLabel: "18 - 19 Februari 2027",
        shortDateLabel: "18 Februari 2027",
        locationDetail: "Online via Zoom (Interactive Workshop)",
        quotaTotal: 30,
        quotaRemaining: 23,
      },
    ],
    testimonials: [
      {
        alumniName: "Fajar Nugroho",
        roleCompany: "Production Supervisor — PT Astra Otoparts",
        rating: 5,
        comment:
          "Template JSA yang diberikan sangat praktis dan langsung kami terapkan di lini produksi. Penjelasan trainer mudah dipahami bahkan bagi peserta non-HSE.",
      },
    ],
  },
  {
    slug: "basic-fire-fighting-emergency-response",
    title: "Basic Fire Fighting & Emergency Response",
    fullTitle: "Basic Fire Fighting, Simulasi APAR & Emergency Response Drill untuk Korporat",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Kelas + Praktik Pemadaman Api Langsung",
    certType: "Non-Sertifikasi",
    location: "Yogyakarta",
    badgeText: "Non-Sertifikasi • Praktik Live Fire & Evakuasi",
    description:
      "Pelatihan kesiapsiagaan kebakaran praktis bagi seluruh karyawan kantor, pabrik, hotel, dan rumah sakit untuk melatih respon cepat saat terjadi kebakaran awal serta prosedur evakuasi menuju titik kumpul aman.",
    imageUrl: UNSPLASH_IMAGES.fireSafety,
    popularityScore: 94,
    moduleGroups: buildStandardModules(
      [
        "Teori Segitiga Api, Sumber Penyalaan, dan Penyebab Utama Kebakaran di Tempat Kerja",
        "Klasifikasi Kebakaran dan Pemilihan Media Pemadam yang Tepat",
      ],
      [
        "Teknik Pengoperasian APAR Metode PASS dan Pemadaman dengan Fire Blanket",
        "Pengenalan Sistem Hydrant, Alarm Kebakaran, dan Prosedur Evakuasi Darurat",
        "Peran Tim Tanggap Darurat (ERT) dan Koordinasi di Assembly Point",
      ],
      [
        "Simulasi Praktik Pemadaman Api Nyata di Lapangan Terbuka",
        "Evaluasi Kecepatan Respon & Debriefing Keselamatan",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Sesi teori singkat & visualisasi video studi kasus kebakaran gedung",
      "Hands-on praktik pemadaman api menggunakan APAR Powder & CO2",
      "Simulasi evakuasi darurat dan headcount di titik kumpul",
    ],
    schedules: [
      {
        startDate: "2027-01-21T08:30:00.000Z",
        endDate: "2027-01-21T16:30:00.000Z",
        dateLabel: "21 Januari 2027",
        shortDateLabel: "21 Januari 2027",
        locationDetail: "Yogyakarta (Training Ground FGM)",
        quotaTotal: 30,
        quotaRemaining: 10,
      },
      {
        startDate: "2027-03-04T08:30:00.000Z",
        endDate: "2027-03-04T16:30:00.000Z",
        dateLabel: "4 Maret 2027",
        shortDateLabel: "4 Maret 2027",
        locationDetail: "Yogyakarta (Training Ground FGM)",
        quotaTotal: 30,
        quotaRemaining: 22,
      },
    ],
  },
  {
    slug: "working-at-height-awareness",
    title: "Working at Height Awareness",
    fullTitle: "Working at Height Awareness & Fall Protection System Training",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Konstruksi",
    method: TrainingMethod.HYBRID,
    methodDetail: "Hybrid (Teori Online + Demo Inspeksi APD Jatuh)",
    certType: "Non-Sertifikasi",
    location: "Jakarta",
    badgeText: "Non-Sertifikasi • Kesadaran Keselamatan Ketinggian",
    description:
      "Pelatihan penyadaran dan keterampilan dasar bekerja di ketinggian bagi teknisi gedung, kontraktor, dan pengawas lapangan guna mencegah kecelakaan jatuh dari ketinggian serta memastikan pemakaian full body harness secara benar.",
    imageUrl: UNSPLASH_IMAGES.heightConstruction,
    popularityScore: 93,
    moduleGroups: buildStandardModules(
      [
        "Statistik Kecelakaan Jatuh dari Ketinggian & Regulasi Dasar K3 Ketinggian",
        "Hierarki Pengendalian Risiko Bekerja di Ketinggian (Avoid, Prevent, Arrest)",
      ],
      [
        "Pengenalan dan Inspeksi Pra-Pakai Full Body Harness, Double Lanyard, dan Absorber",
        "Perhitungan Jarak Jatuh Bebas (Fall Clearance) dan Pemilihan Titik Tambat Aman",
        "Penggunaan Tangga Portabel dan Perancah Mobil Secara Aman",
      ],
      [
        "Demonstrasi Pemakaian Harness yang Benar & Pengecekan Cacat Peralatan",
        "Pre-Test, Post-Test, dan Diskusi Permasalahan Lapangan",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Pemaparan visual kasus nyata jatuh di proyek dan pabrik",
      "Demonstrasi langsung inspeksi webbing, buckle, dan hook carabiner",
      "Simulasi perhitungan fall clearance bersama instruktur",
    ],
    schedules: [
      {
        startDate: "2027-01-28T08:30:00.000Z",
        endDate: "2027-01-29T16:30:00.000Z",
        dateLabel: "28 - 29 Januari 2027",
        shortDateLabel: "28 Januari 2027",
        locationDetail: "Jakarta (Training Center FGM & Zoom)",
        quotaTotal: 25,
        quotaRemaining: 11,
      },
      {
        startDate: "2027-03-11T08:30:00.000Z",
        endDate: "2027-03-12T16:30:00.000Z",
        dateLabel: "11 - 12 Maret 2027",
        shortDateLabel: "11 Maret 2027",
        locationDetail: "Jakarta (Training Center FGM & Zoom)",
        quotaTotal: 25,
        quotaRemaining: 19,
      },
    ],
  },
  {
    slug: "implementasi-iso-45001-2018-k3",
    title: "Implementasi & Audit Internal ISO 45001:2018",
    fullTitle: "Training Implementasi & Audit Internal Sistem Manajemen K3 ISO 45001:2018",
    type: ProgramType.NON_SERTIFIKASI,
    category: "Lingkungan & ISO",
    method: TrainingMethod.ONLINE,
    methodDetail: "Online Live Interaktif via Zoom",
    certType: "Non-Sertifikasi",
    location: "Online via Zoom",
    badgeText: "Non-Sertifikasi • Klausul 4–10 & Panduan Audit",
    description:
      "Pelatihan komprehensif untuk memahami persyaratan standar internasional ISO 45001:2018, teknik dokumentasi sistem manajemen K3, serta pelaksanaan audit internal berbasis ISO 19011.",
    imageUrl: UNSPLASH_IMAGES.corporateTraining,
    popularityScore: 92,
    moduleGroups: buildStandardModules(
      [
        "Struktur High-Level Structure (HLS) & Prinsip PDCA dalam ISO 45001:2018",
        "Konteks Organisasi, Kepemimpinan, dan Partisipasi Pekerja (Klausul 4 & 5)",
      ],
      [
        "Perencanaan Risiko & Peluang K3, Sasaran K3, serta Kepatuhan Regulasi (Klausul 6)",
        "Dukungan, Pengendalian Operasional, dan Kesiapsiagaan Darurat (Klausul 7 & 8)",
        "Evaluasi Kinerja, Audit Internal ISO 19011, dan Peningkatan Berkelanjutan (Klausul 9 & 10)",
      ],
      [
        "Simulasi Pembuatan Audit Checklist dan Penulisan Laporan Ketidaksesuaian (NCR)",
        "Evaluasi Pemahaman & Pemberian Template Dokumentasi ISO 45001",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Bedah klausul demi klausul disertai contoh dokumen nyata",
      "Latihan identifikasi kesenjangan (gap analysis) dan studi kasus audit",
      "Diskusi integrasi ISO 45001 dengan SMK3 PP 50/2012",
    ],
    schedules: [
      {
        startDate: "2027-02-04T08:30:00.000Z",
        endDate: "2027-02-05T16:30:00.000Z",
        dateLabel: "4 - 5 Februari 2027",
        shortDateLabel: "4 Februari 2027",
        locationDetail: "Online via Zoom (Live Interactive Class)",
        quotaTotal: 30,
        quotaRemaining: 14,
      },
      {
        startDate: "2027-03-18T08:30:00.000Z",
        endDate: "2027-03-19T16:30:00.000Z",
        dateLabel: "18 - 19 Maret 2027",
        shortDateLabel: "18 Maret 2027",
        locationDetail: "Online via Zoom (Live Interactive Class)",
        quotaTotal: 30,
        quotaRemaining: 24,
      },
    ],
  },
  {
    slug: "lock-out-tag-out-loto-safety",
    title: "Lock Out Tag Out (LOTO) & Isolasi Energi",
    fullTitle: "Training Lock Out Tag Out (LOTO) & Pengendalian Energi Berbahaya Industri",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Listrik",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Kelas + Praktik Pemasangan LOTO Kit",
    certType: "Non-Sertifikasi",
    location: "Surabaya",
    badgeText: "Non-Sertifikasi • Praktik Isolasi Energi Mekanik & Listrik",
    description:
      "Pelatihan teknis pengendalian energi berbahaya (listrik, pneumatik, hidrolik, termal, dan mekanik) saat aktivitas pemeliharaan mesin agar mencegah penyalaan tak terduga (unexpected startup).",
    imageUrl: UNSPLASH_IMAGES.factoryControl,
    popularityScore: 91,
    moduleGroups: buildStandardModules(
      [
        "Pengenalan Sumber Energi Berbahaya dan Standar OSHA 29 CFR 1910.147",
        "Peran Authorized Employee, Affected Employee, dan Isolasi Kelompok (Group LOTO)",
      ],
      [
        "7 Langkah Baku Pemasangan dan Pelepasan Lock Out Tag Out (LOTO)",
        "Pemilihan Perangkat LOTO (Padlock, Hasp, Circuit Breaker Lock, Valve Lockout)",
        "Verifikasi Zero Energy State dan Prosedur Pergantian Shift Pekerjaan",
      ],
      [
        "Praktik Pemasangan LOTO pada Panel Listrik dan Katup Pipa Simulasi",
        "Audit Kepatuhan Prosedur LOTO & Post-Test",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Pemaparan studi kasus kecelakaan fatal akibat kegagalan isolasi energi",
      "Praktik hands-on perangkat LOTO kit standar industri",
      "Simulasi pengisian logbook dan group lockout box",
    ],
    schedules: [
      {
        startDate: "2027-02-11T08:30:00.000Z",
        endDate: "2027-02-12T16:30:00.000Z",
        dateLabel: "11 - 12 Februari 2027",
        shortDateLabel: "11 Februari 2027",
        locationDetail: "Surabaya (Industrial Workshop SIER)",
        quotaTotal: 25,
        quotaRemaining: 9,
      },
      {
        startDate: "2027-04-08T08:30:00.000Z",
        endDate: "2027-04-09T16:30:00.000Z",
        dateLabel: "8 - 9 April 2027",
        shortDateLabel: "8 April 2027",
        locationDetail: "Surabaya (Industrial Workshop SIER)",
        quotaTotal: 25,
        quotaRemaining: 19,
      },
    ],
  },
  {
    slug: "defensive-driving-training-ddt",
    title: "Defensive Driving Training (DDT)",
    fullTitle: "Defensive Driving Training (DDT) & Keselamatan Berkendara Armada Korporat",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Kelas + Praktik Commentary Driving",
    certType: "Non-Sertifikasi",
    location: "Balikpapan",
    badgeText: "Non-Sertifikasi • Evaluasi Praktik Mengemudi Aman",
    description:
      "Program pelatihan mengemudi defensif bagi pengemudi kendaraan operasional perusahaan (LV, 4WD, dan armada logistik) untuk menekan angka kecelakaan lalu lintas, kelelahan berkendara (fatigue), serta menguasai teknik antisipasi bahaya jalan.",
    imageUrl: UNSPLASH_IMAGES.defensiveDriving,
    popularityScore: 90,
    moduleGroups: buildStandardModules(
      [
        "Faktor Penyebab Kecelakaan Lalu Lintas & Psikologi Berkendara Defensif",
        "Inspeksi Kendaraan Pra-Perjalanan (P2H) dan Ergonomi Posisi Mengemudi",
      ],
      [
        "Teknik Jarak Aman 3 Detik, Pengelolaan Blind Spot, dan Antisipasi Kondisi Cuaca Ekstrem",
        "Manajemen Kelelahan (Fatigue Management) dan Perencanaan Perjalanan (Journey Management)",
        "Teknik Pengereman Darurat, Menyalip Aman, dan Penanganan Kendaraan di Medan Tambang/Licin",
      ],
      [
        "Praktik Lapangan Commentary Driving & Penilaian Skor Per Pengemudi",
        "Laporan Rekomendasi Kompetensi Pengemudi untuk HRD/Fleet Manager",
      ]
    ),
    requirements: [
      "Memiliki SIM A / B1 / B2 yang masih berlaku",
      "Sehat jasmani dan siap mengikuti sesi praktik berkendara",
    ],
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Sesi kelas interaktif analisis video dashcam kecelakaan jalan",
      "Praktik lapangan commentary driving dan teknik parkir aman",
      "Evaluasi individual menggunakan lembar skor DDT",
    ],
    schedules: [
      {
        startDate: "2027-02-05T08:30:00.000Z",
        endDate: "2027-02-06T16:30:00.000Z",
        dateLabel: "5 - 6 Februari 2027",
        shortDateLabel: "5 Februari 2027",
        locationDetail: "Balikpapan (Fleet Safety Track)",
        quotaTotal: 20,
        quotaRemaining: 7,
      },
      {
        startDate: "2027-03-26T08:30:00.000Z",
        endDate: "2027-03-27T16:30:00.000Z",
        dateLabel: "26 - 27 Maret 2027",
        shortDateLabel: "26 Maret 2027",
        locationDetail: "Balikpapan (Fleet Safety Track)",
        quotaTotal: 20,
        quotaRemaining: 16,
      },
    ],
  },
  {
    slug: "contractor-safety-management-system-csms",
    title: "Contractor Safety Management System (CSMS)",
    fullTitle: "Workshop Penyusunan & Evaluasi Contractor Safety Management System (CSMS)",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Konstruksi",
    method: TrainingMethod.ONLINE,
    methodDetail: "Online Live Workshop via Zoom",
    certType: "Non-Sertifikasi",
    location: "Online via Zoom",
    badgeText: "Non-Sertifikasi • Panduan Tender Migas, BUMN & EPC",
    description:
      "Pelatihan praktis menyusun dokumen prakualifikasi CSMS yang memenuhi standar tinggi perusahaan migas, tambang, dan BUMN (Pertamina, PLN, dll.), mencakup 6 siklus manajemen keselamatan kontraktor.",
    imageUrl: UNSPLASH_IMAGES.officeMeeting,
    popularityScore: 89,
    moduleGroups: buildStandardModules(
      [
        "Konsep dan Siklus 6 Tahap Contractor Safety Management System (CSMS)",
        "Penilaian Tingkat Risiko Pekerjaan (Risk Assessment) Kontraktor",
      ],
      [
        "Penyusunan Dokumen Prakualifikasi CSMS & Strategi Pemenuhan Skor Minimal",
        "Penyusunan HSE Plan Proyek, Pre-Job Activity (PJA), dan Work in Progress (WIP)",
        "Evaluasi Akhir Kinerja K3 Kontraktor (Final Evaluation)",
      ],
      [
        "Bedah Contoh Dokumen Prakualifikasi & HSE Plan Lulus Verifikasi",
        "Klinik Konsultasi Dokumen CSMS Perusahaan Peserta",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Pemaparan struktur penilaian CSMS standar SKK Migas & BUMN",
      "Simulasi skoring dokumen prakualifikasi dan HSE Plan",
      "Sesi konsultasi kendala tender proyek",
    ],
    schedules: [
      {
        startDate: "2027-02-24T08:30:00.000Z",
        endDate: "2027-02-25T16:30:00.000Z",
        dateLabel: "24 - 25 Februari 2027",
        shortDateLabel: "24 Februari 2027",
        locationDetail: "Online via Zoom (Live Workshop)",
        quotaTotal: 30,
        quotaRemaining: 15,
      },
      {
        startDate: "2027-04-15T08:30:00.000Z",
        endDate: "2027-04-16T16:30:00.000Z",
        dateLabel: "15 - 16 April 2027",
        shortDateLabel: "15 April 2027",
        locationDetail: "Online via Zoom (Live Workshop)",
        quotaTotal: 30,
        quotaRemaining: 24,
      },
    ],
  },
  {
    slug: "investigasi-kecelakaan-kerja-rca",
    title: "Investigasi Kecelakaan Kerja & RCA",
    fullTitle: "Training Teknik Investigasi Kecelakaan Kerja & Root Cause Analysis (RCA)",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.HYBRID,
    methodDetail: "Hybrid (Teori Online + Simulasi Investigasi Kasus)",
    certType: "Non-Sertifikasi",
    location: "Jakarta",
    badgeText: "Non-Sertifikasi • Metode SCAT, 5-Why & Fishbone",
    description:
      "Membekali tim P2K3, manajer operasional, dan praktisi HSE untuk menyelidiki insiden serta near-miss secara objektif tanpa budaya menyalahkan (no-blame culture), hingga merumuskan tindakan korektif yang tepat sasaran.",
    imageUrl: UNSPLASH_IMAGES.safetyEngineer,
    popularityScore: 88,
    moduleGroups: buildStandardModules(
      [
        "Teori Domino Kecelakaan (Heinrich & Frank Bird) serta Pelaporan Insiden K3",
        "Langkah Awal Pengamanan TKP dan Pengumpulan Bukti 4P (People, Parts, Position, Paper)",
      ],
      [
        "Teknik Wawancara Saksi yang Empatik, Objektif, dan Bebas Bias",
        "Analisis Akar Masalah Menggunakan 5-Why, Fishbone Diagram, dan Metode SCAT",
        "Penyusunan Laporan Investigasi & Rencana Tindakan Perbaikan/Pencegahan (CAPA)",
      ],
      [
        "Workshop Simulasi Investigasi Studi Kasus Insiden Industri Nyata",
        "Presentasi Temuan Akar Masalah & Evaluasi Trainer",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Pemaparan teknik investigasi terstruktur dan studi kasus fatalitas",
      "Simulasi wawancara saksi dan pemetaan kronologi (timeline)",
      "Latihan menyusun diagram RCA dan rekomendasi CAPA",
    ],
    schedules: [
      {
        startDate: "2027-02-18T08:30:00.000Z",
        endDate: "2027-02-19T16:30:00.000Z",
        dateLabel: "18 - 19 Februari 2027",
        shortDateLabel: "18 Februari 2027",
        locationDetail: "Jakarta (Training Center Sudirman & Zoom)",
        quotaTotal: 25,
        quotaRemaining: 13,
      },
      {
        startDate: "2027-04-22T08:30:00.000Z",
        endDate: "2027-04-23T16:30:00.000Z",
        dateLabel: "22 - 23 April 2027",
        shortDateLabel: "22 April 2027",
        locationDetail: "Jakarta (Training Center Sudirman & Zoom)",
        quotaTotal: 25,
        quotaRemaining: 20,
      },
    ],
  },
  {
    slug: "electrical-safety-awareness-arc-flash",
    title: "Electrical Safety Awareness & Arc Flash",
    fullTitle: "Training Electrical Safety Awareness & Pencegahan Bahaya Arc Flash Industri",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Listrik",
    method: TrainingMethod.ONLINE,
    methodDetail: "Online Live Interaktif via Zoom",
    certType: "Non-Sertifikasi",
    location: "Online via Zoom",
    badgeText: "Non-Sertifikasi • Referensi PUIL & NFPA 70E",
    description:
      "Pelatihan kesadaran bahaya kelistrikan untuk teknisi pemeliharaan, operator produksi, dan pengawas fasilitas dalam mengenali batas pendekatan aman (approach boundaries), APD tahan busur api (arc-rated PPE), serta prosedur kerja bebas tegangan.",
    imageUrl: UNSPLASH_IMAGES.electricalPanel,
    popularityScore: 87,
    moduleGroups: buildStandardModules(
      [
        "Mekanisme Bahaya Kejut Listrik (Shock), Arc Flash, dan Arc Blast",
        "Standar Keselamatan Listrik Tempat Kerja (PUIL & NFPA 70E)",
      ],
      [
        "Penentuan Batas Jarak Aman Kerja Listrik dan Pelabelan Bahaya Arc Flash",
        "Pemilihan Alat Pelindung Diri (APD) Isolasi & Pakaian Tahan Busur Listrik",
        "Prosedur Kerja Aman pada Panel Listrik dan Pemeriksaan Kabel/Alat Portabel",
      ],
      [
        "Studi Kasus Insiden Kelistrikan Pabrik & Diskusi Solusi Mitigasi",
        "Evaluasi Pemahaman & Pemberian Checklist Inspeksi Listrik",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Pembelajaran visual mengenai fenomena arc flash dan proteksi",
      "Diskusi interaktif pemecahan masalah instalasi harian di pabrik",
      "Kuis evaluasi pemahaman bahaya kelistrikan",
    ],
    schedules: [
      {
        startDate: "2027-03-04T08:30:00.000Z",
        endDate: "2027-03-05T16:30:00.000Z",
        dateLabel: "4 - 5 Maret 2027",
        shortDateLabel: "4 Maret 2027",
        locationDetail: "Online via Zoom (Interactive Class)",
        quotaTotal: 30,
        quotaRemaining: 16,
      },
      {
        startDate: "2027-05-06T08:30:00.000Z",
        endDate: "2027-05-07T16:30:00.000Z",
        dateLabel: "6 - 7 Mei 2027",
        shortDateLabel: "6 Mei 2027",
        locationDetail: "Online via Zoom (Interactive Class)",
        quotaTotal: 30,
        quotaRemaining: 25,
      },
    ],
  },
  {
    slug: "ergonomi-dan-k3-perkantoran",
    title: "Ergonomi & Penerapan K3 Perkantoran",
    fullTitle: "Training Ergonomi Kerja & Penerapan Standar K3 Perkantoran Modern (Permenkes 48/2016)",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.ONLINE,
    methodDetail: "Online Live Interaktif via Zoom",
    certType: "Non-Sertifikasi",
    location: "Online via Zoom",
    badgeText: "Non-Sertifikasi • K3 Perkantoran & Pencegahan MSDs",
    description:
      "Pelatihan aplikatif untuk mencegah gangguan otot rangka (MSDs), kelelahan mata, stres kerja, dan mewujudkan lingkungan kantor yang sehat serta memenuhi Permenkes No. 48 Tahun 2016 tentang Standar K3 Perkantoran.",
    imageUrl: UNSPLASH_IMAGES.ergonomicOffice,
    popularityScore: 86,
    moduleGroups: buildStandardModules(
      [
        "Standar K3 Perkantoran Berdasarkan Permenkes No. 48 Tahun 2016",
        "Identifikasi Risiko Ergonomi, Pencahayaan, Kualitas Udara, dan Kebisingan Kantor",
      ],
      [
        "Penilaian Postur Kerja Komputer (ROSA / RULA) dan Penataan Workstation Ergonomis",
        "Teknik Manual Handling Aman dan Peregangan Ringan (Office Stretching)",
        "Kesiapsiagaan Darurat Gedung Perkantoran & Manajemen Kesehatan Mental Kerja",
      ],
      [
        "Praktik Audit Mandiri Ergonomi Meja Kerja Peserta",
        "Rekomendasi Perbaikan Kesehatan Kerja Perkantoran",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Pemaparan interaktif oleh praktisi ergonomi & kesehatan kerja",
      "Simulasi langsung penilaian postur kerja menggunakan lembar ROSA",
      "Sesi peregangan praktis untuk mencegah nyeri punggung dan leher",
    ],
    schedules: [
      {
        startDate: "2027-02-26T08:30:00.000Z",
        endDate: "2027-02-26T16:30:00.000Z",
        dateLabel: "26 Februari 2027",
        shortDateLabel: "26 Februari 2027",
        locationDetail: "Online via Zoom (1-Day Intensive)",
        quotaTotal: 35,
        quotaRemaining: 18,
      },
      {
        startDate: "2027-04-28T08:30:00.000Z",
        endDate: "2027-04-28T16:30:00.000Z",
        dateLabel: "28 April 2027",
        shortDateLabel: "28 April 2027",
        locationDetail: "Online via Zoom (1-Day Intensive)",
        quotaTotal: 35,
        quotaRemaining: 28,
      },
    ],
  },
  {
    slug: "pengelolaan-lingkungan-iso-14001-2015",
    title: "Implementasi ISO 14001:2015 (Lingkungan)",
    fullTitle: "Training Implementasi Sistem Manajemen Lingkungan ISO 14001:2015 & Aspek Dampak",
    type: ProgramType.NON_SERTIFIKASI,
    category: "Lingkungan & ISO",
    method: TrainingMethod.HYBRID,
    methodDetail: "Hybrid (Tatap Muka Yogyakarta & Live Zoom)",
    certType: "Non-Sertifikasi",
    location: "Yogyakarta",
    badgeText: "Non-Sertifikasi • Sistem Manajemen Lingkungan",
    description:
      "Pelatihan mendalam penyusunan Identifikasi Aspek dan Dampak Lingkungan (IADL), kepatuhan regulasi lingkungan hidup, serta penerapan klausul ISO 14001:2015 secara efektif di operasional perusahaan.",
    imageUrl: UNSPLASH_IMAGES.environmentalLab,
    popularityScore: 85,
    moduleGroups: buildStandardModules(
      [
        "Pengantar ISO 14001:2015, Perspektif Daur Hidup (Life Cycle), dan Regulasi Lingkungan RI",
        "Konteks Organisasi dan Kepemimpinan Lingkungan (Klausul 4 & 5)",
      ],
      [
        "Teknik Penyusunan Identifikasi Aspek dan Dampak Lingkungan (IADL / EAI)",
        "Pengendalian Operasional Limbah Cair, Emisi Udara, Limbah B3, dan Efisiensi Energi",
        "Evaluasi Kepatuhan Lingkungan, Audit Internal, dan Tinjauan Manajemen",
      ],
      [
        "Workshop Penyusunan Register Aspek Dampak Lingkungan Perusahaan",
        "Review Hasil Workshop & Evaluasi Akhir",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Bedah klausul ISO 14001:2015 dan keterkaitannya dengan PROPER",
      "Latihan penyusunan matriks IADL berdasarkan proses bisnis",
      "Diskusi integrasi QHSE (ISO 9001, 14001, dan 45001)",
    ],
    schedules: [
      {
        startDate: "2027-03-11T08:30:00.000Z",
        endDate: "2027-03-12T16:30:00.000Z",
        dateLabel: "11 - 12 Maret 2027",
        shortDateLabel: "11 Maret 2027",
        locationDetail: "Yogyakarta (Training Center FGM & Zoom)",
        quotaTotal: 25,
        quotaRemaining: 14,
      },
      {
        startDate: "2027-05-13T08:30:00.000Z",
        endDate: "2027-05-14T16:30:00.000Z",
        dateLabel: "13 - 14 Mei 2027",
        shortDateLabel: "13 Mei 2027",
        locationDetail: "Yogyakarta (Training Center FGM & Zoom)",
        quotaTotal: 25,
        quotaRemaining: 21,
      },
    ],
  },
  {
    slug: "identifikasi-bahaya-hiradc-praktis",
    title: "Workshop Penyusunan HIRADC Praktis",
    fullTitle: "Workshop Penyusunan HIRADC (Hazard Identification, Risk Assessment & Determining Control)",
    type: ProgramType.NON_SERTIFIKASI,
    category: "Lingkungan & ISO",
    method: TrainingMethod.ONLINE,
    methodDetail: "Online Live Workshop via Zoom",
    certType: "Non-Sertifikasi",
    location: "Online via Zoom",
    badgeText: "Non-Sertifikasi • Template Excel HIRADC Siap Pakai",
    description:
      "Workshop intensif bagi tim QHSE dan kepala departemen untuk menyusun dokumen HIRADC yang akurat, terukur, dan memenuhi persyaratan audit SMK3 maupun ISO 45001:2018.",
    imageUrl: UNSPLASH_IMAGES.corporateTraining,
    popularityScore: 84,
    moduleGroups: buildStandardModules(
      [
        "Perbedaan JSA, HIRADC, dan IADL dalam Sistem Manajemen K3",
        "Klasifikasi Bahaya (Fisik, Kimia, Biologi, Ergonomi, Psikososial, Mekanik)",
      ],
      [
        "Metode Penilaian Risiko Semi-Kuantitatif (Likelihood x Severity) & Penentuan Risiko Residu",
        "Penerapan Hierarki Pengendalian (Eliminasi, Substitusi, Rekayasa, Administrasi, APD)",
        "Pemutakhiran HIRADC Pasca Insiden, Perubahan Proses (MOC), dan Temuan Audit",
      ],
      [
        "Praktik Mengisi Master Register HIRADC Menggunakan Template Excel Interaktif",
        "Review & Validasi Dokumen HIRADC Peserta oleh Konsultan FGM",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Pemaparan metode skoring risiko yang mudah dipahami lintas divisi",
      "Latihan langsung menyusun register HIRADC departemen masing-masing",
      "Klinik audit dokumen HIRADC",
    ],
    schedules: [
      {
        startDate: "2027-03-17T08:30:00.000Z",
        endDate: "2027-03-18T16:30:00.000Z",
        dateLabel: "17 - 18 Maret 2027",
        shortDateLabel: "17 Maret 2027",
        locationDetail: "Online via Zoom (Hands-on Workshop)",
        quotaTotal: 30,
        quotaRemaining: 17,
      },
      {
        startDate: "2027-05-19T08:30:00.000Z",
        endDate: "2027-05-20T16:30:00.000Z",
        dateLabel: "19 - 20 Mei 2027",
        shortDateLabel: "19 Mei 2027",
        locationDetail: "Online via Zoom (Hands-on Workshop)",
        quotaTotal: 30,
        quotaRemaining: 26,
      },
    ],
  },
  // --- HALAMAN 2 NON-SERTIFIKASI (Item 13 s/d 14) ---
  {
    slug: "safety-leadership-supervisor-lapangan",
    title: "Safety Leadership untuk Supervisor Lapangan",
    fullTitle: "Training Safety Leadership, Safety Coaching & Budaya K3 untuk Supervisor Lapangan",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Konstruksi",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Interactive Workshop di Surabaya",
    certType: "Non-Sertifikasi",
    location: "Surabaya",
    badgeText: "Non-Sertifikasi • Pengembangan Budaya Zero Accident",
    description:
      "Program penguatan kepemimpinan K3 bagi mandor, foreman, dan supervisor agar mampu membangun budaya peduli keselamatan (interdependent safety culture), membawakan safety talk efektif, serta melakukan intervensi perilaku tidak aman.",
    imageUrl: UNSPLASH_IMAGES.safetyEngineer,
    popularityScore: 83,
    moduleGroups: buildStandardModules(
      [
        "Kurva Bradley & Transformasi Budaya K3 Menuju Zero Accident",
        "Peran Kunci Supervisor sebagai Teladan Keselamatan (Visible Felt Leadership)",
      ],
      [
        "Teknik Komunikasi Asertif, Coaching K3, dan Intervensi Perilaku Tidak Aman (BBS)",
        "Merancang dan Membawakan Safety Briefing / Toolbox Meeting yang Berdampak",
        "Mengelola Konflik antara Target Produksi dan Standar Keselamatan Kerja",
      ],
      [
        "Roleplay Safety Observation Tour & Simulasi Pemberian Umpan Balik Positif",
        "Penyusunan Rencana Aksi 90 Hari Safety Leadership",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Diskusi interaktif dan asesmen gaya kepemimpinan keselamatan",
      "Simulasi roleplay komunikasi intervensi di area kerja",
      "Penyusunan komitmen rencana aksi lapangan",
    ],
    schedules: [
      {
        startDate: "2027-03-25T08:30:00.000Z",
        endDate: "2027-03-26T16:30:00.000Z",
        dateLabel: "25 - 26 Maret 2027",
        shortDateLabel: "25 Maret 2027",
        locationDetail: "Surabaya (Hotel & Training Center Gubeng)",
        quotaTotal: 25,
        quotaRemaining: 15,
      },
      {
        startDate: "2027-05-24T08:30:00.000Z",
        endDate: "2027-05-25T16:30:00.000Z",
        dateLabel: "24 - 25 Mei 2027",
        shortDateLabel: "24 Mei 2027",
        locationDetail: "Surabaya (Hotel & Training Center Gubeng)",
        quotaTotal: 25,
        quotaRemaining: 22,
      },
    ],
  },
  {
    slug: "basic-first-aid-cpr-corporate",
    title: "Basic First Aid & CPR Corporate",
    fullTitle: "Basic First Aid, CPR & Penanganan Darurat Medis Praktis untuk Karyawan Korporat",
    type: ProgramType.NON_SERTIFIKASI,
    category: "K3 Umum",
    method: TrainingMethod.OFFLINE,
    methodDetail: "Offline Kelas + Praktik Manekin CPR & Balut Luka",
    certType: "Non-Sertifikasi",
    location: "Balikpapan",
    badgeText: "Non-Sertifikasi • Hands-on Bantuan Hidup Dasar",
    description:
      "Pelatihan pertolongan pertama praktis 1 hari untuk membekali karyawan umum maupun tim keamanan dengan kemampuan cepat menangani henti jantung mendadak, tersedak, luka sayat, pingsan, dan serangan panas (heat stroke) di tempat kerja.",
    imageUrl: UNSPLASH_IMAGES.firstAidMedical,
    popularityScore: 82,
    moduleGroups: buildStandardModules(
      [
        "Prinsip Dasar Pertolongan Pertama (DRCAB) dan Keselamatan Penolong",
        "Mengenali Tanda Kegawatdaruratan Medis di Lingkungan Kerja",
      ],
      [
        "Praktik Resusitasi Jantung Paru (CPR) Dewasa dan Pengenalan Penggunaan AED",
        "Penanganan Korban Tersedak (Heimlich Maneuver), Perdarahan, dan Luka Bakar Ringan",
        "Penanganan Pingsan, Kejang, Heat Stroke, dan Posisi Pemulihan (Recovery Position)",
      ],
      [
        "Drill Praktik Individu Menggunakan Manekin CPR & Mitela Balut",
        "Evaluasi Keterampilan & Pembagian Panduan Saku P3K",
      ]
    ),
    requirements: DEFAULT_REQUIREMENTS_NON_CERT,
    facilities: DEFAULT_FACILITIES_NON_CERT,
    trainingMethods: [
      "Materi singkat berbasis skenario darurat sehari-hari di kantor & pabrik",
      "70% praktik langsung teknik CPR, heimlich maneuver, dan pembalutan luka",
      "Evaluasi kesiapan respon peserta",
    ],
    schedules: [
      {
        startDate: "2027-04-02T08:30:00.000Z",
        endDate: "2027-04-02T16:30:00.000Z",
        dateLabel: "2 April 2027",
        shortDateLabel: "2 April 2027",
        locationDetail: "Balikpapan (Training Center Sudirman)",
        quotaTotal: 25,
        quotaRemaining: 14,
      },
      {
        startDate: "2027-05-28T08:30:00.000Z",
        endDate: "2027-05-28T16:30:00.000Z",
        dateLabel: "28 Mei 2027",
        shortDateLabel: "28 Mei 2027",
        locationDetail: "Balikpapan (Training Center Sudirman)",
        quotaTotal: 25,
        quotaRemaining: 21,
      },
    ],
  },
];

async function main() {
  console.log("🌱 Memulai seeding database FRESH Consultant (PT FRESH GALANG MANDIRI)...");

  let sertifikasiCount = 0;
  let nonSertifikasiCount = 0;
  let moduleCount = 0;
  let scheduleCount = 0;
  let testimonialCount = 0;

  for (const item of coursesData) {
    const modulesJson = item.moduleGroups.map((mg) => ({
      group: mg.label,
      code: mg.group,
      items: mg.items,
    }));

    const course = await prisma.course.upsert({
      where: { slug: item.slug },
      update: {
        title: item.title,
        fullTitle: item.fullTitle,
        type: item.type,
        category: item.category,
        method: item.method,
        methodDetail: item.methodDetail,
        certType: item.certType,
        location: item.location,
        badgeText: item.badgeText,
        description: item.description,
        imageUrl: item.imageUrl,
        popularityScore: item.popularityScore,
        modules: modulesJson,
        requirements: item.requirements,
        facilities: item.facilities,
        trainingMethods: item.trainingMethods,
        isPublished: true,
      },
      create: {
        slug: item.slug,
        title: item.title,
        fullTitle: item.fullTitle,
        type: item.type,
        category: item.category,
        method: item.method,
        methodDetail: item.methodDetail,
        certType: item.certType,
        location: item.location,
        badgeText: item.badgeText,
        description: item.description,
        imageUrl: item.imageUrl,
        popularityScore: item.popularityScore,
        modules: modulesJson,
        requirements: item.requirements,
        facilities: item.facilities,
        trainingMethods: item.trainingMethods,
        isPublished: true,
      },
    });

    if (item.type === ProgramType.SERTIFIKASI) {
      sertifikasiCount += 1;
    } else {
      nonSertifikasiCount += 1;
    }

    // Sinkronkan CourseModule (idempotent)
    await prisma.courseModule.deleteMany({
      where: { courseId: course.id },
    });

    let orderCounter = 1;
    const moduleRows: {
      courseId: string;
      group: string;
      title: string;
      order: number;
    }[] = [];

    for (const mg of item.moduleGroups) {
      for (const moduleTitle of mg.items) {
        moduleRows.push({
          courseId: course.id,
          group: mg.group,
          title: moduleTitle,
          order: orderCounter++,
        });
      }
    }

    if (moduleRows.length > 0) {
      await prisma.courseModule.createMany({ data: moduleRows });
      moduleCount += moduleRows.length;
    }

    // Seed CourseSchedule jika belum ada jadwal untuk course ini (aman bagi data registrasi)
    const existingSchedules = await prisma.courseSchedule.count({
      where: { courseId: course.id },
    });

    if (existingSchedules === 0 && item.schedules.length > 0) {
      await prisma.courseSchedule.createMany({
        data: item.schedules.map((sch) => ({
          courseId: course.id,
          startDate: new Date(sch.startDate),
          endDate: new Date(sch.endDate),
          dateLabel: sch.dateLabel,
          shortDateLabel: sch.shortDateLabel,
          locationDetail: sch.locationDetail,
          quotaTotal: sch.quotaTotal,
          quotaRemaining: sch.quotaRemaining,
        })),
      });
      scheduleCount += item.schedules.length;
    } else {
      scheduleCount += existingSchedules;
    }

    // Seed Testimonial jika belum ada
    if (item.testimonials && item.testimonials.length > 0) {
      const existingTestimonials = await prisma.testimonial.count({
        where: { courseId: course.id },
      });

      if (existingTestimonials === 0) {
        await prisma.testimonial.createMany({
          data: item.testimonials.map((t) => ({
            courseId: course.id,
            alumniName: t.alumniName,
            roleCompany: t.roleCompany,
            rating: t.rating,
            comment: t.comment,
          })),
        });
        testimonialCount += item.testimonials.length;
      } else {
        testimonialCount += existingTestimonials;
      }
    }
  }

  console.log("✅ Seeding selesai dengan sukses!");
  console.log(`   - Program SERTIFIKASI     : ${sertifikasiCount}`);
  console.log(`   - Program NON_SERTIFIKASI : ${nonSertifikasiCount}`);
  console.log(`   - Total CourseModule      : ${moduleCount}`);
  console.log(`   - Total CourseSchedule    : ${scheduleCount}`);
  console.log(`   - Total Testimonial       : ${testimonialCount}`);
}

main()
  .catch((error) => {
    console.error("❌ Seeding gagal:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
