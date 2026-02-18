let revealedCount = 0;

function revealCard(card) {
    if (!card.classList.contains("revealed")) {
        card.classList.add("revealed");
        revealedCount++;

        if (revealedCount === 5) {
            document.getElementById("finalMessage").style.display = "block";
        }
    }
}