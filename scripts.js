// Use strict globally ---
"use strict";
document.addEventListener('DOMContentLoaded', function () {

    // Light and dark mode theme toggle ---
    document.getElementById("mode-toggle").addEventListener("click", toggleTheme);

    function toggleTheme () {
        const body = document.getElementById("top");
        const modeToggleBtn = document.getElementById("mode-toggle");
        const lightIcon = document.getElementById("light");
        const darkIcon = document.getElementById("dark");

        body.classList.toggle("dark-theme");

        if (body.classList.contains("dark-theme")) {
            // Dark mode ON -> show light icon
            darkIcon.classList.add("currentMode");
            lightIcon.classList.remove("currentMode");
            modeToggleBtn.ariaLabel = "Toggle site to light mode";
        } else {
            // Light mode ON -> show dark icon
            darkIcon.classList.remove("currentMode");
            lightIcon.classList.add("currentMode");
            modeToggleBtn.ariaLabel = "Toggle site to dark mode";
        }
    }

    // Cats display toggle ---
    const catButtons = document.querySelectorAll("#cat-control button");
    catButtons.forEach(btn =>
        btn.addEventListener("click", switchProfile));

    function switchProfile() {
        const clickedId = this.id;
        const index = parseInt(clickedId.substring(1));
        const catButtons = document.querySelectorAll("#cat-control button");
        const catProfiles = document.querySelectorAll("#cats section");

        // Reset all buttons
        for (let btn of catButtons) {
            btn.classList.remove("currentCatBtn");
        }

        // Hide all profiles
        for (let profile of catProfiles) {
            profile.classList.add("hiddenProfile");
            profile.classList.remove("currentProfile");
        }

        // Activate selected button
        catButtons[index].classList.add("currentCatBtn");

        // Show selected profile
        catProfiles[index].classList.remove("hiddenProfile");
        catProfiles[index].classList.add("currentProfile");
    }

    // Guessing game ---
    function getRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    document.getElementById("submitGuess").addEventListener("click", playGame);

    const gameMsg = document.getElementById("game-message");
    const winOrLose = document.getElementById("gameMsg");
    const gameGuess = document.getElementById("userNum").querySelector("span");
    const randomNum = document.getElementById("randomNum").querySelector("span");
    const guessInput = document.getElementById("numGuess");

    // Clear message once a number has been entered
    guessInput.addEventListener("input", () => {
        if (guessInput.value !== "") {
            gameMsg.textContent = "";
        }
    });

    function playGame(event) {
        event.preventDefault();

        const winningNumber = getRandomNumber(1, 10);
        const guessNum = parseInt(guessInput.value, 10);

        // Validate
        if (!guessNum || guessNum > 10 || guessNum < 1) {
            gameMsg.innerHTML = "Please enter a number from 1 to 10";
            return;
        }

        // Compare
        if (guessNum === winningNumber) {
            winOrLose.innerHTML = "You've won a $25 gift card!";
        } else {
            winOrLose.innerHTML = "You lost. Try again.";
        }

        gameGuess.innerHTML = guessNum;
        randomNum.innerHTML = winningNumber;
    }

    // Contact form validation ---
    document.getElementById("submit-form").addEventListener("click", function(event) {
        event.preventDefault();
        validateContactForm();
    });

    // Cache inputs, radios, error spans, and required indicator
    const nameInput = document.getElementById("fName");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const contactMethodEmail = document.getElementById("pref-email");
    const contactMethodPhone = document.getElementById("pref-phone");
    const commentInput = document.getElementById("comments");

    const nameError = document.getElementById("fNameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("telError");
    const commentError = document.getElementById("commentError");

    const emailRequiredSpan = document.querySelector('label[for="email"] .required');
    const phoneRequiredSpan = document.querySelector('label[for="phone"] .required');

    // Turn indicator on/off based on selected radio
    function updateRequiredIndicator() {
        if (contactMethodEmail.checked) {
            emailInput.required = true;
            phoneInput.required = false;

            emailRequiredSpan.textContent = "*";
            phoneRequiredSpan.textContent = "";
        } else {
            emailInput.required = false;
            phoneInput.required = true;

            emailRequiredSpan.textContent = "";
            phoneRequiredSpan.textContent = "*";
        }
    }

    // Set initial state of required span
    updateRequiredIndicator();

    // Run when radios change
    contactMethodEmail.addEventListener("change", updateRequiredIndicator);
    contactMethodPhone.addEventListener("change", updateRequiredIndicator);

    function validateContactForm() {
        let valid = true;

        // Reset and hide errors
        nameError.classList.add("hide");
        emailError.classList.add("hide");
        phoneError.classList.add("hide");
        commentError.classList.add("hide");

        nameInput.classList.remove("error");
        emailInput.classList.remove("error");
        phoneInput.classList.remove("error");
        commentInput.classList.remove("error");

        // Name validation
        if (nameInput.value.trim().length < 1) {
            nameInput.classList.add("error");
            nameError.classList.remove("hide");
            valid = false;
        }

        // Check contact preference
        let contactMethod = contactMethodEmail.checked ? "Email" : "Phone";

        // Regex to validate email or phone depending on choice
        const emailRegex = /^[\w.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+\.[A-Za-z0-9]{2,3}$/;
        const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;

        if (contactMethod === "Email") {
            if (!emailRegex.test(emailInput.value)) {
                emailInput.classList.add("error");
                emailError.classList.remove("hide");
                valid = false;
            }
        } else {
            if (!phoneRegex.test(phoneInput.value)) {
                phoneInput.classList.add("error");
                phoneError.classList.remove("hide");
                valid = false;
            }
        }

        // Comments validation
        if (commentInput.value.trim().length < 1) {
            commentInput.classList.add("error");
            commentError.classList.remove("hide");
            valid = false;
        }

        if (!valid) return;

        // Submission window output
        const output = `
            <li>Full Name: ${nameInput.value}</li>
            <li>Preferred Contact: ${contactMethod}</li>
            <li>Email: ${emailInput.value}</li>
            <li>Phone: ${phoneInput.value}</li>
            <li>Comments: ${commentInput.value}</li>
        `;

        const popupWindow = document.getElementById("popup-background");
        popupWindow.classList.remove("hide");
        document.getElementById("formSubmit").classList.remove("hide");
        document.getElementById("form-output").innerHTML = output;
    }

    // Close popup window ---
    const popupWindow = document.getElementById("popup-background");
    const formSubmitSection = document.getElementById("formSubmit");
    const closeButton = document.getElementById("close-window");

    closeButton.addEventListener("click", () => {
        // Hide popup
        popupWindow.classList.add("hide");
        formSubmitSection.classList.add("hide");

        // Reset form
        const form = document.getElementById("contactForm");
        if (form) {
            form.reset();
        }
    });
});