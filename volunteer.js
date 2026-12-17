const temporaryData = [];
const STORAGE_KEY = 'volunteerLogs';
const fieldNames = ['charityName', 'hours', 'date', 'rating'];

//----------------------------------------
// form Submission REFACTORING for stage 2
//----------------------------------------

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

    const entry = Object.assign({ id: generateId() }, processVolunteerData(rawData));
    temporaryData.push(entry);
    saveEntries(temporaryData);   
    refreshDisplay();                // Stage 2: update table and total
    

    document.getElementById('form-message').textContent =
        'Volunteer hours logged successfully!';
    form.reset();
}

//---------------------------------------------------------------
// ------------------- stage 1 functions: -----------------------
//---------------------------------------------------------------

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

//---------------------------------------------------------------
// ------------------- stage 2 functions: -----------------------
//---------------------------------------------------------------

//Total hours volunteered
function calculateTotalHours(entries) {
    let total = 0;
    for (const entry of entries) {
        total = total + Number(entry.hours);
    }
    return Math.round(total * 100) / 100;
}

// Gives every log a unique id
function generateId() {
    return Date.now() + '-' + Math.random().toString(16).slice(2, 7);
}

//localStorage
function saveEntries(entries) {
    try {
        // localStorage only stores strings, so the array becomes JSON text
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (error) {
        console.error('Could not save volunteer logs:', error);
    }
}

function loadEntries() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);   // null if nothing saved yet
        let parsed;
        if (saved) {
            parsed = JSON.parse(saved);
        } else {
            parsed = [];
        }
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error('Could not read volunteer logs:', error);
        return [];
    }
}

// Building the table rows
function renderTable(entries) {
    const tbody = document.getElementById('log-body');
    tbody.textContent = ''; // remove old rows

    if (entries.length === 0) {
        const row = document.createElement('tr');
        row.className = 'empty-row';
        const cell = document.createElement('td');
        cell.colSpan = 5;
        cell.textContent = 'No volunteer hours logged yet.';
        row.appendChild(cell);
        tbody.appendChild(row);
        return;
    }

    entries.forEach(function (entry) {
        const row = document.createElement('tr');
        const values = [
            entry.charityName,
            String(entry.hours),
            entry.date,
            '★'.repeat(entry.rating) + '☆'.repeat(5 - entry.rating)// calculate the number of stars given for rating
        ];
        values.forEach(function (value, index) {
            const cell = document.createElement('td');
            cell.textContent = value;
            if (index === 3) {
                cell.setAttribute('aria-label', entry.rating + ' out of 5');
            }
            row.appendChild(cell);
        });

        const actionCell = document.createElement('td');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'delete-btn';
        button.textContent = 'Delete';
        button.dataset.id = entry.id;   // remembers which log this button belongs to
        button.setAttribute('aria-label', 'Delete log for ' + entry.charityName);// for the button accecibility
        actionCell.appendChild(button);
        row.appendChild(actionCell);
        tbody.appendChild(row);
    });
}

function renderSummary(entries) {
    document.getElementById('total-hours').textContent = calculateTotalHours(entries);
}

// Redraw everything that depends on the data
function refreshDisplay() {
    renderTable(temporaryData);
    renderSummary(temporaryData);
}

// Removeing one log from memory, from localStorage and from the table      
function deleteEntry(id) {
    const index = temporaryData.findIndex(function (entry) {
        return String(entry.id) === String(id);
    });
    if (index === -1) {
        return;
    }
    temporaryData.splice(index, 1);
    saveEntries(temporaryData);
    refreshDisplay();
}
// Initialize the app when the DOM is fully loaded
function init() {
    const form = document.getElementById('volunteer-form');
    const tbody = document.getElementById('log-body');
    if (!form || !tbody) {
        return;
    }

    // Load saved logs back into the working array and the table
    temporaryData.length = 0;
    loadEntries().forEach(function (entry) {
        temporaryData.push(entry);
    });
    refreshDisplay();
    // Listners for form submission and delete buttons
    form.addEventListener('submit', handleSubmit);
    tbody.addEventListener('click', function (event) {
        const button = event.target.closest('.delete-btn');
        if (button) {
            deleteEntry(button.dataset.id);
        }
    });
}

// Wiring up the form submission handler (REFACTORING to use init function)
if (typeof document !== 'undefined') {
    init();   // loads saved data, and attaches BOTH the submit and delete listeners
}

// Jest importation of the functions; the browser ignores this block.
if (typeof module !== 'undefined') {
    module.exports = {
        validateVolunteerData,
        processVolunteerData,
        calculateTotalHours,
        saveEntries,
        loadEntries,
        deleteEntry,
        init,
        temporaryData
    };
}