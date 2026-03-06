document.addEventListener('DOMContentLoaded', () => {
    // Scroll handling
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Load Business Data
    fetch('info/gym_data.json')
        .then(response => response.json())
        .then(data => {
            const elements = {
                'gym-name': data.gym_name,
                'gym-address': data.address,
                'gym-phone': data.phone,
                'gym-rating': data.rating,
                'gym-description': data.description,
                'owner-name': data.owner ? `${data.owner.name} - ${data.owner.title}` : ''
            };

            for (const [id, value] of Object.entries(elements)) {
                const el = document.getElementById(id);
                if (el) el.textContent = value;
            }

            // Render Business Hours
            const hoursContainer = document.getElementById('gym-hours');
            if (hoursContainer && data.opening_hours) {
                hoursContainer.innerHTML = '';
                for (const [day, time] of Object.entries(data.opening_hours)) {
                    hoursContainer.innerHTML += `<li><strong>${day}:</strong> ${time}</li>`;
                }
            }
        })
        .catch(err => console.error('Error loading gym data:', err));

    // Dynamic Gallery Loader
    const galleryContainer = document.getElementById('gallery-container');
    if (galleryContainer) {
        // Since we can't truly list files in client-side JS without a backend/listing,
        // we'll use a predefined set of names we expect to exist or a common pattern.
        // For this task, I'll generate images and give them standard names.
        const photos = [
            'photos/gym1.png',
            'photos/gym2.png',
            'photos/gym3.png',
            'photos/gym4.png',
            'photos/gym5.png',
            'photos/gym6.png'
        ];

        photos.forEach(src => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.innerHTML = `<img src="${src}" alt="Gym Interior" loading="lazy">`;
            galleryContainer.appendChild(div);
        });
    }

    // Inquiry Form
    const inquiryForm = document.getElementById('inquiry-form');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Membership inquiry sent successfully! Our team will contact you soon.');
            inquiryForm.reset();
        });
    }
    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking links
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
});
