const API_URL = 'http://localhost:3000/api/students';

// DOM Elements
const studentsBody = document.getElementById('students-body');
const studentForm = document.getElementById('student-form');
const loading = document.getElementById('loading');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const searchInput = document.getElementById('search');
const formMessage = document.getElementById('form-message');

let allStudents = [];

// Fetch students
async function fetchStudents() {
    loading.style.display = 'block';
    studentsBody.innerHTML = '';
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        allStudents = data.students;
        renderTable(allStudents);
    } catch (error) {
        console.error('Error fetching students:', error);
        formMessage.innerHTML = `<span style="color: var(--danger)">Error connecting to API. Is the server running?</span>`;
    } finally {
        loading.style.display = 'none';
    }
}

// Render Table
function renderTable(students) {
    studentsBody.innerHTML = '';
    if (!students || students.length === 0) {
        studentsBody.innerHTML = `<tr><td colspan="5" style="text-align: center">No students found.</td></tr>`;
        return;
    }

    students.forEach(student => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${student.name}</strong></td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td><span class="status-badge status-${student.status}">${student.status}</span></td>
            <td>
                <button class="btn btn-edit" onclick="editStudent(${student.id})">Edit</button>
                <button class="btn btn-danger" onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        `;
        studentsBody.appendChild(tr);
    });
}

// Search Functionality
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allStudents.filter(s => 
        s.name.toLowerCase().includes(term) || 
        s.email.toLowerCase().includes(term) ||
        s.course.toLowerCase().includes(term)
    );
    renderTable(filtered);
});

// Handle Form Submission
studentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = document.getElementById('student-id').value;
    const student = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        course: document.getElementById('course').value,
        status: document.getElementById('status').value
    };

    try {
        let response;
        if (id) {
            // Update
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(student)
            });
        } else {
            // Create
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(student)
            });
        }

        if (response.ok) {
            showMessage(id ? 'Student updated successfully!' : 'Student added successfully!', 'success');
            resetForm();
            fetchStudents();
        } else {
            const data = await response.json();
            showMessage(`Error: ${data.error || 'Operation failed'}`, 'danger');
        }
    } catch (error) {
        showMessage('Network error. Please try again.', 'danger');
    }
});

// Edit Student
function editStudent(id) {
    const student = allStudents.find(s => s.id === id);
    if (!student) return;

    document.getElementById('student-id').value = student.id;
    document.getElementById('name').value = student.name;
    document.getElementById('email').value = student.email;
    document.getElementById('course').value = student.course;
    document.getElementById('status').value = student.status;

    formTitle.textContent = 'Edit Student';
    submitBtn.textContent = 'Update Student';
    cancelBtn.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Delete Student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            showMessage('Student deleted successfully!', 'success');
            fetchStudents();
        } else {
            showMessage('Failed to delete student.', 'danger');
        }
    } catch (error) {
        showMessage('Network error. Please try again.', 'danger');
    }
}

// Reset Form
cancelBtn.addEventListener('click', resetForm);

function resetForm() {
    studentForm.reset();
    document.getElementById('student-id').value = '';
    formTitle.textContent = 'Add New Student';
    submitBtn.textContent = 'Enroll Student';
    cancelBtn.classList.add('hidden');
}

// Show Message Helpers
function showMessage(msg, type) {
    formMessage.innerHTML = `<span style="color: var(--${type})">${msg}</span>`;
    setTimeout(() => { formMessage.innerHTML = ''; }, 3000);
}

// Initial Load
fetchStudents();
