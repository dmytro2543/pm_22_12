function showPerson(person) {
    const name = document.getElementById('personName');
    name.textContent = person.firstName + ' ' + person.lastName;
    document.getElementById('role').textContent = person.role;
    document.title = name.textContent + ' | Résumé';
}

function addText(parent, tag, value) {
    const element = document.createElement(tag);
    element.textContent = value;
    parent.append(element);
    return element;
}

function showList(id, entries, fillItem) {
    const list = document.getElementById(id);
    list.replaceChildren();
    for (const entry of entries) {
        const item = document.createElement('li');
        fillItem(item, entry);
        list.append(item);
    }
}

function educationItem(item, entry) {
    addText(item, 'h3', entry.school);
    addText(item, 'span', entry.degree);
    addText(item, 'strong', entry.years);
}

function skillItem(item, skill) {
    addText(item, 'span', skill.name);
    const stars = addText(item, 'span', '★'.repeat(skill.level));
    stars.className = 'rating';
    stars.setAttribute('aria-label', skill.level + ' of 5');
    addText(stars, 'span', '★'.repeat(5 - skill.level));
}

function contactItem(item, contact) {
    const icon = document.createElement('img');
    icon.src = 'imgs/' + contact.icon + '.svg';
    icon.alt = '';
    item.append(icon);
    const text = addText(item, 'span', contact.lines[0]);
    for (let i = 1; i < contact.lines.length; i++) {
        text.append(document.createElement('br'), contact.lines[i]);
    }
}

function jobItem(item, job) {
    const row = document.createElement('div');
    row.className = 'position';
    addText(row, 'h3', job.title);
    addText(row, 'strong', job.years);
    item.append(row);
    addText(item, 'em', job.company);
    addText(item, 'p', job.description);
}

function referenceItem(item, reference) {
    addText(item, 'h3', reference.name);
    addText(item, 'span', reference.address);
    addText(item, 'span', reference.phone);
    addText(item, 'span', reference.email);
}

function showProfile(data) {
    showPerson(data.person);
    const about = document.getElementById('aboutList');
    about.replaceChildren();
    for (const text of data.about) {
        addText(about, 'p', text);
    }
    showList('educationList', data.education, educationItem);
    showList('skillsList', data.skills, skillItem);
    showList('contactList', data.contact, contactItem);
    showList('jobsList', data.jobs, jobItem);
    showList('referencesList', data.references, referenceItem);
}

function bindButtons() {
    for (const button of document.querySelectorAll('.toggle')) {
        const list = document.getElementById(button.getAttribute('aria-controls'));
        const arrow = button.querySelector('.arrow');
        button.addEventListener('click', function () {
            const hidden = list.classList.toggle('is-hidden');
            arrow.classList.toggle('rotated', hidden);
            button.setAttribute('aria-expanded', String(!hidden));
        });
    }
}
