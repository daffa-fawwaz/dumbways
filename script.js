const form = document.getElementById("pengeluaranForm");
const pengeluaranList = document.getElementById("pengeluaranList");
const warning = document.getElementById("warning");
const pengeluaran = document.getElementById("pengeluaran");

let objectArrayPengeluaran =
  JSON.parse(localStorage.getItem("pengeluaran")) || [];

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const namaPengeluaran = document.getElementById("namaPengeluaran").value;
  const nominalPengeluaran = document.getElementById("nominalPengeluaran").value;

  if (namaPengeluaran == "") {
    warning.innerHTML = `
    <div class="alert alert-danger alert-dismissible fade show mb-3">
        Nama pengeluaran wajib diisi
    </div>
    `;
    form.reset();
    return;
  }

  if (nominalPengeluaran == "") {
    warning.innerHTML = `
    <div class="alert alert-danger alert-dismissible fade show mb-3">
    Nama pengeluaran wajib diisi
    </div>
    `;
    form.reset();
    return;
  }

  insertData();
  renderPengeluaran();
  pengeluaran.innerHTML = hitungPengeluaran();
  form.reset();

  function insertData() {
    const objectPengeluaran = {
      id: objectArrayPengeluaran.length + 1,
      nama: namaPengeluaran,
      nominal: nominalPengeluaran,
    };

    objectArrayPengeluaran.push(objectPengeluaran);
    localStorage.setItem("pengeluaran", JSON.stringify(objectArrayPengeluaran));
  }
});

function hitungPengeluaran() {
  let total = 0;
  for (object of objectArrayPengeluaran) {
    total += Number(object.nominal);
  }
  return formatRupiah(total);
}

function renderPengeluaran() {
  let listHtml = "";

  for (object of objectArrayPengeluaran) {
    listHtml += `<li class="list-group-item d-flex justify-content-between align-items-center">
  <div>
    <h6 class="mb-1 fw-bold">${object.nama}</h6>
    <small class="text-muted">Pengeluaran</small>
  </div>

  <span class="badge bg-danger fs-6">
    Rp ${formatRupiah(Number(object.nominal))}
  </span>
</li>
        `;
  }

  pengeluaranList.innerHTML = listHtml;
}

function formatRupiah(angka) {
  angkaConvert = Number(angka);
  return `Rp ${new Intl.NumberFormat("id-ID").format(angkaConvert)}`;
}

renderPengeluaran();
pengeluaran.innerHTML = hitungPengeluaran();
