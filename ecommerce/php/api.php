<?php
require_once 'config.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

$method = $_SERVER['REQUEST_METHOD'];
$request = explode('/', trim($_SERVER['PATH_INFO'], '/'));

switch ($method) {
    case 'GET':
        handleGetRequest($request);
        break;
    case 'POST':
        handlePostRequest($request);
        break;
    case 'PUT':
        handlePutRequest($request);
        break;
    case 'DELETE':
        handleDeleteRequest($request);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

function handleGetRequest($request) {
    if (empty($request[0])) {
        jsonResponse(['error' => 'Resource not specified'], 400);
    }

    switch ($request[0]) {
        case 'products':
            getProducts($request);
            break;
        case 'orders':
            getOrders($request);
            break;
        case 'users':
            getUsers($request);
            break;
        case 'affiliates':
            getAffiliates($request);
            break;
        default:
            jsonResponse(['error' => 'Resource not found'], 404);
    }
}

function handlePostRequest($request) {
    if (empty($request[0])) {
        jsonResponse(['error' => 'Resource not specified'], 400);
    }

    switch ($request[0]) {
        case 'products':
            createProduct();
            break;
        case 'orders':
            createOrder();
            break;
        case 'users':
            createUser();
            break;
        case 'affiliates':
            createAffiliate();
            break;
        default:
            jsonResponse(['error' => 'Resource not found'], 404);
    }
}

function getProducts($request) {
    $json = file_get_contents('products.json');
    $data = json_decode($json, true);

    if (isset($request[1])) {
        // Get specific product
        $productId = (int)$request[1];
        foreach ($data['products'] as $product) {
            if ($product['id'] == $productId) {
                jsonResponse($product);
            }
        }
        jsonResponse(['error' => 'Product not found'], 404);
    } else {
        // Get all products
        jsonResponse($data);
    }
}

function createProduct() {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        jsonResponse(['error' => 'Invalid input'], 400);
    }

    $json = file_get_contents('products.json');
    $data = json_decode($json, true);
    
    // Generate new ID
    $newId = 1;
    if (!empty($data['products'])) {
        $ids = array_column($data['products'], 'id');
        $newId = max($ids) + 1;
    }
    
    $product = [
        'id' => $newId,
        'title' => $input['title'],
        'price' => $input['price'],
        'image' => $input['image'],
        'description' => $input['description'],
        'category' => $input['category'],
        'stock' => $input['stock'],
        'rating' => $input['rating']
    ];
    
    $data['products'][] = $product;
    
    file_put_contents('products.json', json_encode($data, JSON_PRETTY_PRINT));
    jsonResponse($product, 201);
}

function getOrders($request) {
    // Mock orders data
    $orders = [
        [
            'id' => 1,
            'order_id' => 'ORD-001',
            'customer' => 'John Doe',
            'date' => '2026-01-15',
            'amount' => 129.99,
            'status' => 'completed',
            'items' => [
                ['product_id' => 1, 'name' => 'Wireless Headphones', 'quantity' => 1, 'price' => 99.99],
                ['product_id' => 4, 'name' => 'Gaming Mouse', 'quantity' => 1, 'price' => 29.99]
            ]
        ],
        [
            'id' => 2,
            'order_id' => 'ORD-002',
            'customer' => 'Jane Smith',
            'date' => '2026-02-03',
            'amount' => 89.50,
            'status' => 'shipped',
            'items' => [
                ['product_id' => 3, 'name' => 'Bluetooth Speaker', 'quantity' => 1, 'price' => 89.50]
            ]
        ]
    ];

    if (isset($request[1])) {
        // Get specific order
        $orderId = (int)$request[1];
        foreach ($orders as $order) {
            if ($order['id'] == $orderId) {
                jsonResponse($order);
            }
        }
        jsonResponse(['error' => 'Order not found'], 404);
    } else {
        // Get all orders
        jsonResponse(['orders' => $orders]);
    }
}

function getUsers($request) {
    // Mock users data
    $users = [
        ['id' => 1, 'name' => 'John Doe', 'email' => 'john@example.com', 'role' => 'user'],
        ['id' => 2, 'name' => 'Jane Smith', 'email' => 'jane@example.com', 'role' => 'user'],
        ['id' => 3, 'name' => 'Admin User', 'email' => 'admin@example.com', 'role' => 'admin']
    ];

    jsonResponse(['users' => $users]);
}

function getAffiliates($request) {
    // Mock affiliates data
    $affiliates = [
        ['id' => 1, 'name' => 'Affiliate Partner 1', 'email' => 'partner1@example.com', 'referrals' => 15, 'earnings' => 245.67],
        ['id' => 2, 'name' => 'Affiliate Partner 2', 'email' => 'partner2@example.com', 'referrals' => 8, 'earnings' => 123.45]
    ];

    jsonResponse(['affiliates' => $affiliates]);
}

function createOrder() {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        jsonResponse(['error' => 'Invalid input'], 400);
    }

    // In a real application, we would save to database
    $order = [
        'id' => rand(1000, 9999),
        'order_id' => 'ORD-' . rand(1000, 9999),
        'customer' => $input['customer'],
        'date' => date('Y-m-d'),
        'amount' => $input['amount'],
        'status' => 'pending',
        'items' => $input['items']
    ];

    jsonResponse($order, 201);
}

function createUser() {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        jsonResponse(['error' => 'Invalid input'], 400);
    }

    $user = [
        'id' => rand(100, 999),
        'name' => $input['name'],
        'email' => $input['email'],
        'role' => 'user'
    ];

    jsonResponse($user, 201);
}

function createAffiliate() {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        jsonResponse(['error' => 'Invalid input'], 400);
    }

    $affiliate = [
        'id' => rand(100, 999),
        'name' => $input['name'],
        'email' => $input['email'],
        'referral_code' => 'AF' . strtoupper(substr(md5(uniqid()), 0, 6))
    ];

    jsonResponse($affiliate, 201);
}
?>