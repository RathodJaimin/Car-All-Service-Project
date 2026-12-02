const sellForm = document.getElementById("sellForm");

const carImages = document.getElementById("carImages");

const imagePreview = document.getElementById("imagePreview");

const successMessage = document.getElementById("successMessage");


// IMAGE PREVIEW

carImages.addEventListener("change", function () {

    imagePreview.innerHTML = "";

    const files = Array.from(this.files);

    if (files.length > 10) {

        alert("Maximum 10 car images allowed.");

        this.value = "";

        return;
    }

    files.forEach(file => {

        if (!file.type.startsWith("image/")) {
            return;
        }

        const reader = new FileReader();

        reader.onload = function (e) {

            const img = document.createElement("img");

            img.src = e.target.result;

            imagePreview.appendChild(img);

        };

        reader.readAsDataURL(file);

    });

});


// FORM SUBMISSION

sellForm.addEventListener("submit", function (e) {

    e.preventDefault();

    if (!sellForm.reportValidity()) {
        return;
    }

    if (carImages.files.length > 10) {

        alert("Maximum 10 images allowed.");

        return;
    }

    if (carImages.files.length === 0) {

        alert("Please upload car images.");

        return;
    }

    const formData = new FormData(sellForm);

    const carData = {};

    formData.forEach((value, key) => {

        if (!(value instanceof File)) {
            carData[key] = value;
        }

    });

    // UNIQUE SELLING ID

    const sellingID = "AS-SELL-" + Date.now();

    carData.sellingID = sellingID;

    carData.status = "Pending Verification";

    carData.submissionDate = new Date().toLocaleString();

    // SAVE BASIC DETAILS IN LOCAL STORAGE

    let existingCars = JSON.parse(
        localStorage.getItem("autoSphereSellingCars")
    ) || [];

    existingCars.push(carData);

    localStorage.setItem(
        "autoSphereSellingCars",
        JSON.stringify(existingCars)
    );

    // SUCCESS MESSAGE

    successMessage.style.display = "block";

    successMessage.innerHTML = `
        <h2>✓ Successfully Submitted!</h2>

        <p>Your car details have been submitted to AutoSphere.</p>

        <p><strong>Selling ID:</strong> ${sellingID}</p>

        <p><strong>Car:</strong> ${carData.brand} ${carData.model}</p>

        <p><strong>Status:</strong> Pending Verification</p>

        <p>Our team will contact you for further verification.</p>
    `;

    sellForm.reset();

    imagePreview.innerHTML = "";

    successMessage.scrollIntoView({
        behavior: "smooth"
    });

});