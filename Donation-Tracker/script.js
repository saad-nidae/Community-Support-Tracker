/*
    Donation Tracker 
    December 3, 2026
    Eric Tarrant
 */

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

/*
 * Does all the error checking for the form.
 *
 * return   True if an error was found; False if no errors were found
 */
const formHasErrors = () => {
    let errorFlag = false

    const requiredTextFields = ["name", "email"]

    for (const field of requiredTextFields) {
        let textField = document.getElementById(field)

        if (!formFieldHasInput(textField)) {
            console.log("Missing input:", field);
            document.getElementById(field + "_error").style.display = "block"

            if (!errorFlag) {
                textField.focus()
            }

            errorFlag = true
        }
    }

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const email = document.getElementById("email")
    let emailValue = email.value

    console.log("Email tested:", emailValue, "valid:", regex.test(emailValue));

    if (!regex.test(emailValue)) {
        document.getElementById("email_error").style.display = "block"

        if (!errorFlag) {
            email.focus()
            email.select()
        }

        errorFlag = true
    }

    const donationAmount = document.getElementById("donation_amount")

    if (donationAmount.value === "") {
        console.log("No donation entered");
        document.getElementById("donation_amount_error").style.display = "block"

        if (!errorFlag) {
            genre.focus()
        }
        errorFlag = true
    }
    const dateField = document.getElementById("donation_date")
    console.log("Date check:", dateField.value, "min:", dateField.min, "max:", dateField.max);
}

const hideAllErrors = () => {
    const errorFields = document.getElementsByClassName("error")

    for (const field of errorFields) {
        field.style.display = "none"
    }
}

const formFieldHasInput = (fieldElement) => {
    if (fieldElement.value == null || fieldElement.value.trim() == "") {
        return false;
    }

    return true;
}