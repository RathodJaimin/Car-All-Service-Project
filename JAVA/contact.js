const contactForm = document.getElementById("contactForm");

// YOUR BUSINESS EMAIL
const businessEmail = "your-email@example.com";

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    if (!contactForm.reportValidity()) {
        return;
    }

    const formData = new FormData(contactForm);

    const name = formData.get("name");
    const email = formData.get("email");
    const mobile = formData.get("mobile");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const emailSubject = encodeURIComponent(
        "AutoSphere Enquiry - " + subject
    );

    const emailBody = encodeURIComponent(

        "NEW CUSTOMER ENQUIRY\n\n" +

        "Name: " + name + "\n" +

        "Email: " + email + "\n" +

        "Mobile: " + mobile + "\n" +

        "Subject: " + subject + "\n\n" +

        "Message:\n" + message

    );

    const mailURL =
        `mailto:${businessEmail}?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailURL;

});