function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^\d{10,15}$/.test(phone);
}

function isDuplicateEmail(email, contacts, id = null) {
    return contacts.some(contact => contact.email === email && contact.id !== id);
}