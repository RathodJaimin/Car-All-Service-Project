// CAR BRANDS AND MODELS

const carData = {

    "Mahindra": [
        "Thar",
        "Thar ROXX",
        "Scorpio N",
        "Scorpio Classic",
        "XUV700",
        "XUV 3XO",
        "Bolero",
        "Bolero Neo"
    ],

    "Tata": [
        "Nexon",
        "Punch",
        "Harrier",
        "Safari",
        "Tiago",
        "Tigor",
        "Altroz",
        "Curvv"
    ],

    "Hyundai": [
        "Creta",
        "Venue",
        "i20",
        "Verna",
        "Exter",
        "Aura",
        "Alcazar"
    ],

    "Maruti Suzuki": [
        "Swift",
        "Baleno",
        "Brezza",
        "Dzire",
        "Ertiga",
        "Wagon R",
        "Fronx",
        "Grand Vitara"
    ],

    "Toyota": [
        "Fortuner",
        "Innova Crysta",
        "Innova Hycross",
        "Glanza",
        "Hyryder",
        "Rumion"
    ],

    "Kia": [
        "Seltos",
        "Sonet",
        "Carens",
        "Carnival",
        "Syros"
    ],

    "Honda": [
        "City",
        "Amaze",
        "Elevate"
    ],

    "MG": [
        "Hector",
        "Astor",
        "Gloster",
        "Comet EV",
        "Windsor EV"
    ],

    "BMW": [
        "3 Series",
        "5 Series",
        "7 Series",
        "X1",
        "X3",
        "X5",
        "X7"
    ],

    "Mercedes-Benz": [
        "C-Class",
        "E-Class",
        "S-Class",
        "GLA",
        "GLC",
        "GLE",
        "G-Class"
    ],

    "Land Rover": [
        "Defender",
        "Range Rover",
        "Range Rover Sport",
        "Discovery"
    ],

    "Audi": [
        "A4",
        "A6",
        "Q3",
        "Q5",
        "Q7",
        "Q8"
    ],

    "Volkswagen": [
        "Virtus",
        "Taigun",
        "Tiguan"
    ],

    "Skoda": [
        "Slavia",
        "Kushaq",
        "Kylaq",
        "Kodiaq"
    ],

    "Renault": [
        "Kwid",
        "Triber",
        "Kiger"
    ],

    "Nissan": [
        "Magnite",
        "X-Trail"
    ]

};


// BRAND DROPDOWN

const brandSelect = document.getElementById("carBrand");

const modelSelect = document.getElementById("carModel");

Object.keys(carData).forEach(brand => {

    const option = document.createElement("option");

    option.value = brand;

    option.textContent = brand;

    brandSelect.appendChild(option);

});


// MODEL DROPDOWN

brandSelect.addEventListener("change", function () {

    const brand = this.value;

    modelSelect.innerHTML = "";

    if (!brand) {

        modelSelect.disabled = true;

        modelSelect.innerHTML =
            '<option value="">Select Brand First</option>';

        return;

    }

    modelSelect.disabled = false;

    modelSelect.innerHTML =
        '<option value="">Select Car Model</option>';

    carData[brand].forEach(model => {

        const option = document.createElement("option");

        option.value = model;

        option.textContent = model;

        modelSelect.appendChild(option);

    });

});


// EMI CALCULATOR

const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", function () {

    const price = Number(document.getElementById("carPrice").value);

    const downPayment = Number(document.getElementById("downPayment").value);

    const interest = Number(document.getElementById("interest").value);

    const tenure = Number(document.getElementById("tenure").value);

    if (
        price <= 0 ||
        downPayment < 0 ||
        downPayment >= price ||
        interest <= 0 ||
        interest > 30
    ) {

        alert("Please enter valid car price, down payment and interest rate.");

        return;

    }

    const loanAmount = price - downPayment;

    const monthlyRate = interest / 12 / 100;

    const totalMonths = tenure;

    const emi = loanAmount *
        monthlyRate *
        Math.pow(1 + monthlyRate, totalMonths) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

    const totalPayment = emi * totalMonths;

    const totalInterest = totalPayment - loanAmount;


    document.getElementById("showPrice").textContent =
        price.toLocaleString("en-IN");

    document.getElementById("showDown").textContent =
        downPayment.toLocaleString("en-IN");

    document.getElementById("showLoan").textContent =
        loanAmount.toLocaleString("en-IN");

    document.getElementById("showEMI").textContent =
        Math.round(emi).toLocaleString("en-IN");

    document.getElementById("showInterest").textContent =
        Math.round(totalInterest).toLocaleString("en-IN");


    document.getElementById("emiResult").style.display = "block";

});


// FORM SUBMISSION

document.getElementById("financeForm").addEventListener("submit", function (e) {

    e.preventDefault();

    if (!this.reportValidity()) {
        return;
    }

    const formData = new FormData(this);

    const financeData = {};

    formData.forEach((value, key) => {

        if (!(value instanceof File)) {
            financeData[key] = value;
        }

    });

    financeData.financeID = "AS-FIN-" + Date.now();

    financeData.status = "Enquiry Submitted";

    financeData.date = new Date().toLocaleString();

    let applications = JSON.parse(
        localStorage.getItem("autoSphereFinance")
    ) || [];

    applications.push(financeData);

    localStorage.setItem(
        "autoSphereFinance",
        JSON.stringify(applications)
    );

    const message = document.getElementById("successMessage");

    message.style.display = "block";

    message.innerHTML = `
        <h2>✓ Finance Enquiry Submitted!</h2>

        <p>Your Finance ID: ${financeData.financeID}</p>

        <p>Car: ${financeData.brand} ${financeData.model}</p>

        <p>Our team will contact you regarding your enquiry.</p>

        <p><strong>Note:</strong> This is an enquiry, not a loan approval.
        Final approval depends on the lender's verification.</p>
    `;

    this.reset();

    modelSelect.disabled = true;

    modelSelect.innerHTML =
        '<option value="">Select Brand First</option>';

    document.getElementById("emiResult").style.display = "none";

    message.scrollIntoView({
        behavior: "smooth"
    });

});