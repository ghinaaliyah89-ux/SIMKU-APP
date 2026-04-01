let data = JSON.parse(localStorage.getItem("pengeluaran")) || [];
let editIndex = null;
let hapusIndex = null;
const LIMIT = 100;

const list = document.getElementById("listPengeluaran");
const totalEl = document.getElementById("total");
const statusBox = document.getElementById("statusBox");

const formatRupiah = n => "Rp " + Number(n).toLocaleString("id-ID");

// RENDER
function renderData() {
  list.innerHTML = "";
  let total = 0;

  data.forEach((item, i) => {
    total += +item.harga;

    list.innerHTML += `
      <div class="bg-white text-black p-2 rounded mb-2 flex justify-between items-center">
        <span>${item.nama}</span>
        <span>${formatRupiah(item.harga)}</span>
        <span>${item.tanggal}</span>
        <div class="flex gap-2">
          <button onclick="editData(${i})" class="text-red-500 font-bold">edit</button>
          <button onclick="openHapus(${i})" class="text-red-500 font-bold">hapus</button>
        </div>
      </div>
    `;
  });

  totalEl.innerText = formatRupiah(total);

  statusBox.innerText = total > LIMIT
    ? "🚨 BOROS! UANG HABIS!"
    : "✔ pengeluaran hari ini masih aman";

  statusBox.className = `text-white p-4 rounded mb-2 text-center ${
    total > LIMIT ? "bg-red-900" : "bg-red-700"
  }`;

  localStorage.setItem("pengeluaran", JSON.stringify(data));
}

// SIMPAN
function simpanData() {
  const nama = inputNama.value;
  const harga = inputHarga.value;
  const tanggal = inputTanggal.value;

  if (!nama || !harga || !tanggal) return alert("Isi semua dulu!");

  const item = { nama, harga, tanggal };

  editIndex === null ? data.push(item) : data[editIndex] = item;
  editIndex = null;

  renderData();
  closePopup();

  inputNama.value = inputHarga.value = inputTanggal.value = "";
}

// EDIT
function editData(i) {
  editIndex = i;
  inputNama.value = data[i].nama;
  inputHarga.value = data[i].harga;
  inputTanggal.value = data[i].tanggal;
  openTambah();
}

// HAPUS
function openHapus(i) {
  hapusIndex = i;
  popupHapus.classList.remove("hidden");
}

function konfirmasiHapus() {
  if (hapusIndex !== null) data.splice(hapusIndex, 1);
  hapusIndex = null;
  renderData();
  closePopup();
}

// POPUP
function openTambah() {
  popupTambah.classList.remove("hidden");
}

function closePopup() {
  document.getElementById("popupTambah").classList.add("hidden");
  document.getElementById("popupHapus").classList.add("hidden");
  document.getElementById("popupProfil").classList.add("hidden");
}

function openProfil() {
  document.getElementById("popupProfil").classList.remove("hidden");
}

function openTambah() {
  document.getElementById("popupTambah").classList.remove("hidden");
}

function openHapus(index) {
  hapusIndex = index;
  document.getElementById("popupHapus").classList.remove("hidden");
}
if (!email || !password) {
  document.getElementById("errorLogin").classList.remove("hidden");
  return;
}
function showPage(id) {
  const target = document.getElementById(id);

  if (!target) {
    console.error("Page tidak ditemukan:", id);
    return;
  }

  document.querySelectorAll(".page").forEach(p => {
    p.classList.remove("active");
  });

  target.classList.add("active");
}
renderData();

// buka popup
function openTambah() {
  document.getElementById("popupTambah").classList.remove("hidden");
}

// tutup popup
function closePopup() {
  document.getElementById("popupTambah").classList.add("hidden");
}

// simpan data
function simpanData() {
  const nama = document.getElementById("inputNama").value;
  const harga = document.getElementById("inputHarga").value;

  if (!nama || !harga) {
    alert("Isi dulu 😭");
    return;
  }

  data.push({ nama, harga });

  render();
  closePopup();
}

// tampilkan data
function render() {
  let list = document.getElementById("listPengeluaran");
  list.innerHTML = "";

  let total = 0;

  data.forEach(item => {
    total += parseInt(item.harga);

    list.innerHTML += `
      <div class="flex justify-between bg-white text-black p-2 rounded mb-2">
        <span>${item.nama}</span>
        <span>Rp ${item.harga}</span>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Rp " + total;
}
