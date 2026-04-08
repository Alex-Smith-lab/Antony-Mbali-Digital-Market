const goods = [
    { id: 1, name: "Smart Watch", price: 3500, img: "https://via.placeholder.com/150" },
    { id: 2, name: "Wireless Buds", price: 2000, img: "https://via.placeholder.com/150" },
    { id: 3, name: "Power Bank", price: 1500, img: "https://via.placeholder.com/150" }
];

let cart = null;
let history = [];

// Display Goods
function loadGoods() {
    const market = document.getElementById('market');
    market.innerHTML = goods.map(item => `
        <div class="product-card p-4 rounded-lg shadow-lg">
            <img src="${item.img}" class="w-full h-40 object-cover rounded mb-2">
            <h3 class="text-xl font-bold">${item.name}</h3>
            <p class="text-lg">Ksh ${item.price}</p>
            <button onclick="openCheckout(${item.id})" class="mt-3 w-full bg-black py-2 rounded font-semibold hover:bg-gray-900">Buy Now</button>
        </div>
    `).join('');
}

function showSection(id) {
    ['market', 'chat', 'history', 'profile'].forEach(s => {
        document.getElementById(s).classList.add('hidden');
    });
    document.getElementById(id).classList.remove('hidden');
}

function openCheckout(id) {
    cart = goods.find(g => g.id === id);
    document.getElementById('checkout-modal').classList.remove('hidden');
    document.getElementById('order-summary').innerHTML = `Item: ${cart.name} <br> Price: Ksh ${cart.price}`;
}

function closeModal() {
    document.getElementById('checkout-modal').classList.add('hidden');
}

function processMpesa() {
    const deliveryType = document.getElementById('delivery-type').value;
    const fee = deliveryType === 'door' ? 250 : 50;
    const total = cart.price + fee;

    alert(`STK Push sent to 0745067392. Please enter PIN to pay Ksh ${total}`);

    // Simulate Payment Success
    setTimeout(() => {
        const order = { ...cart, date: new Date().toLocaleDateString(), total: total, status: 'Completed' };
        history.push(order);
        alert(`Success! You have purchased ${cart.name}. Antony Mbali has been notified.`);
        updateHistory();
        closeModal();
        showSection('history');
    }, 3000);
}

function updateHistory() {
    const list = document.getElementById('history-list');
    list.innerHTML = history.map((item, index) => `
        <div class="bg-gray-900 p-4 rounded border-l-4 border-green-500 flex justify-between items-center">
            <div>
                <p class="font-bold">${item.name} - Ksh ${item.total}</p>
                <p class="text-xs text-gray-400">${item.date} | Status: ${item.status}</p>
            </div>
            <div class="space-x-2">
                <button onclick="reorder(${index})" class="text-blue-400 text-sm">Reorder</button>
                <button onclick="cancelOrder(${index})" class="text-red-400 text-sm">Cancel</button>
            </div>
        </div>
    `).join('');
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const msgArea = document.getElementById('chat-messages');
    if (input.value.trim() !== "") {
        msgArea.innerHTML += `<p class="self-end bg-green-200 p-2 rounded max-w-xs text-black">${input.value}</p>`;
        input.value = "";
        // Auto-reply simulation
        setTimeout(() => {
            msgArea.innerHTML += `<p class="self-start bg-gray-200 p-2 rounded max-w-xs text-black">Hello! Antony here. I've received your message.</p>`;
        }, 1000);
    }
}

// Initialize
loadGoods();
