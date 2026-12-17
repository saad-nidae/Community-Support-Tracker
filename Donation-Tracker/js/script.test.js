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
    donations,
    saveDonations,
    loadDonations,
    displayDonations,
    deleteDonation,
    updateTotal,
    init
} = require("./script");

const html = fs.readFileSync(
    path.resolve(__dirname, "../tracker.html"), "utf-8"
);

describe("Donation Tracker Tests", () => {
    beforeEach(() => {
        document.documentElement.innerHTML = html;

        localStorage.clear();
        donations.length = 0;

        Object.keys(donationData).forEach(key => delete donationData[key]);

        document.getElementById("name").value = "Eric Tarrant";
        document.getElementById("email").value = "eric@example.com";
        document.getElementById("donation_amount").value = "25";
        document.getElementById("donation_date").value = "2026-12-03";
        document.getElementById("message").value = "Thank you!";

        init();
    });

    /* Unit Tests */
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

    test("rejects a non-numeric donation amount", () => {
        document.getElementById("donation_amount").value = "abc";

        expect(formHasErrors()).toBe(true);
    });

    test("rejects a negative donation amount", () => {
        document.getElementById("donation_amount").value = "-25";

        expect(formHasErrors()).toBe(true);
    });

    test("returns the correct temporary donation object", () => {
        const donation = processDonation();

        expect(donation).toEqual({
            charity_name: "Eric Tarrant",
            email: "eric@example.com",
            donation_amount: 25,
            donation_date: "2026-12-03",
            message: "Thank you!"
        });
    });

    /* Integration tests */
    test("updates donationData when valid form is submitted", () => {
        document.getElementById("email").value = "eric@gmail.com";

        const event = { preventDefault: jest.fn() };

        const { submitDonation } = require("./script");
        submitDonation(event);

        expect(event.preventDefault).toHaveBeenCalled();
        expect(donationData.charity_name).toBe("Eric Tarrant");
        expect(donationData.email).toBe("eric@gmail.com");
        expect(donationData.donation_amount).toBe(25);
    });

    test("displays validation errors when form data is incomplete", () => {
        document.getElementById("name").value = "";

        const event = { preventDefault: jest.fn() };

        const { submitDonation } = require("./script");
        submitDonation(event);

        expect(event.preventDefault).toHaveBeenCalled();
        expect(formHasErrors()).toBe(true);
    });

    /* Unit Tests */
    test("calculates the total donation amount", () => {
        donations.push(
            { charity_name: "Charity A", donation_amount: 25 },
            { charity_name: "Charity B", donation_amount: 50 },
            { charity_name: "Charity C", donation_amount: 75 }
        );
        updateTotal();

        expect(document.getElementById("total_donated").textContent).toBe("150.00");
    });

    test("updates the total donation amount after deletion", () => {
        donations.push(
            { charity_name: "Charity A", donation_amount: 25 },
            { charity_name: "Charity B", donation_amount: 50 }
        );
        displayDonations();
        deleteDonation(0);

        expect(document.getElementById("total_donated").textContent).toBe("50.00");
    });

    test("removes a donation from localStorage", () => {
        donations.push({
            charity_name: "Charity A",
            donation_amount: 25
        });

        saveDonations();
        deleteDonation(0);

        expect(JSON.parse(localStorage.getItem("donations"))).toEqual([]);
    });

    test("removes a donation from the table", () => {
        donations.push({
            charity_name: "Charity A",
            donation_amount: 25
        });

        displayDonations();
        deleteDonation(0);

        expect(document.getElementById("donation_table_body").rows.length).toBe(0);
    });

    /* Integration Tests */
    test("updates the table after donation data is added", () => {
        donations.push({
            charity_name: "Test Charity",
            donation_amount: 25,
            donation_date: "2026-12-03",
            message: "Test donation"
        });

        displayDonations();

        const tableBody = document.getElementById("donation_table_body");

        expect(tableBody.rows.length).toBe(1);

        expect(tableBody.rows[0].cells[0].textContent).toBe("Test Charity");

        expect(tableBody.rows[0].cells[1].textContent).toBe("$25.00");

        expect(tableBody.rows[0].cells[2].textContent).toBe("2026-12-03");

        expect(tableBody.rows[0].cells[3].textContent).toBe("Test donation");
    });

    test("loads persisted donations and displays them in the table", () => {
        const savedDonations = [{
            charity_name: "Saved Charity",
            donation_amount: 100,
            donation_date: "2026-12-03",
            message: "Saved donation"
        }];

        localStorage.setItem("donations", JSON.stringify(savedDonations));

        loadDonations();
        displayDonations();

        const tableBody = document.getElementById("donation_table_body");

        expect(tableBody.rows.length).toBe(1);
        expect(tableBody.rows[0].cells[0].textContent).toBe("Saved Charity");
        expect(tableBody.rows[0].cells[1].textContent).toBe("$100.00");
    });
});
