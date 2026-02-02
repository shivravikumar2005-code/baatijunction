// --- CONFIGURATION ---
const PHONE = "918009228384";

// --- 1. INITIALIZE ANIMATIONS (AOS) ---
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        once: true, // Animation only happens once
        offset: 100, // Trigger point
        duration: 800, // Speed
    });
    
    checkStatus();
});

// --- 2. SMART WHATSAPP ORDER ---
function orderItem(item, price) {
    let extra = "";
    if(item.includes("Baati")) {
        extra = "\n\n(Kya Extra Ghee/Chutney chahiye? : Yes/No)";
    }

    const msg = `*Namaste Baati Junction* 🙏
I want to place an Order:

--------------------------------
🍽 *ITEM:* ${item}
💰 *PRICE:* ₹${price}
--------------------------------
${extra}

📍 *MY LOCATION:* (Type here...)

💸 *PAYMENT:* UPI / Cash`;

    openWA(msg);
}

function orderGeneral() {
    const msg = `*Namaste Baati Junction* 🙏
I want to order custom items.`;
    openWA(msg);
}

function openWA(msg) {
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
}

// --- 3. LIVE STATUS CHECKER (3 PM - 10 PM) ---
function checkStatus() {
    const now = new Date();
    const h = now.getHours();
    const statusText = document.getElementById('live-time-status');
    const statusBar = document.getElementById('top-status-bar');

    // Logic: Open between 15:00 (3PM) and 22:00 (10PM)
    if (h >= 15 && h < 22) {
        statusText.innerHTML = '<i class="ri-store-2-fill"></i> OPEN NOW (Live)';
        statusBar.style.background = "#2e7d32"; // Green for Open
    } else {
        statusText.innerHTML = '<i class="ri-moon-cloudy-fill"></i> CLOSED (Opens 3 PM)';
        statusBar.style.background = "#c62828"; // Red for Closed
    }
}

// --- 4. COPY UPI FUNCTION ---
function copyUPI() {
    navigator.clipboard.writeText("8009228384@ibl");
    const fb = document.getElementById('copy-feedback');
    fb.style.display = "block";
    setTimeout(() => fb.style.display = "none", 2000);
}

// --- 5. SMOOTH SCROLL TO MENU ---
function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({behavior: 'smooth'});
}