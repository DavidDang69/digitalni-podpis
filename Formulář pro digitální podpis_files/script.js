// načtení souboru
document.getElementById("fileInput").addEventListener("change", function(e) {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = function(event) {
        document.getElementById("textContent").value = event.target.result;
    };

    reader.readAsText(file);
});

// vytvoření hash
async function createHash(text) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));

    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

// podepsání dokumentu
async function signDocument() {
    const text = document.getElementById("textContent").value;
    const key = document.getElementById("keySelect").value;
    const name = document.getElementById("keySelect").selectedOptions[0].text;

    const hash = await createHash(text + key);

    const signedText = text + "\n\n---DIGITAL SIGNATURE---\n" +
    "Autor: " + name + "\n" +
    "Klíč: " + key + "\n" +
    "Hash: " + hash + "\n" +
    "Datum: " + new Date().toLocaleString();

    document.getElementById("output").value = signedText;
}

// stažení souboru
function downloadFile() {
    const text = document.getElementById("output").value;
    const blob = new Blob([text], { type: "text/plain" });

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "podepsany.txt";
    a.click();
}