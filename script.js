document.addEventListener('DOMContentLoaded', () => {
    const skills = document.querySelectorAll('.skill');
    const overlay = document.getElementById('overlay');
    const popup = document.getElementById('skill-popup');
    const popupIcon = document.getElementById('popup-icon');
    const popupTitle = document.getElementById('popup-title');
    const popupInfo = document.getElementById('popup-info');
    const closeBtn = document.getElementById('close-popup');

    skills.forEach(skill => {
        skill.addEventListener('click', () => {
            const iconClass = skill.getAttribute('data-icon');
            const title = skill.getAttribute('data-title');
            const info = skill.getAttribute('data-info');

            popupIcon.className = iconClass;
            popupTitle.textContent = title;
            popupInfo.textContent = info;

            overlay.style.display = 'flex'; 
        });
    });

    closeBtn.addEventListener('click', () => {
        overlay.style.display = 'none'; 
    });
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.style.display = 'none';
        }
    });
});


const form = document.getElementById('contact-form');
const textarea = document.getElementById('message');
const errorMessage = document.getElementById('error-message');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const textLength = textarea.value.trim().length;
    if (textLength === 0) {
        textarea.classList.add('error');
        errorMessage.textContent = '';
        alert('Please fill in this field!');
    }
    else if (textLength < 10) {
        textarea.classList.add('error');
        errorMessage.textContent = 'Please enter at least 10 characters';
    }
    else {
        textarea.classList.remove('error');
        errorMessage.textContent = '';
        alert('Message sent successfully!');
        form.reset();
    }
});


const menuToggle = document.querySelector('.menu-toggle');
const navUl = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
    navUl.classList.toggle('active');
});