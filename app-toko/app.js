document.addEventListener("DOMContentLoaded", function() {

    // ambil data
    function loadData() {
        fetch("http://localhost/api-toko/get_barang.php")
        .then(res => res.json())
        .then(data => {
            let isi = "";
            let no = 1;

            data.forEach(item => {
                isi += `
                    <tr>
                        <td>${no++}</td>
                        <td>${item.nama_barang}</td>
                        <td>${item.harga}</td>
                    </tr>
                `;
            });

            let tabel = document.getElementById("dataBarang");

            if (tabel) {
                tabel.innerHTML = isi;
            }

            document.getElementById("dataBarang").innerHTML = isi;
        });
    }

    // submit form TANPA reload
    document.getElementById("formBarang").addEventListener("submit", function(e) {
        e.preventDefault();

        let nama = document.getElementById("nama_barang").value;
        let harga = document.getElementById("harga").value;

        let formData = new FormData();
        formData.append("nama_barang", nama);
        formData.append("harga", harga);

        fetch("http://localhost/api-toko/tambah_barang.php", {
            method: "POST",
            body: formData
        })
        .then(res => res.json())
        .then(res => {
            if (res.status === "success") {
                alert("Berhasil tambah data");

                document.getElementById("formBarang").reset();

                loadData();
            } else {
                alert("❌ " + res.message);
            }
        });
    });

    // jalankan pertama kali
    loadData();

});