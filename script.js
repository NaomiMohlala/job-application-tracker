const companyInput = document.getElementById('company');
const positionInput = document.getElementById('position');
const dateInput = document.getElementById('dateApplied');
const statusInput = document.getElementById('status');
const addBtn = document.getElementById('addBtn');
const tableBody = document.getElementById('tableBody');

const API = 'http://localhost:3000';

// Load applications on page load
loadApplications();

async function loadApplications() {
    const response = await fetch(`${API}/applications`);
    const applications = await response.json();
    renderTable(applications);
}

// Listen for button click
addBtn.addEventListener('click', async function() {

    const company = companyInput.value.trim();
    const position = positionInput.value.trim();
    const date_applied = dateInput.value;
    const status = statusInput.value;

    if (company === '' || position === '') {
        alert('Please enter a company name and position');
        return;
    }

    const editId = addBtn.dataset.editId;

    if (editId) {
        // Update existing
        await fetch(`${API}/applications/${editId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ company, position, date_applied, status })
        });
        addBtn.textContent = 'Add Application';
        delete addBtn.dataset.editId;
    } else {
        // Add new
        await fetch(`${API}/applications`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ company, position, date_applied, status })
        });
    }

    companyInput.value = '';
    positionInput.value = '';
    dateInput.value = '';
    statusInput.value = 'Applied';

    loadApplications();
});

function renderTable(applications) {
    tableBody.innerHTML = '';

    applications.forEach(function(app) {
        const badgeClass = 'badge badge-' + app.status.toLowerCase();
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${app.company}</td>
            <td>${app.position}</td>
            <td>${app.date_applied ? app.date_applied.split('T')[0] : ''}</td>
            <td><span class="${badgeClass}">${app.status}</span></td>
            <td>
                <button class="edit-btn" onclick="editApplication(${app.id}, '${app.company}', '${app.position}', '${app.date_applied ? app.date_applied.split('T')[0] : ''}', '${app.status}')">Edit</button>
                <button class="delete-btn" onclick="deleteApplication(${app.id})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    updateStats(applications);
}

function updateStats(applications) {
    document.getElementById('totalCount').textContent = applications.length;
    document.getElementById('appliedCount').textContent = applications.filter(a => a.status === 'Applied').length;
    document.getElementById('interviewCount').textContent = applications.filter(a => a.status === 'Interview').length;
    document.getElementById('offerCount').textContent = applications.filter(a => a.status === 'Offer').length;
    document.getElementById('rejectedCount').textContent = applications.filter(a => a.status === 'Rejected').length;
}

function editApplication(id, company, position, date, status) {
    companyInput.value = company;
    positionInput.value = position;
    dateInput.value = date;
    statusInput.value = status;

    addBtn.textContent = 'Update Application';
    addBtn.dataset.editId = id;
}

async function deleteApplication(id) {
    await fetch(`${API}/applications/${id}`, {
        method: 'DELETE'
    });
    loadApplications();
}