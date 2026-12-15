import RetainingWall1 from "../images/proyek/retaining-wall/1.webp";
import RetainingWall2 from "../images/proyek/retaining-wall/2.webp";
import RetainingWall3 from "../images/proyek/retaining-wall/3.webp";
import mts1 from "../images/proyek/mts/1.webp";
import mts2 from "../images/proyek/mts/2.webp";
import mts3 from "../images/proyek/mts/3.webp";
import bi1 from "../images/proyek/bi-serang/1.webp";
import bi2 from "../images/proyek/bi-serang/2.webp";
import bi3 from "../images/proyek/bi-serang/3.webp";
import bi4 from "../images/proyek/bi-serang/4.webp";
import bi5 from "../images/proyek/bi-serang/5.webp";
import bi6 from "../images/proyek/bi-serang/6.webp";
import bi7 from "../images/proyek/bi-serang/7.webp";
import dermaga1 from "../images/proyek/dermaga-kendal/1.webp";
import dermaga2 from "../images/proyek/dermaga-kendal/2.webp";
import dermaga3 from "../images/proyek/dermaga-kendal/3.webp";
import dermaga4 from "../images/proyek/dermaga-kendal/4.webp";
import dermaga5 from "../images/proyek/dermaga-kendal/5.webp";
import dermaga6 from "../images/proyek/dermaga-kendal/6.webp";
import dermaga7 from "../images/proyek/dermaga-kendal/7.webp";

export const projects = [
  {
    id: 1,
    slug: "audit-retaining-wall-jakarta",
    title: "Pengujian Retaining Wall Jakarta",
    description:
      "Terdapat retakan pada struktur Retaining Wall. PT JTI melakukan pengujian UPV Crack untuk mengetahui kedalaman retak pada struktur beton tersebut.",
    location: "Jakarta",
    year: 2026,
    category: "Audit Struktur",
    cover: RetainingWall1,
    gallery: [RetainingWall1, RetainingWall2, RetainingWall3],
  },
  {
    id: 2,
    slug: "audit-struktur-bangunan-mts",
    title: "Pengujian Bangunan MTS",
    description:
      "Mengetahui umur bangunan dan kapasitas bangunan di karenakan bangunan tersebut sudah berumur dan owner tidak mengetahui masa bangunan tersebut, dan owner ada rencana untuk menambah lantai pada bangunan tersebut. Adapun item pengujian yang kami lakukan adalah Pengujian UPV & Pengujian cover meter.",
    location: "Jakarta",
    year: 2025,
    category: "Audit Struktur",
    cover: mts1,
    gallery: [mts1, mts2, mts3],
  },
  {
    id: 3,
    slug: "audit-struktur-bank-indonesia-serang",
    title: "Pengujian Bank Indonesia",
    description:
      "Maksud dan tujuan pengujian ini adalah untuk memastikan keamanan bangunan dan pengecekan rutin pada bangunan setiap 5 tahun sekali sesuai peraturan pemerintah yang mana setiap bangunan wajib untuk pengecekan berkala yaitu 5 tahun sekali.",
    location: "Serang",
    year: 2025,
    category: "Audit Struktur",
    cover: bi1,
    gallery: [bi1, bi2, bi3, bi4, bi5, bi6, bi7],
  },
  {
    id: 4,
    slug: "audit-dermaga-kendal-jawa-tengah",
    title: "Pengujian Dermaga Kendal Jawa Tengah",
    description:
      "Rencana owner akan mulai mengoprasikan dermaga tersebut, Maka dari itu PT JOIN di tunjuk untuk mengecek struktur dermaga untuk memastikan kelayakan pada dermaga tersebut. Item pengujian yang kami lakukan adalah pengujian HAMMER TEST dan Analisis Struktur Dermaga. Uji Hammer Test (Schmidt Hammer Test) adalah metode pengujian tidak merusak (non-destructive testing) yang digunakan untuk memperkirakan kuat tekan dan mutu permukaan beton secara cepat di lapangan. Metode ini mengukur jarak pantulan (rebound) dari palu pegas yang ditembakkan ke permukaan beton.",
    location: "Jawa Tengah",
    year: 2025,
    category: "Audit Struktur",
    cover: dermaga1,
    gallery: [
      dermaga1,
      dermaga2,
      dermaga3,
      dermaga4,
      dermaga5,
      dermaga6,
      dermaga7,
    ],
  },
];

export const sortedProjects = [...projects].sort((a, b) => b.id - a.id);
