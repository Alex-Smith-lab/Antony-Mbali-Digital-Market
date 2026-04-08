<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Antony Mbali Digital Market</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        body { background-color: #000000; color: white; }
        .product-card { background-color: #16a34a; } /* Green */
        .payment-section { background-color: #7e22ce; } /* Purple */
        .chat-area { background-color: #ffffff; color: #000; }
    </style>
</head>
<body>

    <nav class="p-4 border-b border-gray-800 flex justify-between items-center sticky top-0 bg-black z-50">
        <h1 class="text-2xl font-bold flex items-center">
            <i class="fas fa-shopping-basket mr-2"></i> Mbali Market
        </h1>
        <div class="space-x-4">
            <button onclick="showSection('market')" class="hover:text-green-400">Shop</button>
            <button onclick="showSection('history')" class="hover:text-green-400">History</button>
            <button onclick="showSection('chat')" class="hover:text-green-400">Chat</button>
            <button onclick="showSection('profile')" class="hover:text-green-400"><i class="fas fa-user-circle"></i></button>
        </div>
    </nav>

    <section id="market" class="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        </section>

    <div id="checkout-modal" class="fixed inset-0 bg-black bg-opacity-80 hidden flex items-center justify-center p-4">
        <div class="payment-section p-8 rounded-xl w-full max-max-w-md">
            <h2 class="text-2xl font-bold mb-4">Complete Purchase</h2>
            <div id="order-summary" class="mb-4 text-sm bg-purple-800 p-2 rounded"></div>
            
            <label class="block mb-2">Delivery Type:</label>
            <select id="delivery-type" class="w-full p-2 mb-4 text-black rounded" onchange="calculateTotal()">
                <option value="door">Door Delivery (Ksh 250)</option>
                <option value="pickup">Pick-up Point (Ksh 50)</option>
            </select>

            <button onclick="processMpesa()" class="w-full bg-green-500 py-3 rounded font-bold hover:bg-green-600">
                Pay with M-Pesa
            </button>
            <button onclick="closeModal()" class="w-full mt-2 text-sm">Cancel</button>
        </div>
    </div>

    <section id="chat" class="hidden p-6 max-w-2xl mx-auto">
        <div class="chat-area h-96 rounded-t-lg p-4 overflow-y-auto flex flex-col space-y-2" id="chat-messages">
            <p class="text-gray-500 italic">Start a conversation with Antony...</p>
        </div>
        <div class="flex">
            <input type="text" id="chat-input" class="flex-1 p-3 border-none outline-none text-black" placeholder="Type a message...">
            <button onclick="sendMessage()" class="bg-green-600 px-6">Send</button>
        </div>
        <a href="https://wa.me/254745067392" class="block text-center mt-4 text-green-400 underline">
            <i class="fab fa-whatsapp"></i> Chat on WhatsApp
        </a>
    </section>

    <section id="history" class="hidden p-6">
        <h2 class="text-xl mb-4">Purchasing History</h2>
        <div id="history-list" class="space-y-4"></div>
    </section>

    <section id="profile" class="hidden p-6 text-center">
        <div class="w-24 h-24 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">A</div>
        <h2 class="text-2xl">Antony Mbali</h2>
        <p class="text-gray-400">0745067392 | antonymbali51@gmail.com</p>
        <button class="mt-4 bg-red-600 px-4 py-2 rounded">Logout</button>
    </section>

    <script src="app.js"></script>
</body>
</html>
