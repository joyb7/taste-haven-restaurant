// Navbar toggle for mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Dropdown menu functionality
const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
        // Only prevent default on mobile to allow click to toggle
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const dropdownMenu = this.nextElementSibling;
            dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
        }
    });
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    
    // Close any open dropdown menus
    document.querySelectorAll('.dropdown-menu').forEach(menu => {
        menu.style.display = 'none';
    });
}));

// Handle dropdown links for menu tabs
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.dropdown-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tabId = this.getAttribute('data-tab');
            if (tabId) {
                // Find the corresponding tab button and click it to trigger the existing tab switching logic
                const tabButton = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
                if (tabButton) {
                    tabButton.click();
                }
                
                // Close mobile menu if open
                if (hamburger && hamburger.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
                
                // Close dropdown menu
                const dropdownMenu = this.closest('.dropdown').querySelector('.dropdown-menu');
                if (dropdownMenu) {
                    dropdownMenu.style.display = 'none';
                }
            }
        });
    });
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.style.display = 'none';
        });
    }
});

// Sticky navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('sticky', window.scrollY > 0);
});

// Active section highlighting in navbar
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Back to top button
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Menu tab switching
const tabBtns = document.querySelectorAll('.tab-btn');
const menuTabs = document.querySelectorAll('.menu-tab');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and tabs
        tabBtns.forEach(b => b.classList.remove('active'));
        menuTabs.forEach(tab => tab.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Show corresponding tab
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Form validation with real-time feedback
const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
    // Add real-time validation for each field
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const date = document.getElementById('date');
    const time = document.getElementById('time');
    const guests = document.getElementById('guests');
    
    // Create error message elements if they don't exist
    function createErrorElement(field, id) {
        let errorElement = document.getElementById(id);
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.id = id;
            errorElement.className = 'error-message';
            errorElement.setAttribute('role', 'alert');
            errorElement.setAttribute('aria-live', 'polite');
            field.parentNode.appendChild(errorElement);
        }
        return errorElement;
    }
    
    const nameError = createErrorElement(name, 'name-error');
    const emailError = createErrorElement(email, 'email-error');
    const phoneError = createErrorElement(phone, 'phone-error');
    const dateError = createErrorElement(date, 'date-error');
    const timeError = createErrorElement(time, 'time-error');
    const guestsError = createErrorElement(guests, 'guests-error');
    
    // Real-time validation functions
    function validateName() {
        if (name.value.trim() === '') {
            nameError.textContent = 'Please enter your name';
            name.classList.add('error');
            return false;
        } else {
            nameError.textContent = '';
            name.classList.remove('error');
            name.classList.add('success');
            return true;
        }
    }
    
    function validateEmail() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            emailError.textContent = 'Please enter your email';
            email.classList.add('error');
            return false;
        } else if (!emailRegex.test(email.value)) {
            emailError.textContent = 'Please enter a valid email address';
            email.classList.add('error');
            return false;
        } else {
            emailError.textContent = '';
            email.classList.remove('error');
            email.classList.add('success');
            return true;
        }
    }
    
    function validatePhone() {
        if (phone.value.trim() === '') {
            phoneError.textContent = 'Please enter your phone number';
            phone.classList.add('error');
            return false;
        } else {
            phoneError.textContent = '';
            phone.classList.remove('error');
            phone.classList.add('success');
            return true;
        }
    }
    
    function validateDate() {
        if (date.value === '') {
            dateError.textContent = 'Please select a date';
            date.classList.add('error');
            return false;
        } else {
            dateError.textContent = '';
            date.classList.remove('error');
            date.classList.add('success');
            return true;
        }
    }
    
    function validateTime() {
        if (time.value === '') {
            timeError.textContent = 'Please select a time';
            time.classList.add('error');
            return false;
        } else {
            timeError.textContent = '';
            time.classList.remove('error');
            time.classList.add('success');
            return true;
        }
    }
    
    function validateGuests() {
        if (guests.value === '' || guests.value < 1) {
            guestsError.textContent = 'Please enter number of guests';
            guests.classList.add('error');
            return false;
        } else {
            guestsError.textContent = '';
            guests.classList.remove('error');
            guests.classList.add('success');
            return true;
        }
    }
    
    // Add real-time validation listeners
    name.addEventListener('blur', validateName);
    email.addEventListener('blur', validateEmail);
    phone.addEventListener('blur', validatePhone);
    date.addEventListener('blur', validateDate);
    time.addEventListener('blur', validateTime);
    guests.addEventListener('blur', validateGuests);
    
    // Add input validation for immediate feedback
    name.addEventListener('input', function() {
        if (name.value.trim() !== '') {
            nameError.textContent = '';
            name.classList.remove('error');
        }
    });
    
    email.addEventListener('input', function() {
        if (email.value.trim() !== '') {
            emailError.textContent = '';
            email.classList.remove('error');
        }
    });
    
    phone.addEventListener('input', function() {
        if (phone.value.trim() !== '') {
            phoneError.textContent = '';
            phone.classList.remove('error');
        }
    });
    
    guests.addEventListener('input', function() {
        if (guests.value !== '' && guests.value > 0) {
            guestsError.textContent = '';
            guests.classList.remove('error');
        }
    });
    
    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isDateValid = validateDate();
        const isTimeValid = validateTime();
        const isGuestsValid = validateGuests();
        
        const isValid = isNameValid && isEmailValid && isPhoneValid && isDateValid && isTimeValid && isGuestsValid;
        let firstErrorField = null;
        
        // Find first error field if validation failed
        if (!isNameValid) firstErrorField = name;
        else if (!isEmailValid) firstErrorField = email;
        else if (!isPhoneValid) firstErrorField = phone;
        else if (!isDateValid) firstErrorField = date;
        else if (!isTimeValid) firstErrorField = time;
        else if (!isGuestsValid) firstErrorField = guests;
        
        // If validation passes, show success message
        if (isValid) {
            // Add loading state
            const submitButton = reservationForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.textContent;
            submitButton.textContent = 'Processing...';
            submitButton.disabled = true;
            submitButton.classList.add('loading');
            
            // Create success message element if it doesn't exist
            let successMessage = document.getElementById('reservation-success');
            if (!successMessage) {
                successMessage = document.createElement('div');
                successMessage.id = 'reservation-success';
                successMessage.className = 'success-message';
                successMessage.setAttribute('role', 'alert');
                successMessage.setAttribute('aria-live', 'polite');
                reservationForm.appendChild(successMessage);
            }
            
            // Show success message
            successMessage.textContent = 'Your table has been reserved successfully! We will contact you shortly to confirm.';
            successMessage.style.color = '#28a745';
            successMessage.style.marginTop = '20px';
            successMessage.style.padding = '10px';
            successMessage.style.borderRadius = '5px';
            successMessage.style.backgroundColor = '#d4edda';
            successMessage.style.border = '1px solid #c3e6cb';
            
            // Reset form after a delay to simulate processing
            setTimeout(() => {
                reservationForm.reset();
                // Reset all field styles
                name.classList.remove('error', 'success');
                email.classList.remove('error', 'success');
                phone.classList.remove('error', 'success');
                date.classList.remove('error', 'success');
                time.classList.remove('error', 'success');
                guests.classList.remove('error', 'success');
                submitButton.textContent = originalButtonText;
                submitButton.disabled = false;
                submitButton.classList.remove('loading');
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }, 1000);
        } else {
            // Focus on the first error field
            if (firstErrorField) {
                firstErrorField.focus();
            }
        }
    });
}

// Initialize AOS animations
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        once: true,
    });
});

// Gallery lightbox functionality
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-hidden', 'true');
lightbox.setAttribute('aria-label', 'Image gallery lightbox');
document.body.appendChild(lightbox);

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // Clone the clicked image
        const img = item.querySelector('img').cloneNode();
        img.style.maxWidth = '90%';
        img.style.maxHeight = '80%';
        img.setAttribute('role', 'dialog');
        img.setAttribute('aria-label', img.alt);
        
        // Clear lightbox and add image
        while (lightbox.firstChild) {
            lightbox.removeChild(lightbox.firstChild);
        }
        lightbox.appendChild(img);
        
        // Show lightbox
        lightbox.style.display = 'flex';
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    });
});

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target !== e.currentTarget) return;
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
});

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        lightbox.style.display = 'none';
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    }
});

// Scroll progress indicator
document.addEventListener('DOMContentLoaded', function() {
    // Create progress bar element
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    document.body.appendChild(progressBar);
    
    // Update progress bar on scroll
    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
});
// Section fade-in animation on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Check if the link is for a section on the same page
        const targetId = this.getAttribute('href');
        if (targetId !== '#' && targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed navbar height
                    behavior: 'smooth'
                });
            }
        }
    });
});