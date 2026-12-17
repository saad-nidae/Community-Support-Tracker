
/**
 * Defines the test cases for the Donation Tracker script.js module.
 *
 * @author Eric Tarrant
 * @version 1.0.0
 */

const fs = require("fs");
const path = require("path");

const {
    donations,
    loadDonations,
    saveDonations,
    displayDonations,
    deleteDonation,
    updateTotal,
    init
} = require("./script");

const html = fs.readFileSync(
    path.resolve(__dirname, "../tracker.html"), "utf-8");

describe("Donation Tracker Tests", () => {

    beforeEach(() => {
        document.documentElement.innerHTML = html;

        // Clear localStorage and reset donations.
        localStorage.clear();
        donations.length = 0;

        // Set up the page.
        init();
    });

    // Unit tests
    describe("Donation Summary", () => {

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
                { charity_name: "Charity B", donation_amount: 50 });

            displayDonations();
            deleteDonation(0);
            expect(document.getElementById("total_donated").textContent).toBe("50.00");
        });
    });

    describe("Donation Deletion", () => {

        test("removes a donation from localStorage", () => {
            donations.push(
                { charity_name: "Charity A", donation_amount: 25 });
            saveDonations();
            deleteDonation(0);

            expect(JSON.parse(localStorage.getItem("donations"))).toEqual([]);
        });

        test("removes a donation from the table", () => {
            donations.push({ charity_name: "Charity A", donation_amount: 25 });
            displayDonations();
            deleteDonation(0);

            expect(document.getElementById("donation_table_body").rows.length).toBe(0);
        });
    });

<<<<<<< HEAD
    // Integration tests
    describe("Donation Table", () => {
        test("updates the table after donation data is added", () => {
            donations.push({
                charity_name: "Test Charity",
=======
    describe("Donation Data Processing", () => {

        test("returns the correct temporary donation object", () => {
            const result = processDonation();

            expect(result).toEqual({
                charity_name: "Eric Tarrant",
                email: "eric@gmail.com",
>>>>>>> 1daa1ae0cf2b00c54a76c38354ca2df2f243b87f
                donation_amount: 25,
                donation_date: "2026-12-03",
                message: "Test donation"
            });

            displayDonations();

            const tableBody =
                document.getElementById("donation_table_body");

            expect(tableBody.rows.length).toBe(1);

            expect(tableBody.rows[0].cells[0].textContent).toBe("Test Charity");

            expect(tableBody.rows[0].cells[1].textContent).toBe("$25.00");

            expect(tableBody.rows[0].cells[2].textContent).toBe("2026-12-03");

            expect(tableBody.rows[0].cells[3].textContent).toBe("Test donation");
        });

        test("loads persisted donations and displays them in the table", () => {
            const savedDonations = [
                {
                    charity_name: "Saved Charity",
                    donation_amount: 100,
                    donation_date: "2026-12-03",
                    message: "Saved donation"
                }
            ];
            localStorage.setItem("donations", JSON.stringify(savedDonations));
            loadDonations();
            displayDonations();

            const tableBody = document.getElementById("donation_table_body");

            expect(tableBody.rows.length).toBe(1);

            expect(tableBody.rows[0].cells[0].textContent).toBe("Saved Charity");

            expect(tableBody.rows[0].cells[1].textContent).toBe("$100.00");
        });
    });
});
