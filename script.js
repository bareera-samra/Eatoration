// 1. Interactive DOM Manipulation: Theme Switcher
const themeBtn = document.getElementById("themeToggleBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "Switch to Dark Bistro Theme";
    } else {
        themeBtn.textContent = "Switch to Warm Parchment Theme";
    }
});

// 2. Event Handling & Form Validation
const contactForm = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name.length < 3) {
        feedback.style.color = "#ef4444";
        feedback.textContent = "Error: Please enter your full name (at least 3 characters).";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        feedback.style.color = "#ef4444";
        feedback.textContent = "Error: Please enter a valid email address.";
        return;
    }

    if (message.length < 10) {
        feedback.style.color = "#ef4444";
        feedback.textContent = "Error: Please include at least 10 characters in your message.";
        return;
    }

    feedback.style.color = "#22c55e";
    feedback.textContent = `Thank you, ${name}! Your inquiry for Eatoration has been received.`;
    contactForm.reset();
});
