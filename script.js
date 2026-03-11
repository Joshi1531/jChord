// Musical
const sharp_tones = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
const flat_tones = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"]

const easy_sharps = [true, false, true, false, true, true, true, true, false, true, false, true]

// App
var guessed_tones = []

var now_chord = []
var now_addOn;

var can_check = true;

var bias = 0;
var sharps = true;

// Stats
var rights = 0;
var wrongs = 0;
var totals = 0;

const Chord_modes = [
    { short:"maj", intervals: [0,4,3], erkl:"Ein normaler Dur-Akkord mit einer großen und kleinen Terz auffeinnander." },
    { short:"min", intervals: [0,3,4], erkl:"Ein normaler Moll-Akkord mit einer kleinen und großen Terz auffeinnander."},
    { short:"maj7", intervals: [0,4,3,4], erkl:"Die Major 7 beim Dur-Akkord ist immer einen halbton unter dem Grundton."},
    { short:"min7", intervals: [0,3,4,3], erkl:"Die 7 beim Moll-Akkord ist immer einen ganzton unter dem Grundton."},
    { short:"7", intervals: [0,4,3,3], erkl:"Die Dominate 7/normale 7 ist immer einen ganzton unter dem Grundton." },
    { short:"minmaj7", intervals: [0,3,4,4], erkl:"Ein Minor-Major-Akkord besitzt eine kleine Terz(=moll) aber eine große Septime(=dur)."},
    { short:"min7 b5", intervals: [0,3,3,4], erkl:"Ein b5-7-Akkord (auch bekannt als Halbvermindert 7) hat eine erniedrigte 5. Stufe"},
    { short:"min b5", intervals: [0,3,3], erkl:"Ein b5-Akkord (auch bekannt als Halbvermindert) besteht nur aus kleinen Terzen."}
]

function gen_chord() {
    totals++;
    can_check = true;

    const start_tone = Math.floor(Math.random() * 12)
    const addOn = Chord_modes[Math.floor(Math.random() * Object.keys(Chord_modes).length)]

    now_chord = []
    now_addOn = addOn;
    clear_inp();
    update_stats()

    var last_note = start_tone
    for (let i = 0; i < addOn.intervals.length; i++) {
        var note = addOn.intervals[i] + last_note
        if(note > 11) { note = note % 12 }
        now_chord.push(note)
        last_note = note
    }

    console.log(to_name(start_tone, true))
    console.log(now_chord)


    var nowHarm = true
    if(bias == 1) { nowHarm = false }
    else if(bias == 0) { nowHarm = Math.random() < 0.5 }
    else if(bias == 3) { nowHarm = easy_sharps[start_tone] }
    else if(bias == 4) { nowHarm = !easy_sharps[start_tone] }

    document.getElementById("frage").innerText = `Welche Töne hat ${to_name(start_tone, nowHarm)}${addOn.short}?`
}


// Converters
function to_name(tone_number, sharps) {
    if(sharps) { return sharp_tones[tone_number] }
    else { return flat_tones[tone_number] }
}
function to_num(tone_name) {

}


// Checking Functions
function check() {
    if(!can_check) { alert("Du hast diesen Akkord schon überprüft. Bitte generiere den nächsten!"); return; }
    if(guessed_tones.length == 0) { alert("Bitte gib zuerst Töne ein."); return; }

    can_check = false;

    for (let a = 0; a < guessed_tones.length; a++) {
        if(guessed_tones[a] != now_chord[a]) { its_wrong(); return; }
    }
    document.getElementById("frage").innerText = "Richtig!"
    rights++;
    update_stats();
}

function its_wrong() {
    var letter_list = []
    now_chord.forEach(elem => {
        letter_list.push(to_name(elem, sharps))
    });
    document.getElementById("frage").innerText = "Falsch! Richtig wäre gewesen: " + letter_list.toString();
    wrongs++;
    update_stats();
    document.getElementById("expl").innerText = `Erklärung: ${now_addOn.erkl}`
}


// Button Functions
function add(num) {
    document.getElementById("akt_tones").innerText += " " + to_name(num, sharps) + " -";
    guessed_tones.push(num)
}
function clear_inp() {
    guessed_tones = [];
    document.getElementById("akt_tones").innerText = "-";
    document.getElementById("expl").innerText = "";
}


// Settings + Stats
function setts() {
    bias = parseInt(document.getElementById("harmon_bias").value);
    sharps = Boolean(parseInt(document.getElementById("btn_harm").value));

    var ton_liste;
    if(sharps) { ton_liste = sharp_tones }
    else { ton_liste = flat_tones }
    
    document.getElementById("tone_btns").innerHTML = "";
    for (let index = 0; index < ton_liste.length; index++) {
        const element = ton_liste[index];
        const btn = document.createElement("div");
        btn.innerHTML = `<button onclick="add(${index})">${element}</button>`;
        document.getElementById("tone_btns").append(btn);
    }
    console.log("Settings", bias, sharps)
}
function update_stats() {
    document.getElementById("stat_1").innerHTML = `Richtig: ${rights}<br>Falsch: ${wrongs}<br>Gesamt: ${totals}`
}

window.onload = function() {
    update_stats();

    setts();
}