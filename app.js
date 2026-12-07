let appData = JSON.parse(localStorage.getItem('tokoPakaianCloud8CatDB')) || defaultData;
let modalInstance = null;
let editContext = { tipe: '', kategori: '', id: null };
let barChartInstance = null;
let doughnutChartInstance = null;

const KATEGORI_CONFIG = [
    { key: 'kemeja', label: '1. Tabel Kategori Kemeja', namaSingkat: 'Kemeja', icon: 'fa-shirt', color: 'primary', prefix: 'KMJ' },
    { key: 'kaos', label: '2. Tabel Kategori Kaos & Polo', namaSingkat: 'Kaos', icon: 'fa-tshirt', color: 'info', prefix: 'KOS' },
    { key: 'celana', label: '3. Tabel Kategori Celana', namaSingkat: 'Celana', icon: 'fa-socks', color: 'success', prefix: 'CLN' },
    { key: 'jaket', label: '4. Tabel Kategori Jaket & Hoodie', namaSingkat: 'Jaket', icon: 'fa-vest', color: 'warning', prefix: 'JKT' },
    { key: 'dress', label: '5. Tabel Kategori Dress & Gamis', namaSingkat: 'Dress', icon: 'fa-female', color: 'danger', prefix: 'DRS' },
    { key: 'rok', label: '6. Tabel Kategori Rok', namaSingkat: 'Rok', icon: 'fa-person-dress', color: 'secondary', prefix: 'ROK' },
    { key: 'sweater', label: '7. Tabel Kategori Sweater & Cardigan', namaSingkat: 'Sweater', icon: 'fa-mitten', color: 'dark', prefix: 'SWT' },
    { key: 'batik', label: '8. Tabel Kategori Batik & Kebaya', namaSingkat: 'Batik', icon: 'fa-crown', color: 'primary', prefix: 'BTK' }
];

function simpanKeStorage() {
    localStorage.setItem('tokoPakaianCloud8CatDB', JSON.stringify(appData));
    renderSemua();
}

function prosesLogin(e) {
    e.preventDefault();
    document.getElementById('loginOverlay').style.display = 'none';
    renderSemua();
}

function logout() {
    document.getElementById('loginOverlay').style.display = 'flex';
}

function pindahHalaman(namaHalaman, btn) {
    document.querySelectorAll('.app-section').forEach(el => el.classList.add('d-none'));
    document.getElementById('page-' + namaHalaman).classList.remove('d-none');
    document.querySelectorAll('.nav-pill-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (namaHalaman === 'dashboard') renderCharts();
}

function renderSemua() {
    renderSemuaTabelPakaian();
    renderTabelPelanggan();
    renderTabelTransaksi();
    renderDashboard();
    renderLaporan();
}

function renderSemuaTabelPakaian() {
    const container = document.getElementById('containerTabelPakaian');
    container.innerHTML = '';

    KATEGORI_CONFIG.forEach(cat => {
        const items = appData[cat.key] || [];
        let rowsHtml = '';
        items.forEach((item, idx) => {
            rowsHtml += `
                <tr>
                    <td>${idx + 1}</td>
                    <td><div class="fw-bold">${item.nama}</div><div class="small text-muted">${item.kode}</div></td>
                    <td><span class="badge bg-secondary bg-opacity-10 text-dark">${item.ukuran}</span></td>
                    <td>${item.bahan || '-'}</td>
                    <td class="fw-bold text-success">Rp ${Number(item.harga).toLocaleString('id-ID')}</td>
                    <td>${item.stok} Pcs</td>
                    <td class="text-end">
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="bukaModalPakaian('${cat.key}', ${item.id})"><i class="fas fa-edit"></i></button>
                        <button class="btn btn-sm btn-outline-danger" onclick="hapusData('${cat.key}', ${item.id})"><i class="fas fa-trash"></i></button>
                    </td>
                </tr>`;
        });

        container.innerHTML += `
            <div class="card stat-card mb-4 blok-tabel-kategori" data-kategori="${cat.key}">
                <div class="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                    <h5 class="fw-bold text-${cat.color} mb-0"><i class="fas ${cat.icon} me-2"></i>${cat.label} (${items.length} Item)</h5>
                    <button class="btn btn-${cat.color} btn-sm ${cat.color==='warning'?'fw-bold':''}" onclick="bukaModalPakaian('${cat.key}')">
                        <i class="fas fa-plus me-1"></i> Tambah ${cat.namaSingkat}
                    </button>
                </div>
                <div class="card-body">
                    <input type="text" class="form-control form-control-sm mb-3 w-50" placeholder="Cari kode, nama, atau bahan ${cat.namaSingkat.toLowerCase()}..." onkeyup="filterTabel('tabel-${cat.key}', this.value)">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle" id="tabel-${cat.key}">
                            <thead class="table-light">
                                <tr><th>NO</th><th>KODE & NAMA PRODUK</th><th>UKURAN</th><th>BAHAN / WARNA</th><th>HARGA SATUAN</th><th>STOK</th><th class="text-end">AKSI</th></tr>
                            </thead>
                            <tbody>${rowsHtml}</tbody>
                        </table>
                    </div>
                </div>
            </div>`;
    });
}

function tampilkanTabelKategori(kategori, btn) {
    document.querySelectorAll('.cat-filter-btn').forEach(b => {
        b.classList.remove('btn-dark');
        b.classList.add('btn-outline-primary');
    });
    btn.classList.remove('btn-outline-primary');
    btn.classList.add('btn-dark');

    document.querySelectorAll('.blok-tabel-kategori').forEach(blok => {
        if (kategori === 'semua' || blok.dataset.kategori === kategori) {
            blok.classList.remove('d-none');
        } else {
            blok.classList.add('d-none');
        }
    });
}

function renderDashboard() {
    let totalStok = 0;
    let totalVarian = 0;
    KATEGORI_CONFIG.forEach(cat => {
        const arr = appData[cat.key] || [];
        totalVarian += arr.length;
        totalStok += arr.reduce((s, i) => s + Number(i.stok), 0);
    });
    const totalPendapatan = appData.transaksi.reduce((s, t) => s + Number(t.total), 0);

    document.getElementById('navTotalProduk').innerText = totalVarian;
    document.getElementById('statTotalStok').innerText = totalStok;
    document.getElementById('statVarian').innerText = totalVarian + ' Item';
    document.getElementById('statTotalTrx').innerText = appData.transaksi.length;
    document.getElementById('statPelanggan').innerText = `${appData.pelanggan.length} Pelanggan Terdaftar`;
    document.getElementById('statPendapatan').innerText = 'Rp ' + totalPendapatan.toLocaleString('id-ID');
    renderCharts();
}

function renderCharts() {
    const labels = KATEGORI_CONFIG.map(c => c.namaSingkat);
    const stokData = KATEGORI_CONFIG.map(c => (appData[c.key] || []).reduce((s, i) => s + Number(i.stok), 0));
    const colors = ['#1e429f', '#0284c7', '#059669', '#d97706', '#dc2626', '#64748b', '#334155', '#7c3aed'];

    const ctxBar = document.getElementById('barChart');
    if (barChartInstance) barChartInstance.destroy();
    barChartInstance = new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{ label: 'Stok (Pcs)', data: stokData, backgroundColor: colors, borderRadius: 6 }]
        },
        options: { plugins: { legend: { display: false } } }
    });

    const jualData = KATEGORI_CONFIG.map(c =>
        appData.transaksi.filter(t => t.kategori.toLowerCase() === c.namaSingkat.toLowerCase()).reduce((s, t) => s + Number(t.qty), 0)
    );

    const ctxDoughnut = document.getElementById('doughnutChart');
    if (doughnutChartInstance) doughnutChartInstance.destroy();
    doughnutChartInstance = new Chart(ctxDoughnut, {
        type: 'doughnut',
        data: { labels: labels, datasets: [{ data: jualData, backgroundColor: colors }] }
    });
}

function renderTabelPelanggan() {
    const tbody = document.querySelector('#tabelPelanggan tbody');
    tbody.innerHTML = '';
    appData.pelanggan.forEach((p, idx) => {
        tbody.innerHTML += `
            <tr>
                <td>${idx + 1}</td>
                <td><div class="fw-bold">${p.nama}</div><div class="small text-muted">${p.kode}</div></td>
                <td>${p.noHp}</td>
                <td>${p.alamat}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="bukaModalPelanggan(${p.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-outline-danger" onclick="hapusData('pelanggan', ${p.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`;
    });
}

function renderTabelTransaksi() {
    const tbody = document.querySelector('#tabelTransaksi tbody');
    tbody.innerHTML = '';
    appData.transaksi.forEach((t, idx) => {
        tbody.innerHTML += `
            <tr>
                <td>${idx + 1}</td>
                <td><div class="fw-bold">${t.noFaktur}</div><div class="small text-muted">${t.tanggal}</div></td>
                <td>${t.pelanggan}</td>
                <td><span class="badge bg-secondary">${t.kategori}</span> ${t.produk}</td>
                <td>${t.qty}</td>
                <td class="fw-bold text-success">Rp ${Number(t.total).toLocaleString('id-ID')}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="bukaModalTransaksi(${t.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-outline-danger" onclick="hapusData('transaksi', ${t.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`;
    });
}

function bukaModalPakaian(kategori, id = null) {
    editContext = { tipe: 'pakaian', kategori, id };
    const cfg = KATEGORI_CONFIG.find(c => c.key === kategori);
    const nextNum = String((appData[kategori]?.length || 0) + 1).padStart(3, '0');
    const item = id ? appData[kategori].find(x => x.id === id) : { kode: `${cfg.prefix}-${nextNum}`, nama: '', ukuran: 'L', bahan: '', harga: '', stok: '' };

    document.getElementById('modalTitle').innerText = `${id ? 'Edit / Ganti' : 'Tambah'} Data ${cfg.namaSingkat}`;
    document.getElementById('modalBody').innerHTML = `
        <div class="mb-2"><label class="form-label small fw-bold">Kode Produk</label><input type="text" id="fKode" class="form-control" value="${item.kode}" required></div>
        <div class="mb-2"><label class="form-label small fw-bold">Nama ${cfg.namaSingkat}</label><input type="text" id="fNama" class="form-control" value="${item.nama}" required></div>
        <div class="mb-2"><label class="form-label small fw-bold">Bahan & Warna</label><input type="text" id="fBahan" class="form-control" value="${item.bahan || ''}" placeholder="Contoh: Katun / Navy" required></div>
        <div class="row g-2">
            <div class="col-4"><label class="form-label small fw-bold">Ukuran</label><input type="text" id="fUkuran" class="form-control" value="${item.ukuran}" required></div>
            <div class="col-4"><label class="form-label small fw-bold">Harga (Rp)</label><input type="number" id="fHarga" class="form-control" value="${item.harga}" required></div>
            <div class="col-4"><label class="form-label small fw-bold">Stok</label><input type="number" id="fStok" class="form-control" value="${item.stok}" required></div>
        </div>`;
    modalInstance = new bootstrap.Modal(document.getElementById('crudModal'));
    modalInstance.show();
}

function bukaModalPelanggan(id = null) {
    editContext = { tipe: 'pelanggan', kategori: 'pelanggan', id };
    const p = id ? appData.pelanggan.find(x => x.id === id) : { kode: 'PLG-0' + (appData.pelanggan.length + 1), nama: '', noHp: '', alamat: '' };
    document.getElementById('modalTitle').innerText = `${id ? 'Edit' : 'Tambah'} Data Pelanggan`;
    document.getElementById('modalBody').innerHTML = `
        <div class="mb-2"><label class="form-label small fw-bold">ID Pelanggan</label><input type="text" id="pKode" class="form-control" value="${p.kode}" required></div>
        <div class="mb-2"><label class="form-label small fw-bold">Nama Lengkap</label><input type="text" id="pNama" class="form-control" value="${p.nama}" required></div>
        <div class="mb-2"><label class="form-label small fw-bold">No. HP / WhatsApp</label><input type="text" id="pHp" class="form-control" value="${p.noHp}" required></div>
        <div class="mb-2"><label class="form-label small fw-bold">Alamat</label><input type="text" id="pAlamat" class="form-control" value="${p.alamat}" required></div>`;
    modalInstance = new bootstrap.Modal(document.getElementById('crudModal'));
    modalInstance.show();
}

function bukaModalTransaksi(id = null) {
    editContext = { tipe: 'transaksi', kategori: 'transaksi', id };
    const t = id ? appData.transaksi.find(x => x.id === id) : { noFaktur: 'TRX-202600' + (appData.transaksi.length + 1), tanggal: '2026-12-07', pelanggan: '', kategori: 'Kemeja', produk: '', qty: 1, total: '' };
    const optionsHtml = KATEGORI_CONFIG.map(c => `<option ${t.kategori===c.namaSingkat?'selected':''}>${c.namaSingkat}</option>`).join('');

    document.getElementById('modalTitle').innerText = `${id ? 'Edit' : 'Tambah'} Transaksi Penjualan`;
    document.getElementById('modalBody').innerHTML = `
        <div class="row g-2 mb-2">
            <div class="col-6"><label class="form-label small fw-bold">No. Faktur</label><input type="text" id="tFaktur" class="form-control" value="${t.noFaktur}" required></div>
            <div class="col-6"><label class="form-label small fw-bold">Tanggal</label><input type="date" id="tTanggal" class="form-control" value="${t.tanggal}" required></div>
        </div>
        <div class="mb-2"><label class="form-label small fw-bold">Nama Pelanggan</label><input type="text" id="tPelanggan" class="form-control" value="${t.pelanggan}" required></div>
        <div class="row g-2 mb-2">
            <div class="col-5"><label class="form-label small fw-bold">Jenis Pakaian</label>
                <select id="tKategori" class="form-select">${optionsHtml}</select>
            </div>
            <div class="col-7"><label class="form-label small fw-bold">Nama Pakaian</label><input type="text" id="tProduk" class="form-control" value="${t.produk}" required></div>
        </div>
        <div class="row g-2">
            <div class="col-4"><label class="form-label small fw-bold">Qty</label><input type="number" id="tQty" class="form-control" value="${t.qty}" required></div>
            <div class="col-8"><label class="form-label small fw-bold">Total Harga (Rp)</label><input type="number" id="tTotal" class="form-control" value="${t.total}" required></div>
        </div>`;
    modalInstance = new bootstrap.Modal(document.getElementById('crudModal'));
    modalInstance.show();
}

function simpanModal(e) {
    e.preventDefault();
    const { tipe, kategori, id } = editContext;
    if (tipe === 'pakaian') {
        const obj = { id: id || Date.now(), kode: document.getElementById('fKode').value, nama: document.getElementById('fNama').value, bahan: document.getElementById('fBahan').value, ukuran: document.getElementById('fUkuran').value, harga: Number(document.getElementById('fHarga').value), stok: Number(document.getElementById('fStok').value) };
        if (id) appData[kategori] = appData[kategori].map(x => x.id === id ? obj : x);
        else appData[kategori].push(obj);
    } else if (tipe === 'pelanggan') {
        const obj = { id: id || Date.now(), kode: document.getElementById('pKode').value, nama: document.getElementById('pNama').value, noHp: document.getElementById('pHp').value, alamat: document.getElementById('pAlamat').value };
        if (id) appData.pelanggan = appData.pelanggan.map(x => x.id === id ? obj : x);
        else appData.pelanggan.push(obj);
    } else if (tipe === 'transaksi') {
        const obj = { id: id || Date.now(), noFaktur: document.getElementById('tFaktur').value, tanggal: document.getElementById('tTanggal').value, pelanggan: document.getElementById('tPelanggan').value, kategori: document.getElementById('tKategori').value, produk: document.getElementById('tProduk').value, qty: Number(document.getElementById('tQty').value), total: Number(document.getElementById('tTotal').value) };
        if (id) appData.transaksi = appData.transaksi.map(x => x.id === id ? obj : x);
        else appData.transaksi.push(obj);
    }
    modalInstance.hide();
    simpanKeStorage();
}

function hapusData(kategori, id) {
    if (confirm('Yakin ingin menghapus data ini?')) {
        appData[kategori] = appData[kategori].filter(x => x.id !== id);
        simpanKeStorage();
    }
}

function filterTabel(tableId, keyword) {
    const filter = keyword.toLowerCase();
    document.querySelectorAll(`#${tableId} tbody tr`).forEach(tr => {
        tr.style.display = tr.innerText.toLowerCase().includes(filter) ? '' : 'none';
    });
}

function updateKopLaporan() {
    const toko = document.getElementById('setNamaToko').value;
    document.getElementById('viewNamaToko').innerText = toko;
    document.getElementById('viewSubToko').innerText = toko;
    document.getElementById('viewKotaTgl').innerText = document.getElementById('setKotaTgl').value;
    document.getElementById('viewManajer').innerText = document.getElementById('setManajer').value;
    document.getElementById('viewNip').innerText = document.getElementById('setNip').value;
}

function renderLaporan() {
    let totalStok = 0;
    KATEGORI_CONFIG.forEach(c => totalStok += (appData[c.key] || []).reduce((s, i) => s + Number(i.stok), 0));
    const totalUang = appData.transaksi.reduce((s, t) => s + Number(t.total), 0);

    document.getElementById('lapTotalTrx').innerText = appData.transaksi.length;
    document.getElementById('lapTotalStok').innerText = totalStok + ' Pcs';
    document.getElementById('lapTotalUang').innerText = 'Rp ' + totalUang.toLocaleString('id-ID');

    const tbody = document.getElementById('tbodyLaporan');
    tbody.innerHTML = '';
    appData.transaksi.forEach((t, idx) => {
        tbody.innerHTML += `
            <tr>
                <td class="text-center">${idx + 1}</td>
                <td>${t.noFaktur}</td>
                <td>${t.tanggal}</td>
                <td>${t.pelanggan}</td>
                <td>${t.kategori}</td>
                <td>${t.produk}</td>
                <td class="text-center">${t.qty}</td>
                <td class="text-end">Rp ${Number(t.total).toLocaleString('id-ID')}</td>
            </tr>`;
    });
}

function unduhPDF() {
    const element = document.getElementById('areaCetakPDF');
    html2pdf().set({
        margin: 10,
        filename: 'Laporan_Penjualan_Pakaian_8_Kategori.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    }).from(element).save();
}

document.addEventListener('DOMContentLoaded', renderSemua);
