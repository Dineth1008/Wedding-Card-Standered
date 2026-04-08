AOS.init();

// Countdown Logic
const targetDate = new Date("Aug 25, 2026 16:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("days").innerText = d < 10 ? '0'+d : d;
    document.getElementById("hours").innerText = h < 10 ? '0'+h : h;
    document.getElementById("mins").innerText = m < 10 ? '0'+m : m;
}
setInterval(updateCountdown, 1000);

// Falling Petals
function createPetal() {
    const container = document.getElementById('leaf-container');
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.width = Math.random() * 15 + 10 + 'px';
    petal.style.height = petal.style.width;
    petal.style.animationDuration = Math.random() * 3 + 4 + 's';
    container.appendChild(petal);
    setTimeout(() => petal.remove(), 7000);
}
setInterval(createPetal, 400);

function openInvitation() {
    // 1. Overlay eka fade out karanna
    const overlay = document.getElementById('invitation-overlay');
    overlay.classList.add('fade-out');

    // 2. Main content eka visible karanna
    const mainContent = document.getElementById('main-invitation');
    mainContent.style.display = 'block';

    // 3. (Optional) Music ekak play karanna methanadi puluwan
    // var audio = new Audio('wedding_song.mp3');
    // audio.play();

    // 4. AOS animations thiyanawa nam ewa restart karanna
    setTimeout(() => {
        AOS.refresh();
    }, 500);
}

/* details submeted*/
function sendToWhatsApp() {
    // 1. Input fields walin data tika ganna
    const name = document.getElementById('guest-name').value;
    const attendance = document.querySelector('input[name="attendance"]:checked').value;
    
    // 2. Client ge phone number eka danna (Country code ekath ekka - 94)
    const phoneNumber = "94760778751"; // Methanata client ge number eka danna
    
    // 3. Name eka fill karala nathnam alert ekak danna
    if (name.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    // 4. Message eka lassanata format karanna
    const message = `*Wedding RSVP Reply*%0A` +
                    `--------------------------%0A` +
                    `*Guest Name:* ${name}%0A` +
                    `*Attendance:* ${attendance}%0A` +
                    `--------------------------`;

    // 5. WhatsApp api link eka open karanna
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
}