<?php
header("Content-Type: application/json");
include "koneksi.php";

$nama = $_POST['nama_barang'] ?? '';
$harga = $_POST['harga'] ?? '';

if ($nama == '' || $harga == '') {
    echo json_encode(["status"=>"error","message"=>"Data kosong"]);
    exit;
}

$query = "INSERT INTO barang (nama_barang, harga) VALUES ('$nama','$harga')";
$result = mysqli_query($conn, $query);

if ($result) {
    echo json_encode(["status"=>"success"]);
} 
 else {
    echo json_encode(["status"=>"error","message"=>mysqli_error($conn)]);
}