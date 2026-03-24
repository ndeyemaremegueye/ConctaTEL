<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$contacts = [
    [
        "id" => 1,
        "name" => ["formatted" => "Fatou Diop"],
        "displayName" => "Fatou Diop",
        "phoneNumbers" => [["type" => "mobile", "value" => "770000001"]],
        "emails" => [["type" => "email", "value" => "fatou@example.com"]],
        "organizations" => [["name" => "Akilee", "title" => "Developpeur"]]
    ],
    [
        "id" => 2,
        "name" => ["formatted" => "Mareme Ndiaye"],
        "displayName" => "Mareme Ndiaye",
        "phoneNumbers" => [["type" => "mobile", "value" => "770000002"]],
        "emails" => [["type" => "email", "value" => "mareme@example.com"]],
        "organizations" => [["name" => "Orange Sénégal", "title" => "Manager"]]
    ],
    [
        "id" => 3,
        "name" => ["formatted" => "Abdou Faye"],
        "displayName" => "Abdou Faye",
        "phoneNumbers" => [["type" => "mobile", "value" => "770000003"]],
        "emails" => [["type" => "email", "value" => "abdoufaye@example.com"]],
        "organizations" => [["name" => "Sen'Com", "title" => "Ingénieur"]]
    ],
    [
        "id" => 4,
        "name" => ["formatted" => "Astou Dieng"],
        "displayName" => "Astou Dieng",
        "phoneNumbers" => [["type" => "mobile", "value" => "770000004"]],
        "emails" => [["type" => "email", "value" => "astou@example.com"]],
        "organizations" => [["name" => "Senelec", "title" => "Technicien"]]
    ],
    [
        "id" => 5,
        "name" => ["formatted" => "Cheikh Ndiaye"],
        "displayName" => "Cheikh Ndiaye",
        "phoneNumbers" => [["type" => "mobile", "value" => "770000005"]],
        "emails" => [["type" => "email", "value" => "cheikh@example.com"]],
        "organizations" => [["name" => "Sonatel", "title" => "Développeur"]]
    ]
];

echo json_encode($contacts);