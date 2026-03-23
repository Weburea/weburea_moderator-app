<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include 'db.php';

// 1. Get current moderator to set as last_moderator
$current_res = $conn->query("SELECT current_moderator_id FROM moderator ORDER BY id DESC LIMIT 1");
$last_moderator_id = null;
if ($current_res->num_rows > 0) {
    $row = $current_res->fetch_assoc();
    $last_moderator_id = $row['current_moderator_id'];
}

// 2. Pick a random user (optional: exclude the last moderator)
$users_res = $conn->query("SELECT id FROM users");
if ($users_res->num_rows > 0) {
    $users = [];
    while($u = $users_res->fetch_assoc()) {
        $users[] = $u['id'];
    }
    
    // Simple random pick
    $new_moderator_id = $users[array_rand($users)];

    // 3. Insert into moderator table
    $sql = "INSERT INTO moderator (current_moderator_id, last_moderator_id) VALUES ($new_moderator_id, " . ($last_moderator_id ? $last_moderator_id : "NULL") . ")";
    
    if ($conn->query($sql) === TRUE) {
        // Get the name of the new moderator
        $res = $conn->query("SELECT name FROM users WHERE id = $new_moderator_id");
        $user_data = $res->fetch_assoc();
        
        echo json_encode([
            "success" => true,
            "current_moderator_name" => $user_data['name']
        ]);
    } else {
        echo json_encode(["success" => false, "error" => $conn->error]);
    }
} else {
    echo json_encode(["success" => false, "error" => "No users found in database"]);
}
?>
