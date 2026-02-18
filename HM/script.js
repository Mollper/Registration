const form = document.getElementById("registrationForm");
const successMessage = document.querySelector(".success-message");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const school = document.getElementById("school");
    const grade = document.getElementById("grade");
    const teamName = document.getElementById("teamName");
    const role = document.getElementById("role");
    const motivation = document.getElementById("motivation");
    const terms = document.getElementById("terms");
    const experience = document.querySelector('input[name="experience"]:checked');

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    const phonePattern = /^[0-9]{10,15}$/;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    successMessage.textContent = "";

    function setError(element, message) {
        element.parentElement.querySelector(".error").textContent = message;
        isValid = false;
    }

    if (fullName.value.trim() === "") setError(fullName, "Full name is required");
    if (!emailPattern.test(email.value)) setError(email, "Enter valid email");
    if (!phonePattern.test(phone.value)) setError(phone, "Enter valid phone number (10-15 digits)");
    if (school.value.trim() === "") setError(school, "School name is required");
    if (grade.value === "") setError(grade, "Select grade");
    if (teamName.value.trim() === "") setError(teamName, "Team name is required");
    if (role.value === "") setError(role, "Select role");
    if (!experience) setError(document.querySelector(".radio-group"), "Select experience level");
    if (motivation.value.trim().length < 20) setError(motivation, "Minimum 20 characters required");
    if (!terms.checked) setError(terms, "You must agree to terms");

    if (isValid) {
        successMessage.textContent = "Registration successful!";
        form.reset();
    }
});
