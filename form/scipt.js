// Show error message
function showError(inputId, message) {
    document.getElementById(inputId + "Error").innerText = message;
}

// Clear error message
function clearError(inputId) {
    document.getElementById(inputId + "Error").innerText = "";
}

// Live field validation
function liveValidate(input) {
    let id = input.id;
    let value = input.value.trim();

    // Check empty field first
    if (value === "") {
        showError(id, "This field is required");
        return;
    } else {
        clearError(id);
    }

    // Email validation
    if (id === "email") {
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
            showError(id, "Enter a valid email address");
        } else {
            clearError(id);
        }
    }

    // Phone number validation (10 digits)
    if (id === "phone") {
        let phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(value)) {
            showError(id, "Enter a valid 10-digit phone number");
        } else {
            clearError(id);
        }
    }

    // Password validation
    if (id === "password" && value.length < 6) {
        showError(id, "Password must be at least 6 characters");
    } else if (id === "password") {
        clearError(id);
    }

    // Confirm password validation
    if (id === "confirmpassword") {
        let pass = document.getElementById("password").value.trim();
        if (pass !== "" && value !== pass) {
            showError(id, "Passwords do not match");
        } else {
            clearError(id);
        }
    }
}

// Final form validation before submission
function validateForm() {
    let isValid = true;

    // All required fields
    let fields = ["fullname", "email", "password", "confirmpassword", "dob", "phone", "address", "course"];

    fields.forEach(function(field) {
        let value = document.getElementById(field).value.trim();
        if (value === "") {
            showError(field, "This field is required");
            isValid = false;
        } else {
            clearError(field);
        }
    });

    // Password validation
    let pass = document.getElementById("password").value.trim();
    if (pass.length < 6) {
        showError("password", "Password must be at least 6 characters");
        isValid = false;
    }

    // Confirm password validation
    let cpass = document.getElementById("confirmpassword").value.trim();
    if (pass !== "" && cpass !== pass) {
        showError("confirmpassword", "Passwords do not match");
        isValid = false;
    }

    // Phone number validation
    let phone = document.getElementById("phone").value.trim();
    let phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        showError("phone", "Enter a valid 10-digit phone number");
        isValid = false;
    }

    // If form is valid, show success message
    if (isValid) {
        document.getElementById("successMsg").innerText = "Registration Successful!";
    } else {
        document.getElementById("successMsg").innerText = "";
    }

    return isValid;
}
