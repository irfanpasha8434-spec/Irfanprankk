const apps = [
    "insta",
    "wa",
    "fb",
    "phone",
    "snap"
];

let i = 0;

const interval = setInterval(() => {

    document.getElementById(apps[i]).innerHTML =
        "✅ Logged in on 3 Devices";

    i++;

    if(i >= apps.length){
        clearInterval(interval);

        document.getElementById("result").innerHTML =
        "⚠️ ALERT ⚠️<br><br>" +
        "Device Access Granted<br>" +
        "Owner: FRIEND DETECTED 😆<br><br>" +
        "This is a prank by <b>Hacker Irfan</b>";
    }

}, 1200);
// Warning sound
const audio = new Audio("https://www.soundjay.com/buttons/sounds/beep-07.mp3");

// Loading animation
let percent = 0;
const result = document.getElementById("result");

const loading = setInterval(() => {
    percent++;

    result.innerHTML = `
        <h2>Scanning Device... ${percent}%</h2>
        <div class="loader"></div>
    `;

    if (percent >= 100) {
        clearInterval(loading);

        audio.play();

        setTimeout(() => {
            alert("🚨 WARNING! Multiple Accounts Detected! 🚨");

            result.innerHTML = `
                <h1>💀 HACKER IRFAN SYSTEM CRACK 💀</h1>
                <h2>Instagram: ✅ Active</h2>
                <h2>WhatsApp: ✅ Active</h2>
                <h2>Facebook: ✅ Active</h2>
                <h2>Phone: ✅ Active</h2>
                <h2>Snapchat: ✅ Active</h2>
                <br>
                <h1>😂 GOTCHA! THIS IS A PRANK 😂</h1>
            `;
        }, 1000);
    }
}, 50);
document.body.classList.add("flash");
document.addEventListener("click", () => {
    document.getElementById("alarm").play();
}, { once: true });