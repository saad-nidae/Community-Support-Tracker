
/**
 * Defines the test cases for the Donation Tracker script.js module.
 *
 * @author Eric Tarrant
 * @version 1.0.0
 */

const fs = require("fs");
const path = require("path");

const {
    formHasErrors,
    processDonation,
    donationData,
    init
} = require("./script");

const html = fs.readFileSync(
    path.resolve(__dirname, "../tracker.html"),
    "utf-8"
);

describe("Donation Tracker Tests", () => {

    beforeEach(() => {
        document.documentElement.innerHTML = html;

        // Reset temporary donation data
        Object.keys(donationData).forEach(key => delete donationData[key]);

        // Set valid default values
        document.getElementById("name").value = "Eric Tarrant";
        document.getElementById("email").value = "eric@example.com";
        document.getElementById("donation_amount").value = "25";
        document.getElementById("donation_date").value = "2026-12-03";
        document.getElementById("message").value = "Thank you!";
    });

    // unit tests

    describe("Required Fields", () => {

        test("detects missing charity name", () => {
            document.getElementById("name").value = "";

            expect(formHasErrors()).toBe(true);
        });

        test("detects missing donation amount", () => {
            document.getElementById("donation_amount").value = "";

            expect(formHasErrors()).toBe(true);
        });

        test("detects missing donation date", () => {
            document.getElementById("donation_date").value = "";

            expect(formHasErrors()).toBe(true);
        });
    });

    describe("Donation Amount Validation", () => {

        test("rejects a non-numeric donation amount", () => {
            const amount = document.getElementById("donation_amount");

            amount.type = "text";
            amount.value = "abc";

            expect(formHasErrors()).toBe(true);
        });

        test("rejects a negative donation amount", () => {
            document.getElementById("donation_amount").value = "-25";

            expect(formHasErrors()).toBe(true);
        });
    });

    describe("Donation Data Processing", () => {

        test("returns the correct temporary donation object", () => {
            const result = processDonation();

            expect(result).toEqual({
                charity_name: "Eric Tarrant",
                email: "eric@example.com",
                donation_amount: 25,
                donation_date: "2026-12-03",
                message: "Thank you!"
            });
        });
    });

    // integration tests

    describe("Donation Form Submission", () => {

        test("updates donationData when valid form is submitted", () => {
            init();

            const form = document.getElementById("survey_form");

            const event = new Event("submit", {
                bubbles: true,
                cancelable: true
            });

            form.dispatchEvent(event);

            expect(donationData).toEqual({
                charity_name: "Eric Tarrant",
                email: "eric@example.com",
                donation_amount: 25,
                donation_date: "2026-12-03",
                message: "Thank you!"
            });
        });

        test("displays validation errors when form data is incomplete", () => {
            document.getElementById("name").value = "";
            document.getElementById("donation_amount").value = "";

            init();

            const form = document.getElementById("survey_form");

            const event = new Event("submit", {
                bubbles: true,
                cancelable: true
            });

            form.dispatchEvent(event);

            expect(document.getElementById("name_error").style.display)
                .toBe("block");

            expect(document.getElementById("donation_amount_error").style.display)
                .toBe("block");
        });
    });
});
