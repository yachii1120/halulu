const form = document.getElementById("registrationForm");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const strengthHint = document.getElementById("strengthHint");

// ==============================
// AUTO CAPITALIZE WHILE TYPING
// ==============================
document.querySelectorAll('input[type="text"]').forEach(input => {
    input.addEventListener("input", function () {
        this.value = this.value
            .toLowerCase()
            .replace(/\b\w/g, s => s.toUpperCase());
    });
});

// ==============================
// PASSWORD STRENGTH
// ==============================
passwordInput.addEventListener("input", function () {
    const val = passwordInput.value;
    let strength = 0;
    let feedback = [];

    if (val.length >= 8) strength++; else feedback.push("8+ chars");
    if (/[A-Z]/.test(val)) strength++; else feedback.push("Uppercase");
    if (/[0-9]/.test(val)) strength++; else feedback.push("Number");
    if (/[@$!%*?&]/.test(val)) strength++; else feedback.push("Symbol");

    const colors = ["red", "orange", "gold", "green"];
    const labels = ["Weak", "Fair", "Good", "Strong"];

    strengthBar.style.width = (strength / 4) * 100 + "%";
    strengthBar.style.background = colors[strength - 1] || "red";
    strengthText.textContent = labels[strength - 1] || "Weak";
    strengthText.style.color = colors[strength - 1] || "red";
    strengthHint.textContent = feedback.join(", ");
});

// ==============================
// SHOW / HIDE PASSWORD
// ==============================
document.querySelectorAll(".toggle-password").forEach(icon => {
    icon.addEventListener("click", function () {
        const input = document.getElementById(this.dataset.target);

        if (input.type === "password") {
            input.type = "text";
            this.textContent = "🙈";
        } else {
            input.type = "password";
            this.textContent = "👁️";
        }
    });
});

// ==============================
// VALIDATION
// ==============================
form.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;

    document.querySelectorAll(".error").forEach(e => e.textContent = "");

    const nameRegex = /^[A-Za-z\s]+$/;

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const course = document.getElementById("course");
    const gender = document.getElementsByName("gender");
    const terms = document.getElementById("terms");

    if (!nameRegex.test(firstName.value)) {
        showError(firstName, "Letters only");
        isValid = false;
    }

    if (!nameRegex.test(lastName.value)) {
        showError(lastName, "Letters only");
        isValid = false;
    }

    if (course.value === "") {
        showError(course, "Select course");
        isValid = false;
    }

    if (confirmPasswordInput.value !== passwordInput.value) {
        showError(confirmPasswordInput, "Passwords do not match");
        isValid = false;
    }

    let selected = false;
    gender.forEach(g => { if (g.checked) selected = true; });

    if (!selected) {
        gender[0].closest(".form-group").querySelector(".error").textContent = "Select gender";
        isValid = false;
    }

    if (!terms.checked) {
        showError(terms, "Accept terms");
        isValid = false;
    }

    if (isValid) {
        alert("Registration Successful!");
        form.reset();
        strengthBar.style.width = "0%";
        strengthText.textContent = "";
        strengthHint.textContent = "";
    }
});

// ==============================
// ERROR FUNCTION
// ==============================
function showError(input, message) {
    const group = input.closest(".form-group");
    group.querySelector(".error").textContent = message;
}