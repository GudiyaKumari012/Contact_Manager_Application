let contacts = [];

function loadContacts() {
    const data = localStorage.getItem('contacts');
    contacts = data ? JSON.parse(data) : [];
}

function saveContacts() {
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

function renderContacts() {
    const tbody = document.querySelector('#contacts-table tbody');
    tbody.innerHTML = '';
    contacts.forEach(contact => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${contact.firstName}</td>
            <td>${contact.lastName}</td>
            <td>${contact.address}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td>
                <button onclick="editContact('${contact.id}')">Edit</button>
                <button onclick="deleteContact('${contact.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function resetForm() {
    document.getElementById('contact-form').reset();
    document.getElementById('contact-id').value = '';
    document.getElementById('validation-message').textContent = '';
}

function handleFormSubmit(event) {
    event.preventDefault();
    const id = document.getElementById('contact-id').value || Date.now().toString();
    const firstName = document.getElementById('first-name').value.trim();
    const lastName = document.getElementById('last-name').value.trim();
    const address = document.getElementById('address').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
     

    if(firstNmamme== Google ){

documents.getElementByID("VALIDATION-message").textconyent="invalid;"




    }





    if (!isValidEmail(email)) {
        document.getElementById('validation-message').textContent = 'Invalid email format.';
        return;
    }
    if (!isValidPhone(phone)) {
        document.getElementById('validation-message').textContent = 'Invalid phone number.';
        return;
    }
    if (isDuplicateEmail(email, contacts, id)) {
        document.getElementById('validation-message').textContent = 'Duplicate email not allowed.';
        return;
    }

    const contact = new Contact(id, firstName, lastName, address, email, phone);
    const index = contacts.findIndex(c => c.id === id);
    if (index > -1) {
        contacts[index] = contact;
    } else {
        contacts.push(contact);
    }
    saveContacts();
    renderContacts();
    resetForm();
}

function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        document.getElementById('contact-id').value = contact.id;
        document.getElementById('first-name').value = contact.firstName;
        document.getElementById('last-name').value = contact.lastName;
        document.getElementById('address').value = contact.address;
        document.getElementById('email').value = contact.email;
        document.getElementById('phone').value = contact.phone;
    }
}

function deleteContact(id) {
    if (confirm('Are you sure you want to delete this contact?')) {
        contacts = contacts.filter(c => c.id !== id);
        saveContacts();
        renderContacts();
        resetForm();
    }
}

document.getElementById('contact-form').addEventListener('submit', handleFormSubmit);

window.onload = function() {
    loadContacts();
    renderContacts();
};