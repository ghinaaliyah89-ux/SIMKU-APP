//INDEX.HTML
// SPLASH
function startApp() {
  document.getElementById("splash").style.display = "none";
  showPage("landing");
}

// PINDAH HALAMAN
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => {
    p.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

// LOADING
function goLoading(callback) {
  showPage("loadingPage");
  setTimeout(callback, 1500);
}

// LOGIN
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    alert("ISI DULU 😭");
    return;
  }

  goLoading(() => {
    window.location.href = "home.html";
  });
}

// REGISTER
function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  if (!name || !email || !password) {
    alert("ISI DULU 😭");
    return;
  }

  goLoading(() => {
    alert("Register berhasil!");
    showPage("login");
  });
}

// AMBIL DATA
let data = JSON.parse(localStorage.getItem("pengeluaran")) || [];
let editIndex = null;

// ELEMENT
const statusBox = document.getElementById("statusBox");

// LIMIT (100rb)
const LIMIT = 100000;

// FORMAT RUPIAH
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

// RENDER DATA
function renderData() {
  const list = document.getElementById("listPengeluaran");
  const totalEl = document.getElementById("total");

  if (!list) return;

  list.innerHTML = "";
  let total = 0;

  data.forEach((item, i) => {
    total += Number(item.harga);

    list.innerHTML += `
      <div class="bg-white text-black p-3 rounded mb-2 flex justify-between items-center">
        
        <div>
          <p class="font-semibold">${item.nama}</p>
          <p class="text-xs text-gray-500">${item.tanggal}</p>
        </div>

        <div class="flex items-center gap-3">
          <span>${formatRupiah(item.harga)}</span>

          <button onclick="editData(${i})" class="text-blue-500 text-sm">edit</button>
          <button onclick="hapusData(${i})" class="text-red-500 text-sm">hapus</button>
        </div>

      </div>
    `;
  });

  // TOTAL
  if (totalEl) {
    totalEl.innerText = formatRupiah(total);
  }

  // 🔥 NOTIFIKASI (INI YANG KAMU CARI)
  if (statusBox) {
    if (total > LIMIT) {
      statusBox.innerText = "🚨 BOROS! UANG HABIS!";
      statusBox.className = "bg-red-900 text-white p-4 rounded mb-4 text-center";
    } else {
      statusBox.innerText = "✔ pengeluaran hari ini masih aman";
      statusBox.className = "bg-red-700 text-white p-4 rounded mb-4 text-center";
    }
  }

  // SIMPAN
  localStorage.setItem("pengeluaran", JSON.stringify(data));
}

// SIMPAN DATA
function simpanData() {
  const nama = document.getElementById("inputNama").value;
  const harga = document.getElementById("inputHarga").value;
  const tanggal = document.getElementById("inputTanggal").value;

  if (!nama || !harga || !tanggal) {
    alert("Isi semua dulu 😭");
    return;
  }

  const item = { nama, harga, tanggal };

  if (editIndex === null) {
    data.push(item);
  } else {
    data[editIndex] = item;
    editIndex = null;
  }

  renderData();
  closePopup();

  // reset input
  document.getElementById("inputNama").value = "";
  document.getElementById("inputHarga").value = "";
  document.getElementById("inputTanggal").value = "";
}

// EDIT
function editData(i) {
  editIndex = i;

  document.getElementById("inputNama").value = data[i].nama;
  document.getElementById("inputHarga").value = data[i].harga;
  document.getElementById("inputTanggal").value = data[i].tanggal;

  openTambah();
}

// HAPUS
function hapusData(i) {
  if (confirm("Yakin mau hapus?")) {
    data.splice(i, 1);
    renderData();
  }
}

// POPUP
function openTambah() {
  document.getElementById("popupTambah").classList.remove("hidden");
}

function closePopup() {
  document.getElementById("popupTambah").classList.add("hidden");
}

// LOAD AWAL
window.onload = function () {
  renderData();
};