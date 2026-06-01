const companyInput = document.getElementById('company');
const positionInput = document.getElementById('position');
const dateInput = document.getElementById('dateApplied');
const statusInput = document.getElementById('status');
const addBtn = document.getElementById('addBtn');
const tableBody = document.getElementById('tableBody');

let applications = JSON.parse(localStorage.getItem('applications')) || [];

renderTable();

addBtn.addEventListener('click', function() {

    const company = companyInput.value.trim();
    const position = positionInput.value.trim();
    const date = dateInput.value;
    const status = statusInput.value;

    if (company === '' || position === '') {
        alert('Please enter a company name and position');
        return;
    }

    const editId = addBtn.dataset.editId;

    if (editId) {
        applications = applications.map(function(app) {
            if (app.id === parseInt(editId)) {
                return { ...app, company, position, date, status };
            }
            return app;
        });

        addBtn.textContent = 'Add Application';
        delete addBtn.dataset.editId;

    } else {
        const application = {
            id: Date.now(),
            company,
            position,
            date,
            status
        };
        applications.push(application);
    }

    localStorage.setItem('applications', JSON.stringify(applications));
    renderTable();

    companyInput.value = '';
    positionInput.value = '';
    dateInput.value = '';
    statusInput.value = 'Applied';
});

function renderTable() {
    tableBody.innerHTML = '';

    localStorage.setItem('applications', JSON.stringify(applications));

    applications.forEach(function(app) {
        const badgeClass = 'badge badge-' + app.status.toLowerCase();
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${app.company}</td>
            <td>${app.position}</td>
            <td>${app.date}</td>
            <td><span class="${badgeClass}">${app.status}</span></td>
            <td>
                <button class="edit-btn" onclick="editApplication(${app.id})">Edit</button>
                <button class="delete-btn" onclick="deleteApplication(${app.id})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    updateStats();
}

function updateStats() {
    document.getElementById('totalCount').textContent = applications.length;
    document.getElementById('appliedCount').textContent = applications.filter(a => a.status === 'Applied').length;
    document.getElementById('interviewCount').textContent = applications.filter(a => a.status === 'Interview').length;
    document.getElementById('offerCount').textContent = applications.filter(a => a.status === 'Offer').length;
    document.getElementById('rejectedCount').textContent = applications.filter(a => a.status === 'Rejected').length;
}

function editApplication(id) {
    const app = applications.find(function(a) {
        return a.id === id;
    });

    companyInput.value = app.company;
    positionInput.value = app.position;
    dateInput.value = app.date;
    statusInput.value = app.status;

    addBtn.textContent = 'Update Application';
    addBtn.dataset.editId = id;
}

function deleteApplication(id) {
    applications = applications.filter(function(app) {
        return app.id !== id;
    });

    localStorage.setItem('applications', JSON.stringify(applications));
    renderTable();
}