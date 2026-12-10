const { validateVolunteerData, processVolunteerData } = require('./volunteer.js');

const validInput = {
    charityName: 'Food Bank',
    hours: '3',
    date: '2026-12-01',
    rating: '4'
};

describe('validateVolunteerData - required fields', () => {
    test('accepts complete, valid input', () => {
        const result = validateVolunteerData(validInput);
        expect(result.isValid).toBe(true);
        expect(result.errors).toEqual({});
    });

    test('flags an empty charity name', () => {
        const result = validateVolunteerData({ ...validInput, charityName: '' });
        expect(result.isValid).toBe(false);
        expect(result.errors.charityName).toBeDefined();
    });

    test('flags a charity name with only spaces', () => {
        const result = validateVolunteerData({ ...validInput, charityName: '   ' });
        expect(result.errors.charityName).toBeDefined();
    });

    test('flags empty hours', () => {
        const result = validateVolunteerData({ ...validInput, hours: '' });
        expect(result.errors.hours).toBeDefined();
    });

    test('flags an empty date', () => {
        const result = validateVolunteerData({ ...validInput, date: '' });
        expect(result.errors.date).toBeDefined();
    });

    test('flags a missing rating', () => {
        const result = validateVolunteerData({ ...validInput, rating: '' });
        expect(result.errors.rating).toBeDefined();
    });
});

describe('validateVolunteerData - hours volunteered', () => {
    test('flags zero hours', () => {
        const result = validateVolunteerData({ ...validInput, hours: '0' });
        expect(result.errors.hours).toBeDefined();
    });

    test('accepts decimal hours', () => {
        const result = validateVolunteerData({ ...validInput, hours: '2.5' });
        expect(result.errors.hours).toBeUndefined();
    });
});

describe('validateVolunteerData - experience rating', () => {
    test('flags a non-numeric rating', () => {
        const result = validateVolunteerData({ ...validInput, rating: 'five' });
        expect(result.errors.rating).toBeDefined();
    });
});

describe('processVolunteerData', () => {
    test('returns the correct data object for valid input', () => {
        expect(processVolunteerData(validInput)).toEqual({
            charityName: 'Food Bank',
            hours: 3,
            date: '2026-12-01',
            rating: 4
        });
    });
});
