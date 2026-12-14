function isText(value) {
    return typeof value === 'string' && value.trim() !== '';
}

function checkRows(rows, fields) {
    if (!Array.isArray(rows)) return false;
    for (const row of rows) {
        for (const field of fields) {
            if (!row || !isText(row[field])) return false;
        }
    }
    return true;
}

function validProfile(data) {
    if (!data || !checkRows([data.person], ['firstName', 'lastName', 'role'])) return false;
    if (!Array.isArray(data.about) || !data.about.every(isText)) return false;
    if (!checkRows(data.education, ['school', 'degree', 'years'])) return false;
    if (!checkRows(data.jobs, ['title', 'years', 'company', 'description'])) return false;
    if (!checkRows(data.references, ['name', 'address', 'email', 'phone'])) return false;
    if (!checkRows(data.skills, ['name']) || !checkRows(data.contact, ['icon'])) return false;
    for (const skill of data.skills) {
        if (!Number.isInteger(skill.level) || skill.level < 0 || skill.level > 5) return false;
    }
    for (const contact of data.contact) {
        if (!/^[a-z-]+$/.test(contact.icon)) return false;
        if (!Array.isArray(contact.lines) || !contact.lines.length
            || !contact.lines.every(isText)) return false;
    }
    return true;
}

async function loadProfile() {
    const status = document.getElementById('status');
    try {
        const response = await fetch('data.json');
        // Fetch не перетворює статус 404 на виняток автоматично.
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const data = await response.json();
        if (!validProfile(data)) throw new Error('Неправильний формат даних');
        showProfile(data);
        document.querySelector('main').hidden = false;
        status.hidden = true;
    } catch (error) {
        status.textContent = 'Не вдалося завантажити резюме. Оновіть сторінку.';
        status.className = 'alert alert-danger';
    }
}

document.addEventListener('DOMContentLoaded', function () {
    bindButtons();
    loadProfile();
});
