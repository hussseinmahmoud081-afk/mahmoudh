// تاريخ البداية: 12 مايو 2006
const startDate = new Date("NOV 15, 2024 00:00:00").getTime();

function checkPass() {
    const input = document.getElementById('passInput').value;
    if (input === "15/11") { 
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('mainContent').style.display = 'flex';
        
        // تشغيل العداد فوراً دون انتظار أول ثانية من الـ setInterval
        updateCounter(); 
        startCounting();
    } else {
        alert("كلمة السر غير صحيحة ❌");
    }
}

function updateCounter() {
    const now = new Date().getTime();
    const diff = now - startDate;

    // التأكد من أن الفرق إيجابي
    if (diff > 0) {
        document.getElementById("days").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
        document.getElementById("hours").innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById("minutes").innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById("seconds").innerText = Math.floor((diff % (1000 * 60)) / 1000);
    }
}

function startCounting() {
    setInterval(updateCounter, 1000);
}