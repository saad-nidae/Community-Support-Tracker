
/**
 * Defines the test cases for the Donation Tracker script.js module.
 *
 * @author Eric Tarrant
 * @version 1.0.0
 */

// Imports methods from the script we are testing
const {
    validate,
    formHasErrors,
    hideAllErrors,
    formFieldHasInput
} = require("./script");

const fs = require("fs");
const path = require("path");

// Reads the HTML the script being tested works with
const html = fs.readFileSync(path.resolve(__dirname, "../tracker.html"), "utf-8");

// Executes before each test in the module
beforeEach(() => {
    // Mounts the HTML content to the virtual DOM
    document.documentElement.innerHTML = html.toString();

    // Sets up valid form values
    document.getElementById("name").value = "Eric Tarrant";
    document.getElementById("email").value = "eric@example.com";
    document.getElementById("donation_amount").value = "25";
    document.getElementById("donation_date").value = "2026-12-03";
});

/**
 * formFieldHasInput(fieldElement)
 * --- 1. field contains input
 * --- 2. field contains only whitespace
 * --- 3. field is empty
 */
describe("formFieldHasInput", () => {
    test("returns true when field contains input", () => {
        const field = document.getElementById("name");

        expect(formFieldHasInput(field)).toBe(true);
    });

    test("returns false when field contains only whitespace", () => {
        const field = document.getElementById("name");
        field.value = "   ";

        expect(formFieldHasInput(field)).toBe(false);
    });

    test("returns false when field is empty", () => {
        const field = document.getElementById("name");
        field.value = "";

        expect(formFieldHasInput(field)).toBe(false);
    });
});

/**
 * formHasErrors()
 * --- 1. all fields contain valid input
 * --- 2. name is missing
 * --- 3. email is missing
 * --- 4. email format is invalid
 * --- 5. donation amount is missing
 * --- 6. donation date is missing
 */
describe("formHasErrors", () => {
    test("returns false when all fields are valid", () => {
        expect(formHasErrors()).toBe(false);
    });

    test("returns true when name is missing", () => {
        document.getElementById("name").value = "";

        expect(formHasErrors()).toBe(true);
        expect(document.getElementById("name_error").style.display)
            .toBe("block");
    });

    test("returns true when email is missing", () => {
        document.getElementById("email").value = "";

        expect(formHasErrors()).toBe(true);
        expect(document.getElementById("email_error").style.display)
            .toBe("block");
    });

    test("returns true when email format is invalid", () => {
        document.getElementById("email").value = "invalidemail";

        expect(formHasErrors()).toBe(true);
        expect(document.getElementById("email_error").style.display)
            .toBe("block");
    });

    test("returns true when donation amount is missing", () => {
        document.getElementById("donation_amount").value = "";

        expect(formHasErrors()).toBe(true);
        expect(document.getElementById("donation_amount_error").style.display)
            .toBe("block");
    });

    test("returns true when donation date is missing", () => {
        document.getElementById("donation_date").value = "";

        expect(formHasErrors()).toBe(true);
        expect(document.getElementById("donation_date_error").style.display)
            .toBe("block");
    });
});

/**
 * hideAllErrors()
 * --- 1. hides all error messages
 */
describe("hideAllErrors", () => {
    test("hides all error messages", () => {
        const errorFields = document.getElementsByClassName("error");

        // Arrange
        for (const field of errorFields) {
            field.style.display = "block";
        }

        // Act
        hideAllErrors();

        // Assert
        for (const field of errorFields) {
            expect(field.style.display).toBe("none");
        }
    });
});

/**
 * validate(e)
 * --- 1. form contains errors
 * --- 2. form contains no errors
 */
describe("validate", () => {
    test("prevents submission when form contains errors", () => {
        // Arrange
        document.getElementById("name").value = "";

        const event = {
            preventDefault: jest.fn()
        };

        // Act
        const result = validate(event);

        // Assert
        expect(result).toBe(false);
        expect(event.preventDefault).toHaveBeenCalled();
    });

    test("allows submission when form contains no errors", () => {
        // Arrange
        const event = {
            preventDefault: jest.fn()
        };

        // Act
        const result = validate(event);

        // Assert
        expect(result).toBe(true);
        expect(event.preventDefault).not.toHaveBeenCalled();
    });
});
