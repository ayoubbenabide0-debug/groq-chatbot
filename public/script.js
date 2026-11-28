async function sendMessage() {

    const input = document.getElementById("userInput");
    const chat = document.getElementById("chat");

    const message = input.value.trim();

    if (!message) return;

    chat.innerHTML += `<p><b>Vous :</b> ${escapeHTML(message)}</p>`;

    input.value = "";

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "Erreur API");
        }

        chat.innerHTML +=
            `<p><b>AI :</b> ${escapeHTML(data.reply)}</p>`;

    } catch (error) {
        chat.innerHTML += `<p>Erreur : ${escapeHTML(error.message)}</p>`;
    }
}

function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}