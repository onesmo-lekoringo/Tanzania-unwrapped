<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    
    $name = strip_tags($data["name"] ?? "Anonymous");
    $email = filter_var($data["email"] ?? "", FILTER_SANITIZE_EMAIL);
    $to = "info@tanzaniaunwrapped.com";
    
    // Check if it's a Trip Proposal or a simple Contact message
    if (isset($data["interests"])) {
        $subject = "New Trip Proposal Design: $name";
        $email_content = "--- TRIP DESIGN PROPOSAL ---\n\n";
        $email_content .= "Name: $name\n";
        $email_content .= "Email: $email\n";
        if (!empty($data["packageTitle"])) {
            $email_content .= "Selected Package: " . $data["packageTitle"] . "\n";
        }
        $email_content .= "What draws them to Tanzania: " . ($data["interests"] ?? "N/A") . "\n";
        $email_content .= "Group Type: " . ($data["group"] ?? "N/A") . "\n";
        $email_content .= "Travelers: " . ($data["travelerCount"] ?? "1") . "\n";
        $email_content .= "Duration: " . ($data["duration"] ?? "N/A") . "\n";
        $email_content .= "Comfort Style: " . ($data["comfort"] ?? "N/A") . "\n";
        $email_content .= "Target Budget: $" . ($data["budget"] ?? "N/A") . "\n\n";
        $email_content .= "Extra Notes:\n" . ($data["notes"] ?? "None") . "\n";
    } else {
        $subject = "New Contact Form Message: $name";
        $email_content = "--- CONTACT FORM MESSAGE ---\n\n";
        $email_content .= "Name: $name\n";
        $email_content .= "Email: $email\n\n";
        $email_content .= "Message:\n" . ($data["message"] ?? "No message content") . "\n";
    }
    
    $headers = "From: info@tanzaniaunwrapped.com\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();

    if (mail($to, $subject, $email_content, $headers)) {
        echo json_encode(["status" => "success", "message" => "Enquiry sent successfully"]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Server failed to send email"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method not allowed"]);
}
?>
