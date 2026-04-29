<?php
$conn = mysqli_connect("localhost", "root", "", "database_toko");

$query = mysqli_query($conn, "SELECT * FROM barang");

$data = [];

while($row = mysqli_fetch_assoc($query)){
    $data[] = $row;
}

echo json_encode($data);
?>