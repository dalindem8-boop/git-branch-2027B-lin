// Get modal elements
const signinModal = document.getElementById("signinModal");
const signupModal = document.getElementById("signupModal");

// Open Sign In Modal
function openSignIn() {
    signinModal.classList.add("active");
    signupModal.classList.remove("active");
}

// Close Sign In Modal
function closeSignIn() {
    signinModal.classList.remove("active");
}

// Open Sign Up Modal
function openSignUp() {
    signupModal.classList.add("active");
    signinModal.classList.remove("active");
}

// Close Sign Up Modal
function closeSignUp() {
    signupModal.classList.remove("active");
}

// Toggle between Sign In and Sign Up
function toggleAuth() {
    if (signinModal.classList.contains("active")) {
        closeSignIn();
        openSignUp();
    } else {
        closeSignUp();
        openSignIn();
    }
}

// Close modal when clicking outside the modal content
window.onclick = function(event) {
    if (event.target == signinModal) {
        closeSignIn();
    }
    if (event.target == signupModal) {
        closeSignUp();
    }
}

// Handle Sign In Form Submission
const signinForm = signinModal.querySelector(".auth-form");
signinForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.getElementById("signin-email").value;
    const password = document.getElementById("signin-password").value;
    alert(`Welcome back! Logging in with ${email}`);
    closeSignIn();
    signinForm.reset();
});

// Handle Sign Up Form Submission
const signupForm = signupModal.querySelector(".auth-form");
signupForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("signup-name").value;
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("signup-confirm").value;
    
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }
    
    alert(`Welcome to Sweet Cakes, ${name}! Your account has been created.`);
    closeSignUp();
    signupForm.reset();
});

// Prevent closing modal when clicking on modal content
document.querySelectorAll(".modal-content").forEach(content => {
    content.addEventListener("click", function(e) {
        e.stopPropagation();
    });
});

// Handle Contact Form Submission
const contactForm = document.querySelector(".contact-form form");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;
        
        alert(`Thank you for your message, ${name}! We'll get back to you soon at ${email}`);
        contactForm.reset();
    });
}

// Handle Add to Cart button clicks
const addToCartButtons = document.querySelectorAll(".add-to-cart");
addToCartButtons.forEach(button => {
    button.addEventListener("click", function(e) {
        e.preventDefault();
        const cakeName = this.previousElementSibling.previousElementSibling.previousElementSibling.textContent;
        alert(`${cakeName} has been added to your cart!`);
    });
});
