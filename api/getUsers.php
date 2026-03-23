<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include 'db.php';

$sql = "SELECT id, name, email FROM users";
$result = $conn->query($sql);

$users = [];
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        // Assign a default role/avatar for now as they aren't in the DB schema yet
        $row['role'] = "Co-Founder";
        $row['avatar'] = "/images/dashboard/" . strtolower(explode(' ', $row['name'])[0]) . ".png";
        $users[] = $row;
    }
}

echo json_encode($users);
?>
