const reviewForm = document.getElementById("reviewForm");
const reviewsSection = document.querySelector(".reviews");

// Load saved reviews
let savedReviews = JSON.parse(localStorage.getItem("autosPhereReviews")) || [];

function displayReviews() {

    savedReviews.forEach(review => {

        const card = document.createElement("div");
        card.className = "review-card";

        const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

        const ratingDiv = document.createElement("div");
        ratingDiv.className = "stars";
        ratingDiv.textContent = stars;

        const message = document.createElement("p");
        message.textContent = `"${review.message}"`;

        const name = document.createElement("h3");
        name.textContent = review.name;

        const service = document.createElement("span");
        service.textContent = review.service;

        card.append(ratingDiv, message, name, service);
        reviewsSection.appendChild(card);
    });
}

displayReviews();

reviewForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    const selectedRating = document.querySelector(
        'input[name="rating"]:checked'
    );

    if (!selectedRating) {
        alert("Please select a star rating!");
        return;
    }

    const review = {
        name: name,
        service: service,
        rating: Number(selectedRating.value),
        message: message
    };

    savedReviews.push(review);

    localStorage.setItem(
        "autosPhereReviews",
        JSON.stringify(savedReviews)
    );

    alert("Thank you! Your review has been submitted.");

    reviewForm.reset();

    reviewsSection.innerHTML = "";
    displayReviews();
});