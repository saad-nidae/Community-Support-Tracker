(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
/*
    Donation Tracker 
    December 3, 2026
    Eric Tarrant
 */

// Stores donation information temporarily.
const donationData = {};

// Stores all donations.
let donations = [];

// Local storage key.
const LOCAL_STORAGE_KEY = "donations";

/**
 * Loads donations from localStorage.
 */
const loadDonations = () => {
    const savedDonations = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedDonations) {
        try {
            donations = JSON.parse(savedDonations);
            if (!Array.isArray(donations)) {
                donations = [];
            }
        } catch (error) {
            donations = [];
            console.log("Unable to load the donations:", error);
        }
    }
};
/**
 * Saves donations to localStorage.
 */
const saveDonations = () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(donations));
};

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
/**
 * Displays all donations in the table.
 */
const displayDonations = () => {
    const tableBody = document.getElementById("donation_table_body");

    tableBody.innerHTML = "";
    donations.forEach((donation, index) => {
        const row = document.createElement("tr");
        // Community Support (Charity Name).
        const charityCell = document.createElement("td");
        charityCell.textContent = donation.charity_name;
        row.appendChild(charityCell);
        // The donation amount.
        const amountCell = document.createElement("td");
        amountCell.textContent = "$" + Number(donation.donation_amount).toFixed(2); row.appendChild(amountCell);
        // The donation date.
        const dateCell = document.createElement("td");
        dateCell.textContent = donation.donation_date;
        row.appendChild(dateCell);
        // The comment from donor.
        const messageCell = document.createElement("td");
        messageCell.textContent = donation.message;
        row.appendChild(messageCell);
        // The delete button.
        const deleteCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete_button");
        deleteButton.dataset.index = index;

        deleteCell.appendChild(deleteButton);
        row.appendChild(deleteCell);

        tableBody.appendChild(row);
    });

    updateTotal();
};

/**
 * Deletes a donation from the array and localStorage.
 *
 * @param index The position of the donation in the array.
 */
const deleteDonation = (index) => {
    donations.splice(index, 1);

    saveDonations();
    displayDonations();
};
/**
 * Calculates and displays the total donations.
 */
const updateTotal = () => {
    const totalElement = document.getElementById("total_donated");

    const total = donations.reduce((sum, donation) => {
        return sum + Number(donation.donation_amount);
    }, 0);

    totalElement.textContent = total.toFixed(2);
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
        donations.push({ ...donationData });
        console.log("Donations array:", donations);
        saveDonations();
        displayDonations();
        console.log("Table after update:", document.getElementById("donation_table_body").innerHTML);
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
    console.log("Table found:", tableBody);
    console.log("Form found:", form);
    loadDonations();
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
    window.addEventListener("DOMContentLoaded", init);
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
},{}]},{},[1]);
