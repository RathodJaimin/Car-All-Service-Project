
// ================= CAR DATA =================

const cars = [

    {
        id: 1,
        name: "Mahindra Thar",
        brand: "Mahindra",
        year: 2024,
        fuel: "Diesel",
        variant: "LX Hard Top 4WD",
        price: 899999,
        image: "../ASSETS/Mahindra thar.jpg",

        transmission: "Manual",
        engine: "2184 CC",
        mileage: "15.2 KM/L",
        kmDriven: "15,000 KM",
        seating: "4 Seater",
        color: "Black",
        owner: "1st Owner",
        bodyType: "SUV",
        driveType: "4WD",

        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Anand, Gujarat",

        features: [
            "Touchscreen Display",
            "Rear Camera",
            "Airbags",
            "ABS",
            "Alloy Wheels",
            "Power Steering",
            "Parking Sensors",
            "Cruise Control"
        ],

        description: "Mahindra Thar is a powerful SUV designed for adventure and off-road driving."
    },

    {
        id: 2,
        name: "Maruti Swift",
        brand: "Maruti Suzuki",
        year: 2023,
        fuel: "Petrol",
        variant: "VXi Manual",
        price: 649999,
        image: "../ASSETS/Red Suzuki Swift at Sunset.png",

        transmission: "Manual",
        engine: "1197 CC",
        mileage: "22 KM/L",
        kmDriven: "20,000 KM",
        seating: "5 Seater",
        color: "Red",
        owner: "1st Owner",
        bodyType: "Hatchback",
        driveType: "FWD",

        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Ahmedabad, Gujarat",

        features: [
            "Power Steering",
            "ABS",
            "Airbags",
            "Power Windows",
            "Music System",
            "Central Locking",
            "Rear Parking Sensors"
        ],

        description: "Maruti Swift is a stylish and comfortable hatchback suitable for everyday driving."
    },

    {
        id: 3,
        name: "Toyota Fortuner",
        brand: "Toyota",
        year: 2024,
        fuel: "Diesel",
        variant: "4X2 AT",
        price: 3500000,
        image: "../ASSETS/Designer.png",

        transmission: "Automatic",
        engine: "2755 CC",
        mileage: "14.4 KM/L",
        kmDriven: "10,000 KM",
        seating: "7 Seater",
        color: "Black",
        owner: "1st Owner",
        bodyType: "SUV",
        driveType: "4X2",

        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Vadodara, Gujarat",

        features: [
            "Touchscreen Display",
            "360 Camera",
            "Cruise Control",
            "Airbags",
            "Leather Seats",
            "Parking Sensors",
            "ABS",
            "Alloy Wheels"
        ],

        description: "Toyota Fortuner is a premium SUV offering comfort, performance and spacious seating."
    },

    {
        id: 4,
        name: "Mercedes-Benz GLE",
        brand: "Mercedes-Benz",
        year: 2024,
        fuel: "Diesel",
        variant: "GLE 300d 4MATIC",
        price: 9700000,
        image: "../ASSETS/mercedes.jpeg",
        transmission: "Automatic",
        engine: "1993 CC",
        mileage: "15 KM/L",
        kmDriven: "8,000 KM",
        seating: "5 Seater",
        color: "Black",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Ahmedabad, Gujarat",
        features: [
            "Panoramic Sunroof",
            "360 Camera",
            "Ambient Lighting",
            "Leather Seats",
            "Cruise Control",
            "Wireless Charging",
            "Airbags",
            "Digital Display"
        ],
        description: "Mercedes-Benz GLE is a luxury SUV offering premium comfort, advanced technology and powerful performance."
    },

    {
        id: 5,
        name: "BMW X5",
        brand: "BMW",
        year: 2024,
        fuel: "Diesel",
        variant: "xDrive30d",
        price: 9500000,
        image: "../ASSETS/BMW X5 30D.jpeg",
        transmission: "Automatic",
        engine: "2993 CC",
        mileage: "13 KM/L",
        kmDriven: "12,000 KM",
        seating: "5 Seater",
        color: "White",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Vadodara, Gujarat",
        features: [
            "Panoramic Sunroof",
            "BMW Curved Display",
            "360 Camera",
            "Harman Kardon Sound",
            "Leather Seats",
            "Wireless Charging",
            "Cruise Control",
            "Airbags"
        ],
        description: "BMW X5 combines sporty driving dynamics, luxury interiors and advanced technology."
    },

    {
        id: 6,
        name: "Audi Q7",
        brand: "Audi",
        year: 2024,
        fuel: "Petrol",
        variant: "Premium Plus",
        price: 8500000,
        image: "../ASSETS/audi.jpeg",
        transmission: "Automatic",
        engine: "2995 CC",
        mileage: "11 KM/L",
        kmDriven: "9,000 KM",
        seating: "7 Seater",
        color: "Black",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Ahmedabad, Gujarat",
        features: [
            "Virtual Cockpit",
            "Panoramic Sunroof",
            "360 Camera",
            "Matrix LED Headlights",
            "Leather Seats",
            "Audi Sound System",
            "Cruise Control",
            "Airbags"
        ],
        description: "Audi Q7 is a premium seven-seater SUV with elegant design, luxury interiors and excellent comfort."
    },

    {
        id: 7,
        name: "Land Rover Defender",
        brand: "Land Rover",
        year: 2024,
        fuel: "Diesel",
        variant: "110 HSE",
        price: 12500000,
        image: "../ASSETS/defender.png",
        transmission: "Automatic",
        engine: "2997 CC",
        mileage: "11 KM/L",
        kmDriven: "7,000 KM",
        seating: "7 Seater",
        color: "White",
        owner: "1st Owner",
        bodyType: "Off-Road SUV",
        driveType: "4X4",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Surat, Gujarat",
        features: [
            "Terrain Response",
            "360 Camera",
            "Panoramic Sunroof",
            "Meridian Sound System",
            "Air Suspension",
            "Off-Road Modes",
            "Leather Seats",
            "Airbags"
        ],
        description: "Land Rover Defender delivers iconic design, premium comfort and impressive off-road capability."
    },

    {
        id: 8,
        name: "Range Rover Sport",
        brand: "Land Rover",
        year: 2024,
        fuel: "Diesel",
        variant: "Dynamic SE",
        price: 14500000,
        image: "../ASSETS/Ranger rover.jpeg",
        transmission: "Automatic",
        engine: "2997 CC",
        mileage: "10 KM/L",
        kmDriven: "6,000 KM",
        seating: "5 Seater",
        color: "Black",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Ahmedabad, Gujarat",
        features: [
            "Panoramic Sunroof",
            "Meridian Sound",
            "Air Suspension",
            "360 Camera",
            "Touchscreen Display",
            "Heated Seats",
            "Adaptive Cruise Control",
            "Airbags"
        ],
        description: "Range Rover Sport offers outstanding luxury, bold styling and powerful road performance."
    },

    {
        id: 9,
        name: "Porsche Cayenne",
        brand: "Porsche",
        year: 2024,
        fuel: "Petrol",
        variant: "Standard",
        price: 13500000,
        image: "../ASSETS/porsche.jpeg",
        transmission: "Automatic",
        engine: "2995 CC",
        mileage: "10 KM/L",
        kmDriven: "5,000 KM",
        seating: "5 Seater",
        color: "White",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Vadodara, Gujarat",
        features: [
            "Sport Chrono Package",
            "Panoramic Roof",
            "Premium Audio",
            "Digital Display",
            "Leather Interior",
            "360 Camera",
            "Parking Assist",
            "Airbags"
        ],
        description: "Porsche Cayenne combines sports car performance with luxury SUV practicality."
    },

    {
        id: 10,
        name: "Volvo XC90",
        brand: "Volvo",
        year: 2024,
        fuel: "Petrol",
        variant: "B6 Ultimate",
        price: 10500000,
        image: "../ASSETS/volvo.jpeg",
        transmission: "Automatic",
        engine: "1969 CC",
        mileage: "12 KM/L",
        kmDriven: "11,000 KM",
        seating: "7 Seater",
        color: "Grey",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Ahmedabad, Gujarat",
        features: [
            "Bowers & Wilkins Audio",
            "Panoramic Sunroof",
            "360 Camera",
            "Pilot Assist",
            "Leather Seats",
            "Google Built-in",
            "Parking Sensors",
            "Airbags"
        ],
        description: "Volvo XC90 is a sophisticated family SUV known for safety, Scandinavian design and comfort."
    },

    {
        id: 11,
        name: "Lexus RX",
        brand: "Lexus",
        year: 2024,
        fuel: "Hybrid",
        variant: "350h Luxury",
        price: 9500000,
        image: "../ASSETS/lexus.jpeg",
        transmission: "Automatic",
        engine: "2487 CC",
        mileage: "18 KM/L",
        kmDriven: "4,000 KM",
        seating: "5 Seater",
        color: "Silver",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Surat, Gujarat",
        features: [
            "Hybrid Technology",
            "Panoramic Roof",
            "Premium Audio",
            "360 Camera",
            "Ventilated Seats",
            "Wireless Charging",
            "Touchscreen Display",
            "Airbags"
        ],
        description: "Lexus RX offers refined hybrid performance, exceptional comfort and premium craftsmanship."
    },

    {
        id: 12,
        name: "Jaguar F-Pace",
        brand: "Jaguar",
        year: 2024,
        fuel: "Diesel",
        variant: "R-Dynamic S",
        price: 7500000,
        image: "../ASSETS/AVR Jaguar F-Pace.jpg",
        transmission: "Automatic",
        engine: "1997 CC",
        mileage: "15 KM/L",
        kmDriven: "8,000 KM",
        seating: "5 Seater",
        color: "Blue",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Vadodara, Gujarat",
        features: [
            "Panoramic Roof",
            "Meridian Sound",
            "Touch Pro Display",
            "360 Camera",
            "Leather Seats",
            "Adaptive Cruise Control",
            "LED Headlights",
            "Airbags"
        ],
        description: "Jaguar F-Pace brings together sporty styling, luxury comfort and dynamic driving performance."
    },

    {
        id: 13,
        name: "Mercedes-Benz GLS",
        brand: "Mercedes-Benz",
        year: 2024,
        fuel: "Diesel",
        variant: "GLS 450d 4MATIC",
        price: 13500000,
        image: "../ASSETS/mercedes gls.jpeg",
        transmission: "Automatic",
        engine: "2989 CC",
        mileage: "12 KM/L",
        kmDriven: "6,000 KM",
        seating: "7 Seater",
        color: "Black",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Ahmedabad, Gujarat",
        features: [
            "MBUX Infotainment",
            "Panoramic Sunroof",
            "Air Suspension",
            "360 Camera",
            "Burmester Sound",
            "Ambient Lighting",
            "Heated Seats",
            "Airbags"
        ],
        description: "Mercedes-Benz GLS is a flagship luxury SUV offering spacious seven-seat comfort and advanced technology."
    },

    {
        id: 14,
        name: "BMW X7",
        brand: "BMW",
        year: 2024,
        fuel: "Diesel",
        variant: "xDrive40d",
        price: 12500000,
        image: "../ASSETS/x7.jpeg",
        transmission: "Automatic",
        engine: "2993 CC",
        mileage: "13 KM/L",
        kmDriven: "7,000 KM",
        seating: "7 Seater",
        color: "White",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Surat, Gujarat",
        features: [
            "Panoramic Sky Lounge",
            "BMW Curved Display",
            "Harman Kardon Sound",
            "360 Camera",
            "Air Suspension",
            "Ambient Lighting",
            "Gesture Control",
            "Airbags"
        ],
        description: "BMW X7 is a premium full-size SUV featuring powerful performance, advanced technology and spacious luxury."
    },

    {
        id: 15,
        name: "FORD Mustang GT",
        brand: "FORD",
        year: 2024,
        fuel: "Petrol",
        variant: "GT",
        price: 11500000,
        image: "../ASSETS/Ford Mustang.jpeg",
        transmission: "Automatic",
        engine: "2995 CC",
        mileage: "10 KM/L",
        kmDriven: "5,000 KM",
        seating: "2 Seater",
        color: "Grey",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Vadodara, Gujarat",
        features: [
            "Virtual Cockpit",
            "Panoramic Sunroof",
            "Matrix LED Lights",
            "Bang & Olufsen Sound",
            "360 Camera",
            "Leather Seats",
            "Touchscreen Display",
            "Airbags"
        ],
        description: "FORD Mustang GT delivers exhilarating performance and iconic styling."
    },

    {
        id: 16,
        name: "Toyota Land Cruiser",
        brand: "Toyota",
        year: 2024,
        fuel: "Diesel",
        variant: "LC300 ZX",
        price: 22000000,
        image: "../ASSETS/land crusier.jpeg",
        transmission: "Automatic",
        engine: "3346 CC",
        mileage: "10 KM/L",
        kmDriven: "3,000 KM",
        seating: "5 Seater",
        color: "White",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "4X4",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Ahmedabad, Gujarat",
        features: [
            "Multi Terrain Select",
            "Crawl Control",
            "Panoramic Roof",
            "360 Camera",
            "Leather Seats",
            "Premium Sound System",
            "Adaptive Cruise Control",
            "Airbags"
        ],
        description: "Toyota Land Cruiser is an iconic premium SUV offering outstanding durability, comfort and off-road capability."
    },

    {
        id: 17,
        name: "Jeep Grand Cherokee",
        brand: "Jeep",
        year: 2024,
        fuel: "Petrol",
        variant: "Limited (O)",
        price: 6800000,
        image: "../ASSETS/jee.jpeg",
        transmission: "Automatic",
        engine: "1995 CC",
        mileage: "10 KM/L",
        kmDriven: "9,000 KM",
        seating: "5 Seater",
        color: "Black",
        owner: "1st Owner",
        bodyType: "Luxury SUV",
        driveType: "4X4",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Available",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Surat, Gujarat",
        features: [
            "Quadra-Trac System",
            "Panoramic Sunroof",
            "360 Camera",
            "Premium Audio",
            "Leather Seats",
            "Digital Display",
            "Parking Sensors",
            "Airbags"
        ],
        description: "Jeep Grand Cherokee combines premium comfort, bold styling and legendary Jeep capability."
    },

    {
        id: 18,
        name: "FORD ENDEAVOUR",
        brand: "FORD",
        year: 2024,
        fuel: "Diesel",
        variant: "GT-Line AWD",
        price: 12500000,
        image: "../ASSETS/Ford endeavour.jpg",
        transmission: "Automatic",
        engine: "2999 CC",
        mileage: "10 KM/L",
        kmDriven: "2,000 KM",
        seating: "6 Seater",
        color: "White",
        owner: "1st Owner",
        bodyType: "Diesel SUV",
        driveType: "AWD",
        registration: "Gujarat",
        insurance: "Valid",
        puc: "Not Required",
        rc: "Available",
        condition: "Excellent",
        accidentHistory: "No",
        serviceHistory: "Available",
        location: "Ahmedabad, Gujarat",
        features: [
            "Diesel Engine",
            "Panoramic Sunroof",
            "360 Camera",
            "Digital Cockpit",
            "Relaxation Seats",
            "Wireless Charging",
            "Advanced Driver Assistance",
            "Airbags"
        ],
        description: "FORD ENDEAVOUR is a premium diesel SUV featuring futuristic design, spacious interiors and advanced diesel technology."
    }

];



// ================= SELECT ELEMENTS =================

const carContainer = document.getElementById("carContainer");

const detailsScreen = document.getElementById("carDetailsScreen");

const detailsContent = document.getElementById("carDetailsContent");

const backBtn = document.getElementById("backBtn");

const carSection = document.getElementById("carSection");

const registrationForm = document.getElementById("registrationForm");

const bookingForm = document.getElementById("bookingForm");

const selectedCar = document.getElementById("selectedCar");


// ================= FORMAT PRICE =================

function formatPrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}


// ================= DISPLAY ALL CARS =================

function displayCars() {

    carContainer.innerHTML = cars.map(car => `

        <div class="car-card">

            <img src="${car.image}"
                 alt="${car.name}"
                 onerror="this.src='https://placehold.co/600x400?text=Car+Image'">

            <div class="car-info">

                <h2>${car.name}</h2>

                <p><b>Fuel Type:</b> ${car.fuel}</p>

                <p><b>Variant:</b> ${car.variant}</p>

                <p><b>Model Year:</b> ${car.year}</p>

                <p><b>KM Driven:</b> ${car.kmDriven}</p>

                <h3 class="price">
                    Price: ${formatPrice(car.price)}
                </h3>

                <button class="view-btn" data-id="${car.id}">
                    View Full Details →
                </button>

            </div>

        </div>

    `).join("");

}


// ================= SPECIFICATION FUNCTION =================

function createSpecifications(items) {

    return `

        <div class="spec-grid">

            ${items.map(item => `

                <div class="spec-box">

                    <span>${item[0]}</span>

                    <h3>${item[1]}</h3>

                </div>

            `).join("")}

        </div>

    `;

}


// ================= DISPLAY FULL CAR DETAILS =================

function showCarDetails(car) {

    // SELECTED CAR NAME IN FORM

    selectedCar.textContent =
        "Selected Car: " + car.name +
        " | Price: " + formatPrice(car.price);


    detailsContent.innerHTML = `

        <!-- DETAILS HEADER -->

        <div class="details-header">

            <div>

                <p class="small-title">
                    AUTOSPHERE PREMIUM COLLECTION
                </p>

                <h1>${car.name}</h1>

                <p>${car.variant}</p>

            </div>

            <div class="price-box">

                <span>Car Selling Price</span>

                <h2>${formatPrice(car.price)}</h2>

            </div>

        </div>


        <!-- CAR IMAGE -->

        <img src="${car.image}"
             alt="${car.name}"
             class="main-car-image"
             onerror="this.src='https://placehold.co/1000x450?text=Car+Image'">


        <!-- DESCRIPTION -->

        <div class="description-box">

            <h2>About This Car</h2>

            <p>${car.description}</p>

        </div>


        <!-- BASIC INFORMATION -->

        <h2 class="detail-title">
            Basic Information
        </h2>

        ${createSpecifications([

        ["Car Name", car.name],
        ["Brand", car.brand],
        ["Model Year", car.year],
        ["Variant", car.variant],
        ["Body Type", car.bodyType],
        ["Color", car.color],
        ["Seating Capacity", car.seating],
        ["Previous Owner", car.owner]

    ])}


        <!-- ENGINE DETAILS -->

        <h2 class="detail-title">
            Engine & Performance
        </h2>

        ${createSpecifications([

        ["Fuel Type", car.fuel],
        ["Engine Capacity", car.engine],
        ["Transmission", car.transmission],
        ["Mileage", car.mileage],
        ["KM Driven", car.kmDriven],
        ["Drive Type", car.driveType]

    ])}


        <!-- DOCUMENT DETAILS -->

        <h2 class="detail-title">
            Documents & Verification
        </h2>

        ${createSpecifications([

        ["Registration State", car.registration],
        ["RC Book", car.rc],
        ["Insurance", car.insurance],
        ["PUC Certificate", car.puc],
        ["Service History", car.serviceHistory],
        ["Accident History", car.accidentHistory],
        ["Car Condition", car.condition],
        ["Location", car.location]

    ])}


        <!-- FEATURES -->

        <h2 class="detail-title">
            Premium Features
        </h2>

        <div class="feature-container">

            ${car.features.map(feature => `

                <div class="feature-box">
                    ✓ ${feature}
                </div>

            `).join("")}

        </div>


        <!-- ENQUIRY SECTION -->

        <div class="buy-contact">

            <div>

                <h2>Interested in Buying This Car?</h2>

                <p>
                    Complete the registration form below
                    to submit your enquiry.
                </p>

            </div>

            <button id="enquireBtn">
                Register Now →
            </button>

        </div>

    `;


    // ================= ENQUIRE BUTTON =================

    const enquireBtn = document.getElementById("enquireBtn");

    enquireBtn.addEventListener("click", function () {

        registrationForm.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

}


// ================= VIEW FULL DETAILS CLICK =================

carContainer.addEventListener("click", function (event) {

    const button = event.target.closest(".view-btn");

    if (!button) return;

    const car = cars.find(item =>
        item.id === Number(button.dataset.id)
    );

    if (!car) return;

    showCarDetails(car);

    carSection.style.display = "none";

    detailsScreen.style.display = "block";

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ================= BACK TO CARS =================

backBtn.addEventListener("click", function () {

    detailsScreen.style.display = "none";

    carSection.style.display = "block";

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ================= REGISTRATION FORM SUBMIT =================

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("fullname").value;

    const mobile = document.getElementById("mobile").value;

    const dob = document.getElementById("dob").value;

    if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Please Enter Valid 10 Digit Mobile Number!");

        return;

    }

    alert(

        "REGISTRATION SUCCESSFUL!\n\n" +

        "Thank You " + name + "!\n\n" +

        "Your Car: " + selectedCar.textContent + "\n\n" +

        "Date Of Birth: " + dob + "\n\n" +

        "Mobile: " + mobile + "\n\n" +

        "AutoSphere Team Will Contact You Soon."

    );

    bookingForm.reset();

});


// ================= INITIALIZE =================

displayCars();
document.getElementById("bookingForm").addEventListener("submit", function (e) {

    e.preventDefault();

    // Get customer details
    const name = document.getElementById("fullname").value;
    const phone = document.getElementById("mobile").value;

    // Get selected car
    const car = document.getElementById("selectedCar").textContent;

    // Get current date
    const date = new Date().toLocaleDateString("en-IN");

    // Booking information
    const bookingData = {

        name: name,
        phone: phone,
        registration: "-",
        car: car,
        date: date,
        type: "Car Purchase"

    };

    // Save data
    sessionStorage.setItem(
        "confirmedBooking",
        JSON.stringify(bookingData)
    );

    // Redirect to confirmation page
    window.location.href = "booking.html";

});