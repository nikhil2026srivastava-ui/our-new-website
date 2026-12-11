
// Select all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Select all plant cards
const plantCards = document.querySelectorAll(".plant-card");

// Add click event to each button
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get selected category
        const category = button.dataset.category;

        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Highlight clicked button
        button.classList.add("active");

        // Filter plant cards
        plantCards.forEach(function(card) {

            const plantCategory = card.dataset.category;

            if (
                category === "all" ||
                category === plantCategory
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});
