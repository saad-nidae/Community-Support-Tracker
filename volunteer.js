//I keep data in memory only for processing. It disappears on page refresh.

const temporaryData = [];

// DOM functions

const fieldNames = ['charityName', 'hours', 'date', 'rating'];

function showErrors(errors) {
    Object.keys(errors).forEach(function (name) {
        document.getElementById(name + '-error').textContent = errors[name];
    });
}

function clearErrors() {
    fieldNames.forEach(function (name) {
        document.getElementById(name + '-error').textContent = '';
    });
    document.getElementById('form-message').textContent = '';
}

// form Submission handler
function handleSubmit(event) {
    event.preventDefault();          // stop the page from reloading
    clearErrors();

    const form = event.target;
    const rawData = {
        charityName: form.elements.charityName.value,
        hours: form.elements.hours.value,
        date: form.elements.date.value,
        rating: form.elements.rating.value   // '' if nothing is selected
    };

    const result = validateVolunteerData(rawData);

    if (!result.isValid) {
        showErrors(result.errors);
        return;
    }

    temporaryData.push(processVolunteerData(rawData));
    document.getElementById('form-message').textContent =
        'Volunteer hours logged successfully!';
    timeOut = setTimeout(() => {
        document.getElementById('form-message').textContent = '';
    }, 3000);
    form.reset();
}

// Checks the RAW values from the form
// Returns { isValid: boolean, errors}
function validateVolunteerData(data) {
    const errors = {};

    // Charity name: required
    if (!data.charityName || data.charityName.trim() === '') {
        errors.charityName = 'Charity name is required.';
    }

    // Hours: required, must be a number, must be greater than 0
    const hoursText = String(data.hours ?? '').trim();
    if (hoursText === '') {
        errors.hours = 'Hours volunteered is required.';
    } else if (Number.isNaN(Number(hoursText))) {
        errors.hours = 'Hours must be a number.';
    } else if (Number(hoursText) <= 0) {
        errors.hours = 'Hours must be greater than 0.';
    }

    // Date: required
    if (!data.date || String(data.date).trim() === '') {
        errors.date = 'Date is required.';
    }

    // Rating: required, whole number from 1 to 5
    const ratingText = String(data.rating ?? '').trim();
    if (ratingText === '') {
        errors.rating = 'Please choose a rating from 1 to 5.';
    } else if (Number.isNaN(Number(ratingText))) {
        errors.rating = 'Rating must be a number.';
    } else if (!Number.isInteger(Number(ratingText)) ||
               Number(ratingText) < 1 || Number(ratingText) > 5) {
        errors.rating = 'Rating must be between 1 and 5.';
    }

    return { isValid: Object.keys(errors).length === 0, errors };
}

// Takes valid RAW values and returns a clean data object
// (trimmed text, real numbers instead of strings).
function processVolunteerData(data) {
    return {
        charityName: data.charityName.trim(),
        hours: Number(data.hours),
        date: data.date,
        rating: Number(data.rating)
    };
}



// Wiring up the form submission handler

if (typeof document !== 'undefined') {
    const form = document.getElementById('volunteer-form');
    if (form) {
        form.addEventListener('submit', handleSubmit);
    }
}

// Jest importation of the functions; the browser ignores this block.
if (typeof module !== 'undefined') {
    module.exports = { validateVolunteerData, processVolunteerData, temporaryData };
}