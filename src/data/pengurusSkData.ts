type PengurusStructuredGroup = {
  group: string;
  division: string;
  entries: Array<{
    name: string;
    role: string;
  }>;
};

export const pengurusSkPeriod = "2025-2028";

export const pengurusStructured: PengurusStructuredGroup[] = [
  {
    group: "Penasihat",
    division: "Penasihat",
    entries: [
      { role: "Penasihat", name: "Dr. Hadi Subroto, SpP(K), MARS, FISR" },
      { role: "Penasihat", name: "Prof. DR. Dr. Reviono, SpP(K), FISR" },
      { role: "Penasihat", name: "Dr. Ana Rima Setijadi, SpP(K) Onk, FISR" },
      { role: "Penasihat", name: "Dr. Chrisrianto Edi Nugroho, SpP, FISR" },
    ],
  },
  {
    group: "Pengurus Inti",
    division: "Pengurus Inti",
    entries: [
      { role: "Ketua", name: "Dr. A. Farih Raharjo, SpP(K), M.Kes, FISR" },
      { role: "Wakil Ketua", name: "Dr. Widayanto, SpP, FISR" },
      { role: "Sekretaris", name: "Dr. Artrien Adhiputri, SpP(K), M.Biomed, FISR" },
      { role: "Wakil Sekretaris", name: "Dr. Maria Reciana, SpP" },
      { role: "Bendahara", name: "Prof. DR. Dr. Yusuf Subagio Sutanto, SpP(K), FISR" },
      { role: "Wakil Bendahara", name: "DR. Dr. Hendrastutik Apriningsih, SpP(K), M.Kes, FISR" },
    ],
  },
  {
    group: "Bidang Ilmiah",
    division: "Ilmiah",
    entries: [
      { role: "Pengurus Bidang", name: "DR. Dr. Jatu Aphridasari, SpP(K), FISR" },
      { role: "Pengurus Bidang", name: "Dr. Enny Sudaryati, SpP(K), FISR" },
      { role: "Pengurus Bidang", name: "Dr. Imron Riyatno, SpP(K), FISR" },
      { role: "Pengurus Bidang", name: "Dr. Novita Eva Sawitri, SpP(K) Onk" },
      { role: "Pengurus Bidang", name: "Dr. Musdalifah, SpP, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Magdalena Sutanto, SpP, M.Kes, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Hartanto Dwi Nugroho, SpP(K) Onk, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Brigitta Devi Anindita Hapsari, SpP" },
      { role: "Pengurus Bidang", name: "Dr. Linda Soebroto, SpP" },
    ],
  },
  {
    group: "Bidang Kesejahteraan & Pembinaan Anggota",
    division: "Kesejahteraan & Pembinaan Anggota",
    entries: [
      { role: "Pengurus Bidang", name: "Dr. Harsini, SpP(K), FISR, MMR" },
      { role: "Pengurus Bidang", name: "Dr. Bambang Sumantoro, SpP" },
      { role: "Pengurus Bidang", name: "Dr. Windu Prasetyo, SpP(K), FISR" },
      { role: "Pengurus Bidang", name: "Dr. Niwan Tristanto M, SpP, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Novita Tjahyaningsih, SpP, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Zakiah Novianti, SpP(K), M.Kes, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Sri Hartati Handayani, SpP, M.Kes, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Gatiningdyah, SpP, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Bimo Nugroho, SpP" },
      { role: "Pengurus Bidang", name: "Dr. Cynthia Damayanti, SpP" },
      { role: "Pengurus Bidang", name: "Dr. Alvian Fauzi, SpP" },
      { role: "Pengurus Bidang", name: "Dr. Kevin Wahyudy P, SpP" },
    ],
  },
  {
    group: "Bidang Pengabdian Masyarakat",
    division: "Pengabdian Masyarakat",
    entries: [
      { role: "Pengurus Bidang", name: "Dr. Kurnianto, SpP(K) Onk, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Anita Munta'fiah, SpP, M.Kes, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Riana Sari, SpP, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Ratna Lusiawati, SpP, M.Kes" },
      { role: "Pengurus Bidang", name: "Dr. Y. Slamet Nugroho, SpP, M.Kes, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Hayu Ratna T, SpP, M.Kes, FISR" },
      { role: "Pengurus Bidang", name: "Dr. Nia Marina Pramesti, SpP" },
      { role: "Pengurus Bidang", name: "Dr. Indah Juliana, SpP(K), M.Kes" },
      { role: "Pengurus Bidang", name: "Dr. Indria Myrcia, SpP" },
      { role: "Pengurus Bidang", name: "Dr. Wahyuningtyas, SpP" },
      { role: "Pengurus Bidang", name: "Dr. Thifla Farhani, SpP" },
    ],
  },
  {
    group: "Bidang Hubungan Masyarakat",
    division: "Hubungan Masyarakat",
    entries: [
      { role: "Pengurus Bidang", name: "Dr. Dyan Tony Cahya Alam, SpP" },
      { role: "Pengurus Bidang", name: "Dr. Abdul Karim Nitiprojo, SpP" },
      { role: "Pengurus Bidang", name: "Dr. Heru Sigit P, SpP" },
    ],
  },
  {
    group: "Bidang Etika, Hukum, dan Pembelaan Anggota",
    division: "Etika/Hukum/Pembelaan Anggota",
    entries: [
      { role: "Ketua Bidang", name: "Dr. Chrisrianto Edi Nugroho, SpP, FISR" },
      { role: "Sekretaris Bidang", name: "Dr. Magdalena Sutanto, SpP, M.Kes, FISR" },
      { role: "Anggota Bidang", name: "Prof. DR. Dr. Yusuf Subagio Sutanto, SpP(K), FISR" },
      { role: "Anggota Bidang", name: "Prof. DR. Dr. Reviono, SpP(K), FISR" },
      { role: "Anggota Bidang", name: "Dr. Windu Prasetyo, SpP(K), FISR" },
      { role: "Anggota Bidang", name: "Dr. Juli Purnomo, SpP(K), MPH" },
    ],
  },
];

export const pengurusDirectory = pengurusStructured.flatMap((group, groupIndex) =>
  group.entries.map((entry, entryIndex) => ({
    id: `sk141-${groupIndex + 1}-${entryIndex + 1}`,
    name: entry.name,
    role: entry.role,
    division: group.division,
    period: pengurusSkPeriod,
    city: "Surakarta",
    group: group.group,
  })),
);
