// ================= LOAD SCHEMES =================
let schemes = [];
let lastResults = [];   // 🔥 stores last matched schemes

fetch("schemes.json")
  .then(res => res.json())
  .then(data => schemes = data);

// ================= AADHAAR =================
const messages = {
    english: "Please update your Aadhaar to improve eligibility.",
    telugu: "ఈ పథకానికి అర్హత పొందడానికి మీ ఆధార్‌ను అప్డేట్ చేయండి.",
    hindi: "इस योजना के लिए कृपया अपना आधार अपडेट करें।",
    tamil: "இந்த திட்டத்திற்கு உங்கள் ஆதாரை புதுப்பிக்கவும்."
};

const videos = {
    english: "Kxe2U63TQ50",
    telugu: "XdH9uK3K1sI",
    hindi: "dsD64HZ25R4",
    tamil: "tLhOFX1LUNw"
};

function aadhaarStatus(status) {
    if (status === "yes") {
        document.getElementById("guidanceSection").style.display = "none";
    } else {
        document.getElementById("guidanceSection").style.display = "block";
        changeLanguage();
    }
}

function changeLanguage() {
    const lang = document.getElementById("languageSelect").value;
    document.getElementById("message").innerText = messages[lang];
    document.getElementById("youtubeVideo").src =
        "https://www.youtube.com/embed/" + videos[lang];
}

// ================= MAP =================
var map = L.map('map').setView([20.5937, 78.9629], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// ================= CHATBOT =================
const chatInput = document.getElementById("chat-input");
const chatBody = document.getElementById("chat-body");

chatInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        const text = chatInput.value.trim();
        if (!text) return;
        addMessage(text, "user");
        processQuery(text.toLowerCase());
        chatInput.value = "";
    }
});

function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.innerText = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function processQuery(text) {

    // 🔥 CHECK IF USER ASKING TO EXPLAIN
    if (text.includes("explain")) {

        if (lastResults.length === 0) {
            addMessage("Please search for schemes first.", "bot");
            return;
        }

        let numberMatch = text.match(/\d+/);

        if (!numberMatch) {
            addMessage("Please say like 'Explain first scheme' or 'Explain 2'.", "bot");
            return;
        }

        let index = parseInt(numberMatch[0]) - 1;

        if (!lastResults[index]) {
            addMessage("That scheme number does not exist.", "bot");
            return;
        }

        let s = lastResults[index];

        let explanation = "🔹 " + s.name + "\n\n";
        explanation += "Type: " + s.type + " Scheme\n";

        if (s.state)
            explanation += "State: " + s.state + "\n";

        explanation += "Benefit: " + s.benefit + "\n\n";

        explanation += "Eligibility Conditions:\n";

        Object.keys(s.conditions).forEach(key => {
            explanation += "- " + key.replace("_", " ") + ": " + s.conditions[key] + "\n";
        });

        addMessage(explanation, "bot");
        return;
    }

    // 🔥 NORMAL ELIGIBILITY SEARCH

    let incomeMatch = text.match(/\d+/);
    let income = incomeMatch ? parseInt(incomeMatch[0]) : null;

    let matches = schemes.filter(s => {

        let cond = s.conditions;
        let ok = true;

        if (cond.max_income && income !== null && income > cond.max_income)
            ok = false;

        if (cond.occupation && !text.includes(cond.occupation.toLowerCase()))
            ok = false;

        if (cond.gender && !text.includes(cond.gender.toLowerCase()))
            ok = false;

        if (cond.marital_status && !text.includes("widow"))
            ok = false;

        if (cond.disability_status && !text.includes("disab"))
            ok = false;

        return ok;
    });

    if (matches.length === 0) {
        addMessage("No matching scheme found. Mention income, occupation, gender or age.", "bot");
        return;
    }

    lastResults = matches.slice(0,5);   // 🔥 store for explanation

    let reply = "You may be eligible for:\n\n";

    lastResults.forEach((s, i) => {
        reply += (i+1) + ". " + s.name + "\n";
    });

    reply += "\nYou can say: 'Explain 1' or 'Explain 2'.";

    addMessage(reply, "bot");
}