"use strict";
const data = [
    {
        id: 1,
        nama: "daffa",
        kelas: "X RPL 1",
        nilai: 80,
    },
    {
        id: 2,
        nama: "fawwaz",
        kelas: "X RPL 1",
        nilai: 70,
    },
    {
        id: 3,
        nama: "zyy",
        kelas: "X RPL 2",
        nilai: 85,
    },
    {
        id: 4,
        nama: "fawwazy",
        kelas: "X RPL 2",
        nilai: 50,
    },
    {
        id: 5,
        nama: "andi",
        kelas: "XI RPL 1",
        nilai: 90,
    },
    {
        id: 6,
        nama: "budi",
        kelas: "XI RPL 1",
        nilai: 75,
    },
    {
        id: 7,
        nama: "citra",
        kelas: "XI RPL 2",
        nilai: 88,
    },
    {
        id: 8,
        nama: "dina",
        kelas: "XI RPL 2",
        nilai: 65,
    },
    {
        id: 9,
        nama: "eko",
        kelas: "XII RPL 1",
        nilai: 92,
    },
    {
        id: 10,
        nama: "fitri",
        kelas: "XII RPL 1",
        nilai: 78,
    },
    {
        id: 11,
        nama: "gilang",
        kelas: "XII RPL 2",
        nilai: 81,
    },
    {
        id: 12,
        nama: "hani",
        kelas: "XII RPL 2",
        nilai: 69,
    },
    {
        id: 13,
        nama: "indra",
        kelas: "XII TKJ 1",
        nilai: 95,
    },
];
const inputText = document.getElementById("searchInput");
const studentTable = document.getElementById("studentTable");
const averageScore = document.getElementById("averageScore");
let jumlahData = data.reduce((sum, data) => {
    return sum + data.nilai;
}, 0);
let panjangData = data.length;
function seacrh() {
    inputText.addEventListener("input", function () {
        const keyword = inputText.value.toLowerCase();
        const filterName = data.filter((d) => {
            return d.nama.toLowerCase().includes(keyword);
        });
        let htmlTableSeacrh = filterName
            .map((d) => `<tr>
                <td>${d.id}</td>
                <td>${d.nama}</td>
                <td>${d.kelas}</td>
                <td>
    ${d.nilai >= 75
            ? `<span class="bg-success p-2 text-white rounded">${d.nilai}</span>`
            : `<span class="bg-danger p-2 text-white rounded">${d.nilai}</span>`}
  </td>
              </tr>`)
            .join("");
        studentTable.innerHTML = htmlTableSeacrh;
        console.log(filterName);
    });
}
function renderData() {
    const htmlTable = data
        .map((d) => `
      <tr>
        <td>${d.id}</td>
        <td>${d.nama}</td>
        <td>${d.kelas}</td>
        <td>
          ${d.nilai >= 75
        ? `<span class="bg-success p-2 text-white rounded">${d.nilai}</span>`
        : `<span class="bg-danger p-2 text-white rounded">${d.nilai}</span>`}
        </td>
      </tr>
    `)
        .join("");
    studentTable.innerHTML = htmlTable;
}
function hitungRata(jumlah, panjang) {
    return jumlah / panjang;
}
const rataRata = hitungRata(jumlahData, panjangData).toFixed(2);
averageScore.innerHTML = rataRata;
renderData();
seacrh();
//# sourceMappingURL=script.js.map