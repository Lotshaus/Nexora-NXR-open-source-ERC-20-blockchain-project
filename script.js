const contractAddress =
    "0x8B9F2eE3570D0b7d9c607ED6B3Ff13ab00F3638D";

async function copyContract(button) {
    // Keep the first label so fast repeat clicks never store "Copied!" as the original.
    button.dataset.label ??= button.textContent;

    try {
        await navigator.clipboard.writeText(contractAddress);
        button.textContent = "Copied!";
    } catch {
        button.textContent = "Copy failed";
    }

    clearTimeout(button.resetTimer);
    button.resetTimer = setTimeout(() => {
        button.textContent = button.dataset.label;
    }, 1500);
}

const copyButton = document.getElementById("copyContract");
const copyButton2 = document.getElementById("copyContract2");

if (copyButton) {
    copyButton.addEventListener("click", () => {
        copyContract(copyButton);
    });
}

if (copyButton2) {
    copyButton2.addEventListener("click", () => {
        copyContract(copyButton2);
    });
}
