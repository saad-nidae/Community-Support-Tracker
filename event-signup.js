/* Name: Daniel Zarco
    Date: 6/10/2024
*/

let eventSignupData = {};

function validateForm(data) {
    const errors = {};

    if (!data.eventName.trim()) {
        errors.eventName = "Event name is required.";
    }

    if (!data.companyName.trim()) {
        errors.companyName = "Company representative name is required.";
    }

    if (!data.email.trim()) {
        errors.email = "Email is required.";
    } else {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(data.email)) {
            errors.email = "Please enter a valid email address";
        }
    }

    const validRoles = ["sponsor","organizer", "volunteer"];

    if (!validRoles.includes(data.roleSelect)) {
        errors.roleSelect = "Please select a valid role.";
    }
    return errors;
}

function processEventSignup(data) {
    return {
        eventName: data.eventName.trim(),
        companyName: data.companyName.trim(),
        email: data.email.trim(),
        roleSelect: data.roleSelect
    };
}

if (typeof document !== "undefined") {
    const form = document.getElementById("eventSignupForm");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = {
            eventName: document.getElementById("eventName").value,
            companyName: document.getElementById("companyName").value,
            email: document.getElementById("email").value,
            roleSelect: document.getElementById("roleSelect").value
        };

        const errors = validateForm(formData);

        document.querySelectorAll(".error").forEach(function(error){
            error.textContent = "";
        });

        document.getElementById("form-message").textContent = "";

        if (Object.keys(errors).length > 0) {
            for (const field in errors) {
                document.getElementById(field + "Error").textContent = errors[field];

            }

            return;
        }

        eventSignupData = processEventSignup(formData);

        document.getElementById("form-message").textContent = "Form submitted successfully!";

        console.log(eventSignupData);
        
    });
}

if (typeof module !== "undefined") {
    module.exports = {
        validateForm,
        processEventSignup
    };
}