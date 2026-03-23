<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include 'db.php';

// Get latest moderator record
$result = $conn->query("SELECT * FROM moderator ORDER BY id DESC LIMIT 1");

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();

    $current_id = $row['current_moderator_id'];
    $last_id = $row['last_moderator_id'];

    // Get current moderator details
    $current = null;
    if ($current_id) {
        $res = $conn->query("SELECT id, name, email FROM users WHERE id = $current_id");
        $current = $res->fetch_assoc();
    }

    // Get last moderator details
    $last = null;
    if ($last_id) {
        $res2 = $conn->query("SELECT id, name, email FROM users WHERE id = $last_id");
        $last = $res2->fetch_assoc();
    }

    echo json_encode([
        "success" => true,
        "current_moderator" => $current,
        "last_moderator" => $last,
        "current_moderator_name" => $current ? $current['name'] : null,
        "last_moderator_name" => $last ? $last['name'] : null
    ]);
} else {
    // No moderator yet
    echo json_encode([
        "success" => true,
        "current_moderator" => null,
        "last_moderator" => null
    ]);
}
?>
