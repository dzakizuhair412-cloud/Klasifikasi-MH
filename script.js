let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let currentMode = "";

// Acak soal
function shuffle(array) {
return [...array].sort(() => Math.random() - 0.5);
}

// Mulai game
function startGame(mode) {

currentMode = mode;

document.getElementById("menu").classList.add("hidden");
document.getElementById("game").classList.remove("hidden");

score = 0;
currentIndex = 0;

if (mode === "vertebrata") {
    currentQuestions = shuffle(vertebrata).slice(0, 5);
} else {
    currentQuestions = shuffle(avertebrata).slice(0, 10);
}

loadQuestion();

}

// Tampilkan soal
function loadQuestion() {

if (currentIndex >= currentQuestions.length) {

    document.getElementById("game").innerHTML = `
        <div class="finish-screen">
            <h2>🎉 Permainan Selesai!</h2>

            <p>Skor Akhir</p>

            <h1>${score}</h1>

            <button class="menu-btn" onclick="location.reload()">
                Main Lagi
            </button>
        </div>
    `;

    return;
}

const q = currentQuestions[currentIndex];

document.getElementById("animal-name").textContent = q.name;

document.getElementById("score").textContent = score;

document.getElementById("progress").textContent =
    `${currentIndex + 1}/${currentQuestions.length}`;

const optionsDiv = document.getElementById("options");

optionsDiv.innerHTML = "";

let categories = [];

if (currentMode === "vertebrata") {
    categories = vertebrateCategories;
} else {
    categories = invertebrateCategories;
}

categories.forEach(category => {

    const btn = document.createElement("button");

    btn.className = "option-btn";

    btn.textContent = category;

    btn.onclick = () => checkAnswer(category);

    optionsDiv.appendChild(btn);

});

}

// Cek jawaban
function checkAnswer(selectedCategory) {

const q = currentQuestions[currentIndex];

const buttons = document.querySelectorAll(".option-btn");

buttons.forEach(btn => {

    btn.disabled = true;

    // Jawaban benar diberi warna hijau
    if (btn.textContent === q.answer) {
        btn.classList.add("correct");
    }

    // Jika salah, tombol yang dipilih jadi merah
    if (
        btn.textContent === selectedCategory &&
        selectedCategory !== q.answer
    ) {
        btn.classList.add("wrong");
    }

});

// Tambah skor jika benar
if (selectedCategory === q.answer) {
    score += 10;
    document.getElementById("score").textContent = score;
}

// Tunggu sebentar lalu lanjut
setTimeout(() => {

    currentIndex++;

    loadQuestion();

}, 800);

}
