
let selectedType = "";

let truths = [
    "What is your biggest fear?",
    "Who was your first crush?",
    "Have you ever lied to your best friend?",
    "What is your most embarrassing moment?",
    "What is one secret nobody knows about you?",
    "Who do you text the most?",
    "Have you ever cheated in an exam?",
    "What is your biggest dream?",
    "What is your weirdest habit?",
    "Who is your favourite person in this room?"
];

let dares = [
    "Dance for 30 seconds without music.",
    "Sing your favourite song.",
    "Do 10 push-ups.",
    "Talk in a funny voice for 2 minutes.",
    "Make a funny face and hold it for 20 seconds.",
    "Act like a monkey for 30 seconds.",
    "Do 20 jumping jacks.",
    "Tell a joke to everyone.",
    "Walk like a model for 30 seconds.",
    "Speak without closing your mouth for 1 minute."
];

function chooseType(type) {
    selectedType = type;

    document.getElementById("heading").innerText =
        type === "truth" ? "Your Truth Question" : "Your Dare Challenge";

    document.getElementById("question").innerText =
        "Click below to get your " + type + "!";

    document.getElementById("nextBtn").disabled = false;
}

function showQuestion() {
    let randomIndex;

    if (selectedType === "truth") {
        randomIndex = Math.floor(Math.random() * truths.length);

        document.getElementById("question").innerText =
            truths[randomIndex];

    } else if (selectedType === "dare") {
        randomIndex = Math.floor(Math.random() * dares.length);

        document.getElementById("question").innerText =
            dares[randomIndex];
    }
}
  