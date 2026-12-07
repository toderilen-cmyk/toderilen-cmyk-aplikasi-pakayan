// Data terpisah untuk 8 kategori pakaian + pelanggan + transaksi
const defaultData = {
    kemeja: [
        { id: 101, kode: "KMJ-001", nama: "Kemeja Flanel Kotak Premium", ukuran: "L", bahan: "Katun Flanel / Merah Hitam", harga: 175000, stok: 25 },
        { id: 102, kode: "KMJ-002", nama: "Kemeja Putih Formal Slimfit", ukuran: "M", bahan: "Katun Oxford / Putih", harga: 150000, stok: 30 },
        { id: 103, kode: "KMJ-003", nama: "Kemeja Batik Tenun NTT", ukuran: "XL", bahan: "Katun Primisima / Navy", harga: 280000, stok: 15 }
    ],
    kaos: [
        { id: 151, kode: "KOS-001", nama: "Kaos Polos Cotton Combed 30s", ukuran: "L", bahan: "Cotton Combed / Hitam", harga: 75000, stok: 50 },
        { id: 152, kode: "KOS-002", nama: "Kaos Polo Kerah Pique", ukuran: "M", bahan: "Lacoste Pique / Maroon", harga: 120000, stok: 28 },
        { id: 153, kode: "KOS-003", nama: "Kaos Oversize Graphic Streetwear", ukuran: "XL", bahan: "Combed 24s / Putih", harga: 110000, stok: 22 }
    ],
    celana: [
        { id: 201, kode: "CLN-001", nama: "Celana Jeans Denim Indigo", ukuran: "32", bahan: "Denim 14oz / Dark Blue", harga: 245000, stok: 20 },
        { id: 202, kode: "CLN-002", nama: "Celana Chino Cream Casual", ukuran: "30", bahan: "Katun Twill / Khaki", harga: 195000, stok: 18 },
        { id: 203, kode: "CLN-003", nama: "Celana Bahan Formal Kantor", ukuran: "34", bahan: "Wol Poliester / Hitam", harga: 210000, stok: 12 }
    ],
    jaket: [
        { id: 301, kode: "JKT-001", nama: "Jaket Bomber Waterproof Navy", ukuran: "L", bahan: "Taslan ZN / Navy", harga: 350000, stok: 10 },
        { id: 302, kode: "JKT-002", nama: "Jaket Hoodie Fleece Oversize", ukuran: "XL", bahan: "Cotton Fleece / Abu Misty", harga: 260000, stok: 14 },
        { id: 303, kode: "JKT-003", nama: "Jaket Denim Trucker Vintage", ukuran: "L", bahan: "Denim Tebal / Biru Muda", harga: 340000, stok: 9 }
    ],
    dress: [
        { id: 351, kode: "DRS-001", nama: "Midi Dress Floral Rayon", ukuran: "M", bahan: "Rayon Viscose / Cream", harga: 225000, stok: 16 },
        { id: 352, kode: "DRS-002", nama: "Maxi Dress Kondangan Satin", ukuran: "L", bahan: "Satin Silk / Sage Green", harga: 310000, stok: 11 }
    ],
    rok: [
        { id: 381, kode: "ROK-001", nama: "Rok Plisket Panjang Premium", ukuran: "All Size", bahan: "Hyget Super / Mocca", harga: 115000, stok: 24 },
        { id: 382, kode: "ROK-002", nama: "Rok Span Kerja Formal", ukuran: "L", bahan: "Gabardine / Hitam", harga: 145000, stok: 15 }
    ],
    sweater: [
        { id: 391, kode: "SWT-001", nama: "Sweater Rajut Cable Knit", ukuran: "L", bahan: "Rajut Katun / Burgundy", harga: 185000, stok: 19 },
        { id: 392, kode: "SWT-002", nama: "Cardigan Rajut Korean Style", ukuran: "All Size", bahan: "Rajut Halus / Lilac", harga: 165000, stok: 21 }
    ],
    batik: [
        { id: 395, kode: "BTK-001", nama: "Blouse Batik Kerja Wanita", ukuran: "M", bahan: "Katun Halus / Sogan", harga: 190000, stok: 17 },
        { id: 396, kode: "BTK-002", nama: "Setelan Kebaya & Kain Tenun", ukuran: "L", bahan: "Brokat & Tenun / Merah", harga: 450000, stok: 8 }
    ],
    pelanggan: [
        { id: 401, kode: "PLG-01", nama: "Budi Santoso", noHp: "081234567890", alamat: "Jl. El Tari No. 12, Kupang" },
        { id: 402, kode: "PLG-02", nama: "Siti Rahmawati", noHp: "082198765432", alamat: "Jl. Frans Seda No. 45, Kupang" },
        { id: 403, kode: "PLG-03", nama: "Ahmad Pratama", noHp: "085211223344", alamat: "Jl. Sudirman No. 8, Oebobo" },
        { id: 404, kode: "PLG-04", nama: "Dewi Kusuma", noHp: "081355667788", alamat: "Jl. W.J. Lalamentik, Kupang" }
    ],
    transaksi: [
        { id: 501, noFaktur: "TRX-2026001", tanggal: "2026-12-01", pelanggan: "Budi Santoso", kategori: "Kemeja", produk: "Kemeja Batik Tenun NTT", qty: 2, total: 560000 },
        { id: 502, noFaktur: "TRX-2026002", tanggal: "2026-12-03", pelanggan: "Siti Rahmawati", kategori: "Dress", produk: "Midi Dress Floral Rayon", qty: 1, total: 225000 },
        { id: 503, noFaktur: "TRX-2026003", tanggal: "2026-12-05", pelanggan: "Ahmad Pratama", kategori: "Jaket", produk: "Jaket Bomber Waterproof Navy", qty: 1, total: 350000 },
        { id: 504, noFaktur: "TRX-2026004", tanggal: "2026-12-06", pelanggan: "Dewi Kusuma", kategori: "Rok", produk: "Rok Plisket Panjang Premium", qty: 2, total: 230000 },
        { id: 505, noFaktur: "TRX-2026005", tanggal: "2026-12-07", pelanggan: "Budi Santoso", kategori: "Kaos", produk: "Kaos Polos Cotton Combed 30s", qty: 4, total: 300000 }
    ]
};
