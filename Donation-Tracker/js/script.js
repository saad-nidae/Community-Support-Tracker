/*
    Donation Tracker 
    December 3, 2026
    Eric Tarrant
 */

// Stores donation information temporarily.
const donationData = {};

// Stores all donations.
const donations = [];

/**
 * Processes the donation form data.
 *
 * @returns {Object} An object containing the donation information.
 */
const processDonation = () => {
    return {
        charity_name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        donation_amount: Number(document.getElementById("donation_amount").value),
        donation_date: document.getElementById("donation_date").value,
        message: document.getElementById("message").value.trim()
    };
};

const validate = (e) => {
    // Hides all error elements on the page
    hideAllErrors();

    // Determine if the form has errors
    if (formHasErrors()) {
        console.log("Validation failed");

        // Prevents the form from submitting
        e.preventDefault();
        return false;
    }

    console.log("Validation passed");
    return true;
}
/**
 * Handles the donation form submission.
 *
 * @param e The form submission event.
 */
const submitDonation = (e) => {
    // Prevents the browser from submitting the form
    e.preventDefault();

    // Validate the form before processing donation data
    if (validate(e)) {
        // Store donation information in the temporary object
        Object.assign(donationData, processDonation());
        // Add donation to the array.
        donations.push({ ...donationData });
        // Save donations to localStorage.
        saveDonations();
        // Update table and summary.
        displayDonations();

        console.log("Donation submitted:", donationData);
    }
};

/*
 * Does all the error checking for the form.
 *
 * return   True if an error was found; False if no errors were found
 */
const formHasErrors = () => {
    let errorFlag = false;

    const requiredTextFields = ["name", "email"];

    for (const field of requiredTextFields) {
        let textField = document.getElementById(field);

        if (!formFieldHasInput(textField)) {
            console.log("Missing input:", field);

            document.getElementById(field + "_error").style.display = "block";

            if (!errorFlag) {
                textField.focus();
            }

            errorFlag = true;
        }
    }

    // Validate email format
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const email = document.getElementById("email");
    let emailValue = email.value;

    console.log("Email tested:", emailValue, "valid:", regex.test(emailValue));

    if (emailValue.trim() !== "" && !regex.test(emailValue)) {
        document.getElementById("email_error").style.display = "block";

        if (!errorFlag) {
            email.focus();
            email.select();
        }

        errorFlag = true;
    }

    // Validate donation amount
    const donationAmount = document.getElementById("donation_amount");
    if (
        donationAmount.value === "" ||
        isNaN(donationAmount.value) ||
        Number(donationAmount.value) <= 0
    ) {
        console.log("Invalid donation amount");

        document.getElementById("donation_amount_error").style.display = "block";

        if (!errorFlag) {
            donationAmount.focus();
        }

        errorFlag = true;
    }

    // Validate donation date
    const dateField = document.getElementById("donation_date");

    console.log("Date check:", dateField.value, "min:", dateField.min, "max:", dateField.max);

    if (dateField.value === "") {
        console.log("No date entered");

        document.getElementById("donation_date_error").style.display = "block";

        if (!errorFlag) {
            dateField.focus();
        }

        errorFlag = true;
    }

    return errorFlag;
}

/*
 * Hides all error messages on the page.
 */
const hideAllErrors = () => {
    const errorFields = document.getElementsByClassName("error");

    for (const field of errorFields) {
        field.style.display = "none";
    }
}

/*
 * Checks whether a form field contains input.
 *
 * @param fieldElement   The form field to check
 * @returns              True if input exists; False otherwise
 */
const formFieldHasInput = (fieldElement) => {
    if (fieldElement.value == null || fieldElement.value.trim() == "") {
        return false;
    }

    return true;
}

/**
 * Initializes the page.
 */
function init() {
    const form = document.getElementById("survey_form");
    const tableBody = document.getElementById("donation_table_body");

    console.log("Form found:", form);

    // Load previously saved donations.
    loadDonations();

    // Display saved donations.
    displayDonations();

    if (form) {
        form.addEventListener("submit", submitDonation);
    }

    // Handle delete button clicks.
    if (tableBody) {
        tableBody.addEventListener("click", (e) => {
            if (e.target.classList.contains("delete_button")) {
                const index = Number(e.target.dataset.index);

                deleteDonation(index);
            }
        });
    }
}

if (typeof window !== "undefined") {
    window.onload = init;
}

// Allows methods to be accessed by a Node module.
module.exports = {
    validate,
    formHasErrors,
    hideAllErrors,
    formFieldHasInput,
    init,
    processDonation,
    submitDonation,
    displayDonations,
    deleteDonation,
    loadDonations,
    saveDonations,
    updateTotal,
    donations,
    donationData
};