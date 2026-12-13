<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");


$conn = new mysqli("localhost", "hybrid_[NRP]", "ubaya", "hybrid_[NRP]");
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["result" => "error", "message" => "Koneksi database gagal"]);
    exit;
}

$sql = "SELECT * FROM products";
$result = $conn->query($sql);

$data = array();
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}
echo json_encode($data);
$conn->close();
?>
