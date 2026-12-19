// ==========================================
// 1. ORIGINAL STUDENT REGISTRATION SYSTEM
// ==========================================
const form = document.getElementById("studentForm");
const tableBody = document.querySelector("#studentTable tbody");
let students = JSON.parse(localStorage.getItem("students")) || [];

// Save student records to localStorage
function saveToLocalStorage() {
  localStorage.setItem("students", JSON.stringify(students));
}

// Render student data in table
function renderTable() {
  tableBody.innerHTML = "";
  students.forEach((student, index) => {
    const row = tableBody.insertRow();

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.studentId}</td>
      <td>${student.email}</td>
      <td>${student.contact}</td>
      <td>${student.state ? student.state + ' / ' + student.district : 'N/A'}</td>
      <td class="actions">
        <button onclick="editStudent(${index})">Edit</button>
        <button onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;
  });
}

// Form Validation Logic
function validateInputs(name, studentId, email, contact) {
  const nameRegex = /^[A-Za-z\s]+$/;
  const idRegex = /^\d+$/;
  const contactRegex = /^\d{10}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !studentId || !email || !contact) {
    alert("Please fill in all required fields.");
    return false;
  }

  if (!nameRegex.test(name)) {
    alert("Student name should contain only letters and spaces.");
    return false;
  }

  if (!idRegex.test(studentId)) {
    alert("Student ID should contain only numbers.");
    return false;
  }

  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (!contactRegex.test(contact)) {
    alert("Contact number should be a 10-digit number.");
    return false;
  }

  return true;
}

// Handle Form Submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const studentId = document.getElementById("studentId").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const state = document.getElementById("stateSelect") ? document.getElementById("stateSelect").value : "";
  const district = document.getElementById("districtSelect") ? document.getElementById("districtSelect").value : "";

  if (!validateInputs(name, studentId, email, contact)) {
    return;
  }

  students.push({ name, studentId, email, contact, state, district });
  saveToLocalStorage();
  renderTable();
  form.reset();

  // Reset dropdowns if present
  if (document.getElementById("districtSelect")) {
    document.getElementById("districtSelect").innerHTML = '<option value="">-- Select District --</option>';
  }
});

// Delete a Student
function deleteStudent(index) {
  students.splice(index, 1);
  saveToLocalStorage();
  renderTable();
}

// Edit a Student
function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("studentId").value = student.studentId;
  document.getElementById("email").value = student.email;
  document.getElementById("contact").value = student.contact;

  if (student.state && document.getElementById("stateSelect")) {
    document.getElementById("stateSelect").value = student.state;
    updateDistricts();
    if (student.district) {
      document.getElementById("districtSelect").value = student.district;
    }
  }

  deleteStudent(index);
}

// Initial Table Render on Page Load
renderTable();


// ==========================================
// 2. HTML-JS-EXERCISES HANDLERS
// ==========================================

// Task 1: Display Browser Cookies
function displayCookies() {
  document.cookie = "user=Anushka; path=/";
  const cookies = document.cookie;
  document.getElementById("cookieOutput").innerText = cookies ? "Cookies: " + cookies : "No cookies found.";
}

// Task 2: Change Background Color of Div Element
function changeColor(color) {
  const div = document.getElementById("targetDiv");
  if (div) {
    div.style.backgroundColor = color;
    div.innerText = "Current Color: " + color.toUpperCase();
  }
}

// Tasks 3 & 4: Dynamic State and District Dropdowns
const districtsByState = {
  Kerala: ["Thiruvananthapuram", "Kochi", "Kozhikode"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur"]
};

function updateDistricts() {
  const stateSelect = document.getElementById("stateSelect");
  const districtSelect = document.getElementById("districtSelect");
  
  if (!stateSelect || !districtSelect) return;
  const selectedState = stateSelect.value;

  districtSelect.innerHTML = '<option value="">-- Select District --</option>';

  if (selectedState && districtsByState[selectedState]) {
    districtsByState[selectedState].forEach(function(district) {
      const opt = document.createElement("option");
      opt.value = district;
      opt.innerText = district;
      districtSelect.appendChild(opt);
    });
  }
}

// Task 5: Restrict Entering Special Characters in Name Textbox (onkeyup)
function restrictSpecialChars() {
  const inputField = document.getElementById("name");
  const msg = document.getElementById("alphaMsg");
  const regex = /^[a-zA-Z\s]*$/; // Whitelisting pattern: letters and spaces only

  if (!inputField) return;

  if (!regex.test(inputField.value)) {
    if (msg) msg.innerText = " Special characters and numbers are restricted!";
    inputField.value = inputField.value.replace(/[^a-zA-Z\s]/g, ''); // Strip non-alphabet characters
  } else {
    if (msg) msg.innerText = "";
  }
}

// Task 6: Validate Email Address Format
function validateEmail() {
  const emailInput = document.getElementById("email");
  const msg = document.getElementById("emailMsg");
  if (!emailInput) return;

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (emailRegex.test(emailInput.value.trim())) {
    if (msg) {
      msg.style.color = "green";
      msg.innerText = " Valid Email Syntax!";
    }
  } else if (emailInput.value.trim().length > 0) {
    if (msg) {
      msg.style.color = "red";
      msg.innerText = " Invalid Email Syntax!";
    }
  } else {
    if (msg) msg.innerText = "";
  }
}
