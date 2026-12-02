
// STAR RATING

let selectedRating = 0;

const stars = document.querySelectorAll(".rating-input i");

stars.forEach(star => {

    star.addEventListener("click", function () {

        selectedRating = Number(this.dataset.rating);

        stars.forEach(item => {

            const rating = Number(item.dataset.rating);

            item.classList.toggle("active", rating <= selectedRating);

        });

    });

});


// REVIEW SUBMISSION

const reviewForm = document.getElementById("reviewForm");

const reviewGrid = document.getElementById("reviewGrid");

let reviews = JSON.parse(localStorage.getItem("autosReviews")) || [];


// LOAD SAVED REVIEWS

function loadReviews() {

    reviews.forEach(review => {
        addReviewCard(review);
    });

    updateTotal();
}


// ADD REVIEW CARD

function addReviewCard(review) {

    const card = document.createElement("div");

    card.className = "review-card";

    const starsText = "★".repeat(review.rating) +
        "☆".repeat(5 - review.rating);

    const top = document.createElement("div");
    top.className = "review-top";

    const icon = document.createElement("div");
    icon.className = "user-icon";
    icon.textContent = review.name.charAt(0).toUpperCase();

    const details = document.createElement("div");

    const heading = document.createElement("h3");
    heading.textContent = review.name;

    const service = document.createElement("p");
    service.textContent = review.service + " Customer";

    details.append(heading, service);
    top.append(icon, details);

    const rating = document.createElement("div");
    rating.className = "stars";
    rating.textContent = starsText;

    const text = document.createElement("p");
    text.className = "review-text";
    text.textContent = review.text;

    const verified = document.createElement("span");
    verified.className = "verified";
    verified.textContent = "✓ Customer Review";

    card.append(top, rating, text, verified);

    reviewGrid.prepend(card);

}


// SUBMIT FORM

reviewForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();

    const service = document.getElementById("service").value;

    const text = document.getElementById("reviewText").value.trim();

    if (!name || !service || !text) {
        alert("Please fill all fields!");
        return;
    }

    if (selectedRating === 0) {
        alert("Please select your star rating!");
        return;
    }

    const review = {
        name: name,
        service: service,
        rating: selectedRating,
        text: text
    };

    reviews.push(review);

    localStorage.setItem("autosReviews", JSON.stringify(reviews));

    addReviewCard(review);

    updateTotal();

    reviewForm.reset();

    selectedRating = 0;

    stars.forEach(star => {
        star.classList.remove("active");
    });

    document.getElementById("successMessage").textContent =
        "Thank you! Your review has been submitted.";

});


// UPDATE TOTAL REVIEWS

function updateTotal() {

    const total = 6 + reviews.length;

    document.getElementById("totalReviews").textContent = total;

    const allRatings = [
        5, 5, 5, 4, 5, 5,
        ...reviews.map(review => review.rating)
    ];

    const average = allRatings.reduce((a, b) => a + b, 0)
        / allRatings.length;

    document.getElementById("averageRating").textContent =
        average.toFixed(1);

}


loadReviews();
