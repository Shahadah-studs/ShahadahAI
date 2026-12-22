let db = [];
let fb = ["System booting... please wait."];
const track = {};

const out = document.getElementById("out");
const txt = document.getElementById("in");
const btn = document.getElementById("btn");

// Fetch the external JSON knowledge base
fetch("info.json")
    .then(response => {
        if (!response.ok) throw new Error("Network response failed");
        return response.json();
    })
    .then(data => {
        db = data.intents;
        fb = data.fallbacks;
        console.log("ShahadahAI 1.5L: info.json loaded successfully.");
    })
    .catch(err => {
        send("⚠️ CORS/Network Block: Run this on Stormkit or a local server so fetch('info.json') can load!", "bot");
    });

function send(str, type) {
    const d = document.createElement("div");
    d.className = "msg " + type;
    d.innerText = str;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
    return d;
}

function run() {
    const val = txt.value.trim();
    if (!val) return;
    send(val, "user");
    txt.value = "";

    const clean = " " + val.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, " ") + " ";
    let res = null;

    for (let item of db) {
        for (let k of item.keywords) {
            if (clean.includes(" " + k + " ") || clean.trim() === k) {
                if (track[k] === undefined) track[k] = 0;
                res = item.responses[track[k] % item.responses.length];
                track[k]++;
                break;
            }
        }
        if (res) break;
    }

    if (!res) res = fb[Math.floor(Math.random() * fb.length)];

    const tip = document.createElement("div");
    tip.className = "tip";
    tip.innerText = "ShahadahAI 1.5L is scanning info.json...";
    out.appendChild(tip);
    out.scrollTop = out.scrollHeight;

    setTimeout(() => {
        tip.remove();
        send(res, "bot");
    }, 450);
}

btn.addEventListener("click", run);
txt.addEventListener("keypress", e => {
    if (e.key === "Enter") run();
});
