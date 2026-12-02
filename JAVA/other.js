// SELECT FINANCE SERVICE

function selectFinance(type) {

    document.getElementById("financeType").value = type;

    document.getElementById("application").scrollIntoView({

        behavior: "smooth"

    });

}


// FINANCE FORM SUBMISSION

document.getElementById("financeForm").addEventListener("submit", function (e) {

    e.preventDefault();

    if (!this.reportValidity()) {
        return;
    }

    const formData = new FormData(this);

    const financeData = {};

    formData.forEach((value, key) => {

        financeData[key] = value;

    });


    // GENERATE ENQUIRY ID

    financeData.enquiryID = "AS-OTHER-" + Date.now();

    financeData.status = "Pending";

    financeData.date = new Date().toLocaleString();


    // SAVE IN LOCAL STORAGE

    let enquiries = JSON.parse(

        localStorage.getItem("autoSphereOtherFinance")

    ) || [];


    enquiries.push(financeData);


    localStorage.setItem(

        "autoSphereOtherFinance",

        JSON.stringify(enquiries)

    );


    // SUCCESS MESSAGE

    const success = document.getElementById("successMessage");

    success.style.display = "block";

    success.innerHTML = `

        <h3>✓ Enquiry Submitted Successfully!</h3>

        <p>Enquiry ID: ${financeData.enquiryID}</p>

        <p>Finance Service: ${financeData.financeType}</p>

        <p>Status: Pending</p>

        <p>Thank you for contacting AutoSphere.</p>

    `;


    this.reset();

    success.scrollIntoView({

        behavior: "smooth"

    });

});