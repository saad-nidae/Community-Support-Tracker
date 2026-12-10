const {
    validateForm,
    processEventSignup
} = require("../event-signup.js");

test("should return errors for empty fields", () => {
    const data = {
        eventName: "",
        companyName: "",
        email: "",
        roleSelect: ""
    };

    const errors = validateForm(data);

    expect(errors).toHaveProperty("eventName");
    expect(errors).toHaveProperty("companyName");
    expect(errors).toHaveProperty("email");
    expect(errors).toHaveProperty("roleSelect");

});

test("should return error for invalid email", () => {
    const data = {
        eventName: "Food Banquet",
        companyName: "Community Support",
        email: "invalid email",
        roleSelect: "sponsor"
    };

    const errors = validateForm(data);

    expect(errors).toHaveProperty("email");
});

test("should return no errors for valid data", () => {
    const data = {
        eventName: "Food Banquet",
        companyName: "Community Support",
        email: "daniel@gmail.com",
        roleSelect: "volunteer"
    };

    const errors = validateForm(data);

    expect(errors).toEqual({});

});

test("should remove extra whitespace from submitted data", () => {
    const data = {
        eventName: "  Food Banquet  ",
        companyName: "  Community Support  ",
        email: "  daniel@gmail.com  ",
        roleSelect: "volunteer"
    };

    const results = processEventSignup(data);

    expect(results.eventName).toBe("Food Banquet");
    expect(results.companyName).toBe("Community Support");
    expect(results.email).toBe("daniel@gmail.com");
});