type StaticCpuSeed = {
  id: string;
  model: string;
  manufacturer: "AMD" | "Intel";
  release: string;
  algorithms: Array<{
    name: string;
    hashrate: number;
    power: number;
  }>;
};

// This info is given via highest supported ram DDR4/DDR5
export const STATIC_CPUS: StaticCpuSeed[] = [
  {
    id: "amd-epyc-9654",
    model: "AMD EPYC 9654 (96-Core)",
    manufacturer: "AMD",
    release: "2022-11-10",
    algorithms: [
      { name: "RandomX", hashrate: 73330, power: 360 },
      { name: "TariRandomX", hashrate: 73330, power: 360 },
      { name: "VerusHash", hashrate: 222000000, power: 360 },
    ],
  },
  {
    id: "amd-epyc-9754",
    model: "AMD EPYC 9754 (128-Core)",
    manufacturer: "AMD",
    release: "2023-06-13",
    algorithms: [
      { name: "RandomX", hashrate: 65770, power: 360 },
      { name: "TariRandomX", hashrate: 65770, power: 360 },
      { name: "VerusHash", hashrate: 272160000, power: 360 },
    ],
  },
  {
    id: "amd-epyc-7763",
    model: "AMD EPYC 7763 (64-Core)",
    manufacturer: "AMD",
    release: "2021-03-15",
    algorithms: [
      { name: "RandomX", hashrate: 47000, power: 310 },
      { name: "TariRandomX", hashrate: 47000, power: 310 },
      { name: "VerusHash", hashrate: 105000000, power: 310 },
    ],
  },
  {
    id: "amd-epyc-7742",
    model: "AMD EPYC 7742 (64-Core)",
    manufacturer: "AMD",
    release: "2019-08-07",
    algorithms: [
      { name: "RandomX", hashrate: 45000, power: 225 },
      { name: "TariRandomX", hashrate: 45000, power: 225 },
      { name: "VerusHash", hashrate: 100180000, power: 225 },
    ],
  },
  {
    id: "amd-threadripper-9980x",
    model: "AMD Ryzen Threadripper 9980X (64-Core)",
    manufacturer: "AMD",
    release: "2025-07-31",
    algorithms: [
      { name: "RandomX", hashrate: 70230, power: 350 },
      { name: "TariRandomX", hashrate: 70230, power: 350 },
      { name: "VerusHash", hashrate: 197100000, power: 350 },
    ],
  },
  {
    id: "amd-threadripper-7980x",
    model: "AMD Ryzen Threadripper 7980X (64-Core)",
    manufacturer: "AMD",
    release: "2023-11-21",
    algorithms: [
      { name: "RandomX", hashrate: 70000, power: 350 },
      { name: "TariRandomX", hashrate: 70000, power: 350 },
      { name: "VerusHash", hashrate: 177500000, power: 360 },
    ],
  },
  {
    id: "amd-threadripper-3990x",
    model: "AMD Ryzen Threadripper 3990X (64-Core)",
    manufacturer: "AMD",
    release: "2020-02-07",
    algorithms: [
      { name: "RandomX", hashrate: 44000, power: 280 },
      { name: "TariRandomX", hashrate: 44000, power: 280 },
      { name: "VerusHash", hashrate: 95000000, power: 280 },
    ],
  },
  {
    id: "amd-ryzen-9-9950x3d",
    model: "AMD Ryzen 9 9950X3D",
    manufacturer: "AMD",
    release: "2025-03-12",
    algorithms: [
      { name: "RandomX", hashrate: 20750, power: 170 },
      { name: "TariRandomX", hashrate: 20750, power: 170 },
      { name: "VerusHash", hashrate: 58210000, power: 170 },
    ],
  },
  {
    id: "amd-ryzen-9-9950x",
    model: "AMD Ryzen 9 9950X",
    manufacturer: "AMD",
    release: "2024-08-15",
    algorithms: [
      { name: "RandomX", hashrate: 20660, power: 199 },
      { name: "TariRandomX", hashrate: 20660, power: 199 },
      { name: "VerusHash", hashrate: 57970000, power: 193 },
    ],
  },
  {
    id: "amd-ryzen-9-7950x3d",
    model: "AMD Ryzen 9 7950X3D",
    manufacturer: "AMD",
    release: "2023-02-28",
    algorithms: [
      { name: "RandomX", hashrate: 22500, power: 120 },
      { name: "TariRandomX", hashrate: 22500, power: 120 },
      { name: "VerusHash", hashrate: 58940000, power: 120 },
    ],
  },
  {
    id: "amd-ryzen-9-7950x",
    model: "AMD Ryzen 9 7950X",
    manufacturer: "AMD",
    release: "2022-09-27",
    algorithms: [
      { name: "RandomX", hashrate: 21890, power: 230 },
      { name: "TariRandomX", hashrate: 21890, power: 230 },
      { name: "VerusHash", hashrate: 63970000, power: 230 },
    ],
  },
  {
    id: "amd-ryzen-9-5950x",
    model: "AMD Ryzen 9 5950X",
    manufacturer: "AMD",
    release: "2020-11-05",
    algorithms: [
      { name: "RandomX", hashrate: 18000, power: 130 },
      { name: "TariRandomX", hashrate: 18000, power: 130 },
      { name: "VerusHash", hashrate: 47080000, power: 105 },
    ],
  },
  {
    id: "amd-ryzen-9-5900x",
    model: "AMD Ryzen 9 5900X",
    manufacturer: "AMD",
    release: "2020-11-05",
    algorithms: [
      { name: "RandomX", hashrate: 16000, power: 105 },
      { name: "TariRandomX", hashrate: 16000, power: 105 },
      { name: "VerusHash", hashrate: 34000000, power: 105 },
    ],
  },
  {
    id: "amd-ryzen-7-9800x3d",
    model: "AMD Ryzen 7 9800X3D",
    manufacturer: "AMD",
    release: "2024-11-07",
    algorithms: [
      { name: "RandomX", hashrate: 10470, power: 120 },
      { name: "TariRandomX", hashrate: 10470, power: 120 },
      { name: "VerusHash", hashrate: 28730000, power: 120 },
    ],
  },
  {
    id: "amd-ryzen-7-7800x3d",
    model: "AMD Ryzen 7 7800X3D",
    manufacturer: "AMD",
    release: "2023-04-06",
    algorithms: [
      { name: "RandomX", hashrate: 10170, power: 120 },
      { name: "TariRandomX", hashrate: 10170, power: 120 },
      { name: "VerusHash", hashrate: 28160000, power: 120 },
    ],
  },
  {
    id: "amd-ryzen-7-5800x3d",
    model: "AMD Ryzen 7 5800X3D",
    manufacturer: "AMD",
    release: "2022-04-20",
    algorithms: [
      { name: "RandomX", hashrate: 9000, power: 105 },
      { name: "TariRandomX", hashrate: 9000, power: 105 },
      { name: "VerusHash", hashrate: 21500000, power: 95 },
    ],
  },
  {
    id: "intel-core-i9-14900k",
    model: "Intel Core i9-14900K",
    manufacturer: "Intel",
    release: "2023-10-17",
    algorithms: [
      { name: "RandomX", hashrate: 15000, power: 210 },
      { name: "TariRandomX", hashrate: 15000, power: 210 },
      { name: "VerusHash", hashrate: 50000000, power: 235 },
    ],
  },
  {
    id: "intel-core-i9-13900k",
    model: "Intel Core i9-13900K",
    manufacturer: "Intel",
    release: "2022-10-20",
    algorithms: [
      { name: "RandomX", hashrate: 13480, power: 125 },
      { name: "TariRandomX", hashrate: 13480, power: 125 },
      { name: "VerusHash", hashrate: 46000000, power: 210 },
    ],
  },
  {
    id: "intel-core-i7-14700k",
    model: "Intel Core i7-14700K",
    manufacturer: "Intel",
    release: "2023-10-17",
    algorithms: [
      { name: "RandomX", hashrate: 11600, power: 125 },
      { name: "TariRandomX", hashrate: 11600, power: 125 },
      { name: "VerusHash", hashrate: 40000000, power: 190 },
    ],
  },
  {
    id: "intel-core-ultra-9-285k",
    model: "Intel Core Ultra 9 285K",
    manufacturer: "Intel",
    release: "2024-10-24",
    algorithms: [
      { name: "RandomX", hashrate: 11340, power: 147 },
      { name: "TariRandomX", hashrate: 11340, power: 147 },
      { name: "VerusHash", hashrate: 50400000, power: 203 },
    ],
  },
];
