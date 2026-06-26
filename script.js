
// ===========================
// ZAG Digital - script.js
// ===========================

const API = "https://zag-api-production.up.railway.app/api/students";

const students = document.getElementById("students");
const toast = document.getElementById("toast");

let editId = null;
let deleteId = null;

// ===========================
// Load Students
// ===========================

async function loadStudents() {

    try {

        const response = await fetch(API);
        const data = await response.json();

        students.innerHTML = "";

        data.forEach(student => {

            students.innerHTML += `
                <li>

                    <div class="student-name">
                        ${student.name}
                    </div>

                    <div class="student-course">
                        ${student.course}
                    </div>

                    <div class="actions">


                        <button
                            class="delete-btn"
                            onclick="openDeleteModal(${student.id})">

                            Delete

                        </button>

                    </div>

                </li>
            `;

        });

    } catch (error) {

        console.log(error);

        showToast("Unable to load students", "red");

    }

}

// ===========================
// Save Student
// ===========================

async function saveStudent() {

    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();

    if (!name || !course) {

        showToast("Please fill all fields", "red");

        return;
    }

    try {

        await fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                course
            })

        });

        document.getElementById("name").value = "";
        document.getElementById("course").value = "";

        loadStudents();

        showToast("Student Added Successfully");

    } catch (error) {

        console.log(error);

        showToast("Something went wrong", "red");

    }

}

// ===========================
// Open Edit Modal
// ===========================

function openEditModal(id, name, course) {

    editId = id;

    document.getElementById("editName").value = name;
    document.getElementById("editCourse").value = course;

    document
        .getElementById("editModal")
        .classList.add("show");

}

// ===========================
// Close Edit Modal
// ===========================

function closeModal() {

    document
        .getElementById("editModal")
        .classList.remove("show");

}

// ===========================
// Update Student
// ===========================

async function updateStudent() {

    const name = document.getElementById("editName").value.trim();
    const course = document.getElementById("editCourse").value.trim();

    if (!name || !course) {

        showToast("Please fill all fields", "red");

        return;

    }

    try {

        await fetch(`${API}/${editId}`, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                name,
                course

            })

        });

        closeModal();

        loadStudents();

        showToast("Student Updated");

    } catch (error) {

        console.log(error);

        showToast("Update Failed", "red");

    }

}

// ===========================
// Delete Modal
// ===========================

function openDeleteModal(id) {

    deleteId = id;

    document
        .getElementById("deleteModal")
        .classList.add("show");

}

function closeDeleteModal() {

    document
        .getElementById("deleteModal")
        .classList.remove("show");

}

// ===========================
// Delete Student
// ===========================

async function confirmDelete() {

    try {

        await fetch(`${API}/${deleteId}`, {

            method: "DELETE"

        });

        closeDeleteModal();

        loadStudents();

        showToast("Student Deleted");

    } catch (error) {

        console.log(error);

        showToast("Delete Failed", "red");

    }

}

// ===========================
// Toast
// ===========================

function showToast(message, color = "#22c55e") {

    toast.innerHTML = message;

    toast.style.background = color;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}

// ===========================
// Close Modal On Background Click
// ===========================

window.onclick = function (e) {

    const editModal = document.getElementById("editModal");
    const deleteModal = document.getElementById("deleteModal");

    if (e.target === editModal) {

        closeModal();

    }

    if (e.target === deleteModal) {

        closeDeleteModal();

    }

};

// ===========================
// ESC Key
// ===========================

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        closeModal();
        closeDeleteModal();

    }

});

// ===========================
// Initial Load
// ===========================

loadStudents();

setInterval(loadStudents, 5000);
