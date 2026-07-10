const textInput= document.getElementById("text-input");
const translationBtn= document.getElementById("translate-btn");


translationBtn.addEventListener("click", async () => {
    const input = textInput.value;
    const selectedLanguage = document.querySelector(
        'input[name="language"]:checked'
    ).value;

    if (input.trim() === "") {
        alert("Please enter text to translate.");
        return;
    }

    try {
        const response = await fetch("/api/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                input,
                selectedLanguage
            })
        });

        const data = await response.json();

        if (!response.ok) {
        throw new Error(data.error);
        }
        const translation = data.translation;
        const translatorCard = document.querySelector(".translator-card");

        translatorCard.innerHTML = `<h2>Original text 👇</h2>

    <div class="output-box">
        ${input}
    </div>

    <h2>Your translation 👇</h2>

    <div class="output-box">
        ${translation}
    </div>

    <button id="start-over-btn">
        Start Over
    </button>
`;
        const startOverBtn = document.getElementById("start-over-btn");
        startOverBtn.addEventListener("click", () => {
            location.reload();
        });
        console.log(data);

    } catch (error) {
        console.error(error);
    }
});