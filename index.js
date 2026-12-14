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

    translationBtn.disabled = true; // one request at a time
    translationBtn.textContent = "Translating...";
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
        const translatorCard = document.querySelector(".translator-card");
        // Build the result with textContent, never innerHTML: the text and the AI's reply are
        // shown as plain text, so neither can inject HTML into the page.
        const section = (title, text) => {
            const heading = document.createElement("h2");
            heading.textContent = title;
            const box = document.createElement("div");
            box.className = "output-box";
            box.textContent = text;
            return [heading, box];
        };
        const startOverBtn = document.createElement("button");
        startOverBtn.id = "start-over-btn";
        startOverBtn.textContent = "Start Over";
        startOverBtn.addEventListener("click", () => {
            location.reload();
        });
        translatorCard.replaceChildren(
            ...section("Original text 👇", input),
            ...section("Your translation 👇", data.translation),
            startOverBtn
        );
    } catch (error) {
        console.error(error);
        alert(error.message || "The translation failed. Please try again.");
    } finally {
        translationBtn.disabled = false;
        translationBtn.textContent = "Translate";
    }
});