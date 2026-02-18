<?php
include "config.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $fullName = $_POST["fullName"];
    $email = $_POST["email"];
    $phone = $_POST["phone"];
    $school = $_POST["school"];
    $grade = $_POST["grade"];
    $teamName = $_POST["teamName"];
    $role = $_POST["role"];
    $experience = $_POST["experience"];
    $motivation = $_POST["motivation"];

    $languages = "";
    if (isset($_POST["languages"])) {
        $languages = implode(", ", $_POST["languages"]);
    }

    $stmt = $conn->prepare("INSERT INTO registrations (full_name, email, phone, school, grade, team_name, role, languages, experience, motivation) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

    $stmt->bind_param("ssssssssss", $fullName, $email, $phone, $school, $grade, $teamName, $role, $languages, $experience, $motivation);

    if ($stmt->execute()) {
        echo "success";
    } else {
        echo "error";
    }

    $stmt->close();
    $conn->close();
}
?>
