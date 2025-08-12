document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const successPopup = document.getElementById('success-popup');

    // Input fields
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    // Error message divs
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    // Email validation regex
    const emailRegex = /^\S+@\S+\.\S+$/;

    /**
     * Toggles the visibility of an error message.
     * @param {HTMLElement} errorElement - The error message element.
     * @param {boolean} show - Whether to show or hide the error.
     * @param {string} [message] - The error message to display.
     */
    const toggleError = (errorElement, show, message = '') => {
        if (show) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        } else {
            errorElement.classList.remove('show');
        }
    };
    
    /**
     * Validates the entire form and displays errors.
     * @returns {boolean} - True if the form is valid, false otherwise.
     */
    const validateForm = () => {
        let isValid = true;

        // Validate Name
        if (nameInput.value.trim() === '') {
            toggleError(nameError, true, 'Name is required.');
            isValid = false;
        } else {
            toggleError(nameError, false);
        }

        // Validate Email
        if (emailInput.value.trim() === '') {
            toggleError(emailError, true, 'Email is required.');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            toggleError(emailError, true, 'Please enter a valid email address.');
            isValid = false;
        } else {
            toggleError(emailError, false);
        }

        // Validate Message
        if (messageInput.value.trim() === '') {
            toggleError(messageError, true, 'Message cannot be empty.');
            isValid = false;
        } else {
            toggleError(messageError, false);
        }

        return isValid;
    };

    form.addEventListener('submit', function (event) {
        event.preventDefault(); // Prevent default form submission

        if (validateForm()) {
            // --- If you had a backend, you would send data here ---
            console.log('Form is valid. Submitting data...');
            console.log({
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                message: messageInput.value.trim()
            });

            // Show success popup
            successPopup.classList.add('show');

            // Hide popup and reset form after 3 seconds
            setTimeout(() => {
                successPopup.classList.remove('show');
                form.reset();
            }, 3000);
        } else {
            console.log('Form is invalid.');
        }
    });

    // Real-time validation feedback as user types
    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() !== '') toggleError(nameError, false);
    });
    emailInput.addEventListener('input', () => {
        if (emailRegex.test(emailInput.value.trim())) toggleError(emailError, false);
    });
    messageInput.addEventListener('input', () => {
        if (messageInput.value.trim() !== '') toggleError(messageError, false);
    });
});
