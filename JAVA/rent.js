
// CAR DETAILS

const cars = [

    {
        name: "Mahindra Thar",
        fuel: "Diesel",
        variant: "LX Hard Top 4WD ",
        price: 3500,
        image: "../ASSETS/Mahindra thar.jpg"

    },

    {
        name: "Maruti Swift",
        fuel: "Petrol",
        variant: "VXi Manual",
        price: 1500,
        image: "../ASSETS/Red Suzuki Swift at Sunset.png"
    },

    {
        name: "Toyota Fortuner",
        fuel: "Diesel",
        variant: "4X2 AT",
        price: 5000,
        image: "../ASSETS/Fortuner.png.jpg"
    },

    {
        name: "Hyundai Creta",
        fuel: "Petrol",
        variant: "SX IVT",
        price: 2500,
        image: "../ASSETS/CRETA.jpg"
    },

    {
        name: "DEFENDER",
        fuel: "Petrol",
        variant: "CREATIVE OCTA EDITION",
        price: 10500,
        image: "../ASSETS/Defender.png"
    },

    {
        name: "Toyota Innova Crysta",
        fuel: "Diesel",
        variant: "Crysta GX",
        price: 3000,
        image: "../ASSETS/download.jpg"
    },
    {
        name: "Scorpio N",
        fuel: "Diesel",
        variant: "Z8L",
        price: 5000,
        image: "../ASSETS/Scorpio N.jpeg"

    },
    {
        name: "Hyundai Verna",
        fuel: "Diesel",
        variant: "EX ",
        price: 3500,
        image: "../ASSETS/Verna car.jpeg"

    },

    {
        name: "Jaguar XF",
        fuel: "Diesel",
        variant: "5X Ultra Edition ",
        price: 9500,
        image: "../ASSETS/AVR Jaguar F-Pace.jpg",

    },
    {
        name: "Maruti Baleno",
        fuel: "Petrol",
        variant: "Zeta",
        price: 2000,
        image: "../ASSETS/baleno.jpeg"
    },
    {
        name: "Hyundai i20",
        fuel: "Petrol",
        variant: "Sportz",
        price: 2200,
        image: "../ASSETS/i20.jpeg"
    },
    {
        name: "Kia Sonet",
        fuel: "Diesel",
        variant: "HTK",
        price: 2600,
        image: "../ASSETS/sonet.jpeg"
    },
    {
        name: "Tata Nexon",
        fuel: "Petrol",
        variant: "Creative",
        price: 2500,
        image: "../ASSETS/Tata nexon.jpeg"
    },
    {
        name: "Honda City",
        fuel: "Petrol",
        variant: "V",
        price: 3000,
        image: "../ASSETS/Honda City.jpeg"
    },
    {
        name: "Maruti Ertiga",
        fuel: "CNG",
        variant: "VXI",
        price: 2800,
        image: "../ASSETS/ertiga.jpeg"
    },
    {
        name: "Kia Carens",
        fuel: "Diesel",
        variant: "Premium",
        price: 3500,
        image: "../ASSETS/carnes.jpeg"
    },
    {
        name: "Toyota Glanza",
        fuel: "Petrol",
        variant: "G",
        price: 2000,
        image: "../ASSETS/glanza.jpeg"
    },
    {
        name: "Volkswagen Virtus",
        fuel: "Petrol",
        variant: "Highline",
        price: 3300,
        image: "../ASSETS/virtus.jpeg"
    },
    {
        name: "Skoda Slavia",
        fuel: "Petrol",
        variant: "Style",
        price: 3300,
        image: "../ASSETS/slavia.jpeg"
    },
    {
        name: "MG Hector",
        fuel: "Diesel",
        variant: "Smart",
        price: 4000,
        image: "../ASSETS/hector.jpeg"
    },
    {
        name: "Renault Kiger",
        fuel: "Petrol",
        variant: "RXZ",
        price: 2200,
        image: "../ASSETS/Renault Kiger.jpeg"
    },
    {
        name: "Nissan Magnite",
        fuel: "Petrol",
        variant: "XV",
        price: 2300,
        image: "../ASSETS/NISSAN MAGNITE MODIFIED.jpeg"
    },
    {
        name: "Maruti Dzire",
        fuel: "Petrol",
        variant: "VXI",
        price: 1800,
        image: "../ASSETS/dzire.jpeg"
    },
    {
        name: "Tata Altroz",
        fuel: "Petrol",
        variant: "XZ",
        price: 2100,
        image: "../ASSETS/altroz.jpeg"
    }

];


// SELECT ELEMENTS

const carContainer = document.getElementById("carContainer");

const modal = document.getElementById("bookingModal");

const form = document.getElementById("bookingForm");

const selectedCar = document.getElementById("selectedCar");

const closeBtn = document.getElementById("closeBtn");

let currentCar = null;


// DISPLAY ALL CARS

function displayCars() {

    carContainer.innerHTML = "";

    cars.forEach((car, index) => {

        carContainer.innerHTML += `

    <div class="car-card">

        <img src="${car.image}"
            alt="${car.name}"
            onerror="this.src='https://placehold.co/600x400?text=Car+Image'">

            <div class="car-info">

                <h3>${car.name}</h3>

                <p><b>Fuel Type:</b> ${car.fuel}</p>

                <p><b>Variant:</b> ${car.variant}</p>

                <p class="price">
                    Rent: ₹${car.price}/Day
                </p>

                <button class="book-btn"
                    onclick="bookCar(${index})">
                    Book Now
                </button>

            </div>

        </div>

`;

    });

}


// BOOK NOW BUTTON

function bookCar(index) {

    currentCar = cars[index];

    selectedCar.innerText =
        "Selected Car: " + currentCar.name +
        " - " + currentCar.variant;

    modal.style.display = "flex";

}


// CLOSE FORM

function closeForm() {

    modal.style.display = "none";

    form.reset();

    currentCar = null;

}

closeBtn.addEventListener("click", closeForm);


// CLICK OUTSIDE TO CLOSE

modal.addEventListener("click", function (event) {

    if (event.target === modal) {

        closeForm();

    }

});


// DATE VALIDATION

const dob = document.getElementById("dob");

dob.max = new Date().toISOString().split("T")[0];


// SUBMIT REGISTRATION FORM

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("fullname").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const license = document.getElementById("license").files[0];

    if (!currentCar) {
        alert("Please select a car first.");
        return;
    }

    if (name.length < 2) {
        alert("Please enter your full name.");
        return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Enter valid 10 digit mobile number.");
        return;
    }

    if (!license) {
        alert("Please upload your driving license.");
        return;
    }

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "application/pdf"
    ];

    if (!allowedTypes.includes(license.type)) {
        alert("Only JPG, PNG and PDF files are allowed.");
        return;
    }

    if (license.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5 MB.");
        return;
    }

    const bookingID = "AS" + Date.now();

    alert(
        "BOOKING SUCCESSFUL!\n\n" +
        "Booking ID: " + bookingID + "\n" +
        "Car: " + currentCar.name + "\n" +
        "Fuel: " + currentCar.fuel + "\n" +
        "Variant: " + currentCar.variant + "\n" +
        "Rent: ₹" + currentCar.price + "/Day\n\n" +
        "Customer: " + name + "\n" +
        "Mobile: " + mobile + "\n\n" +
        "Thank You for Choosing AutoSphere!"
    );

    closeForm();

});


// INITIALIZE

displayCars();
showConfirmation({

    name: customerName,
    phone: customerPhone,
    car: selectedCar,
    type: "Car Rental"

});
window.location.href = "booking.html";