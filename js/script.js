// ==================== EVENTHUB - MAIN SCRIPT ====================

const eventsData = [
    {
        id: 1,
        name: "Summer Beats Music Festival",
        category: "Festival",
        date: "2026-09-15",
        time: "4:00 PM",
        venue: "Central Park Arena",
        location: "New York, NY",
        price: 89,
        image: "images/festival.jpg",
        shortDesc: "A 2-day outdoor music festival featuring top DJs and live bands.",
        fullDesc: "Join thousands of music lovers for the biggest summer festival of the year. Featuring international headliners, food trucks, art installations, and unforgettable nights under the stars.",
        organizer: "LiveNation Events",
        schedule: "Day 1: 4PM - 12AM | Day 2: 2PM - 11PM"
    },
    {
        id: 2,
        name: "Tech Innovate Conference 2026",
        category: "Conference",
        date: "2026-10-05",
        time: "9:00 AM",
        venue: "Grand Convention Center",
        location: "San Francisco, CA",
        price: 199,
        image: "images/conference.jpg",
        shortDesc: "Two days of talks, workshops and networking with industry leaders.",
        fullDesc: "Explore the future of AI, cloud, and product design. Keynotes from top tech CEOs, hands-on workshops, startup showcase, and exclusive networking sessions.",
        organizer: "TechWorld Summit",
        schedule: "Day 1: 9AM - 6PM | Day 2: 9AM - 5PM"
    },
    {
        id: 3,
        name: "Acoustic Nights Live",
        category: "Concert",
        date: "2026-08-28",
        time: "7:30 PM",
        venue: "The Blue Note Hall",
        location: "Chicago, IL",
        price: 55,
        image: "images/concert.jpg",
        shortDesc: "An intimate evening of acoustic performances by rising artists.",
        fullDesc: "Experience pure musical magic in an intimate setting. Featuring award-winning singer-songwriters and a special guest performance. Limited seats available.",
        organizer: "Blue Note Productions",
        schedule: "Doors open 6:30 PM | Show 7:30 PM - 10:30 PM"
    },
    {
        id: 4,
        name: "Creative Design Workshop",
        category: "Workshop",
        date: "2026-09-02",
        time: "10:00 AM",
        venue: "Design Hub Studio",
        location: "Austin, TX",
        price: 75,
        image: "images/workshop.jpg",
        shortDesc: "Hands-on workshop covering UI/UX principles and modern tools.",
        fullDesc: "Learn from senior designers at top companies. Topics include design systems, prototyping in Figma, user research, and portfolio reviews. Certificate included.",
        organizer: "Design Academy",
        schedule: "10:00 AM - 4:00 PM (Lunch included)"
    },
    {
        id: 5,
        name: "Championship Football Finals",
        category: "Sports",
        date: "2026-11-12",
        time: "3:00 PM",
        venue: "Metro Stadium",
        location: "Los Angeles, CA",
        price: 120,
        image: "images/sports.jpg",
        shortDesc: "The biggest football match of the season. Don't miss the action!",
        fullDesc: "Witness history as the top two teams battle for the championship trophy. Premium seating options available. Pre-match entertainment and halftime show included.",
        organizer: "National Football League",
        schedule: "Gates open 1:00 PM | Kickoff 3:00 PM"
    },
    {
        id: 6,
        name: "Laugh Out Loud Comedy Night",
        category: "Comedy",
        date: "2026-09-20",
        time: "8:00 PM",
        venue: "Comedy Cellar Downtown",
        location: "Boston, MA",
        price: 35,
        image: "images/comedy.jpg",
        shortDesc: "An evening of non-stop laughter with top stand-up comedians.",
        fullDesc: "Featuring three award-winning comedians and a surprise special guest. Perfect night out with friends. 21+ event. Two-drink minimum applies.",
        organizer: "Comedy Cellar",
        schedule: "Doors 7:00 PM | Show 8:00 PM - 10:30 PM"
    },
    {
        id: 7,
        name: "Business Leadership Seminar",
        category: "Conference",
        date: "2026-10-18",
        time: "9:30 AM",
        venue: "Hilton Business Center",
        location: "Seattle, WA",
        price: 149,
        image: "images/seminar.jpg",
        shortDesc: "One-day intensive seminar on modern leadership strategies.",
        fullDesc: "Learn proven frameworks for team management, decision making, and scaling businesses. Includes workbook, networking lunch, and certificate of completion.",
        organizer: "Leadership Institute",
        schedule: "9:30 AM - 5:00 PM"
    },
    {
        id: 8,
        name: "Networking Mixer & Startup Pitch",
        category: "Conference",
        date: "2026-09-08",
        time: "6:00 PM",
        venue: "Innovation Loft",
        location: "Denver, CO",
        price: 25,
        image: "images/networking.jpg",
        shortDesc: "Connect with founders, investors and creatives over drinks.",
        fullDesc: "An evening of meaningful connections. Watch 5 startups pitch, then network with attendees. Free drinks for the first hour. Business casual dress code.",
        organizer: "Startup Hub Denver",
        schedule: "6:00 PM - 9:30 PM"
    },
    {
        id: 9,
        name: "Broadway Classics Theater Night",
        category: "Comedy",
        date: "2026-10-25",
        time: "7:00 PM",
        venue: "Royal Theater",
        location: "Philadelphia, PA",
        price: 65,
        image: "images/theater.jpg",
        shortDesc: "A stunning performance of classic Broadway hits.",
        fullDesc: "Enjoy an evening of theatrical excellence with a talented ensemble performing the greatest Broadway songs and scenes. Full orchestra accompaniment.",
        organizer: "Royal Theater Company",
        schedule: "Doors 6:00 PM | Curtain 7:00 PM"
    }
];

document.addEventListener('DOMContentLoaded', function () {

    // ---------- Render Events ----------
    const eventsGrid = document.getElementById('events-grid');
    const eventSelect = document.getElementById('event-select');
    const noResults = document.getElementById('no-results');

    function renderEvents(list) {
        eventsGrid.innerHTML = '';
        if (list.length === 0) {
            noResults.classList.add('show');
            return;
        }
        noResults.classList.remove('show');

        list.forEach(event => {
            const card = document.createElement('div');
            card.className = 'event-card';
            card.innerHTML = `
                <div class="event-card-img">
                    <img src="${event.image}" alt="${event.name}">
                    <span class="event-badge">${event.category}</span>
                </div>
                <div class="event-card-body">
                    <h3>${event.name}</h3>
                    <div class="event-meta">
                        <span>📅 ${formatDate(event.date)} · ${event.time}</span>
                        <span>📍 ${event.venue}, ${event.location}</span>
                    </div>
                    <p style="font-size:0.85rem;color:#9ca3af;margin-bottom:8px;">${event.shortDesc}</p>
                    <div class="event-card-footer">
                        <span class="event-price">$${event.price}</span>
                        <button class="btn-sm" data-id="${event.id}">View Details</button>
                    </div>
                </div>
            `;
            eventsGrid.appendChild(card);
        });

        // Attach detail buttons
        document.querySelectorAll('.btn-sm').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openModal(parseInt(btn.getAttribute('data-id')));
            });
        });
    }

    function formatDate(dateStr) {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    // Initial render
    renderEvents(eventsData);

    // Populate select
    eventsData.forEach(e => {
        const opt = document.createElement('option');
        opt.value = e.name;
        opt.textContent = `${e.name} ($${e.price})`;
        eventSelect.appendChild(opt);
    });

    // ---------- Search & Filter ----------
    const searchInput = document.getElementById('search-input');
    const filterBtns = document.querySelectorAll('.filter-btn');
    let currentCategory = 'all';

    function filterEvents() {
        const query = searchInput.value.toLowerCase().trim();
        let filtered = eventsData;

        if (currentCategory !== 'all') {
            filtered = filtered.filter(e => e.category === currentCategory);
        }
        if (query) {
            filtered = filtered.filter(e =>
                e.name.toLowerCase().includes(query) ||
                e.venue.toLowerCase().includes(query) ||
                e.location.toLowerCase().includes(query)
            );
        }
        renderEvents(filtered);
    }

    searchInput.addEventListener('input', filterEvents);

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category');
            filterEvents();
        });
    });

    // Category cards click
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function () {
            const cat = this.getAttribute('data-filter');
            currentCategory = cat;
            filterBtns.forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-category') === cat);
            });
            // Activate matching filter btn
            filterBtns.forEach(b => {
                if (b.getAttribute('data-category') === cat) b.classList.add('active');
                else b.classList.remove('active');
            });
            document.getElementById('events').scrollIntoView({ behavior: 'smooth' });
            filterEvents();
        });
    });

    // ---------- Modal ----------
    const modal = document.getElementById('event-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');

    function openModal(id) {
        const event = eventsData.find(e => e.id === id);
        if (!event) return;

        modalBody.innerHTML = `
            <img src="${event.image}" alt="${event.name}" class="modal-img">
            <div class="modal-info">
                <h2>${event.name}</h2>
                <div class="modal-meta">
                    <span>🏷️ ${event.category}</span>
                    <span>📅 ${formatDate(event.date)} at ${event.time}</span>
                    <span>📍 ${event.venue}</span>
                    <span>💰 $${event.price}</span>
                </div>
                <p class="modal-desc">${event.fullDesc}</p>
                <div class="modal-details">
                    <div class="detail-box">
                        <h4>Schedule</h4>
                        <p>${event.schedule}</p>
                    </div>
                    <div class="detail-box">
                        <h4>Organizer</h4>
                        <p>${event.organizer}</p>
                    </div>
                    <div class="detail-box">
                        <h4>Venue</h4>
                        <p>${event.venue}<br>${event.location}</p>
                    </div>
                    <div class="detail-box">
                        <h4>Ticket Price</h4>
                        <p>From $${event.price}</p>
                    </div>
                </div>
                <a href="#booking" class="btn btn-primary" onclick="document.getElementById('event-select').value='${event.name}'; closeModal();">Book This Event</a>
            </div>
        `;
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);

    // ---------- Navbar ----------
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
            backToTop.classList.add('visible');
        } else {
            navbar.classList.remove('scrolled');
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    mobileMenuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

    // ---------- Form Validation ----------
    const form = document.getElementById('booking-form');
    const successMsg = document.getElementById('form-success');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        form.querySelectorAll('.error-msg').forEach(el => {
            el.classList.remove('show');
            el.textContent = '';
        });
        form.querySelectorAll('input, select').forEach(el => el.classList.remove('error'));

        let valid = true;

        const fullname = document.getElementById('fullname');
        if (fullname.value.trim().length < 2) {
            showError(fullname, 'Please enter your full name');
            valid = false;
        }

        const email = document.getElementById('email');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            showError(email, 'Please enter a valid email');
            valid = false;
        }

        const phone = document.getElementById('phone');
        if (!/^[\d\s\+\-\(\)]{8,}$/.test(phone.value.trim())) {
            showError(phone, 'Please enter a valid phone number');
            valid = false;
        }

        const eventSel = document.getElementById('event-select');
        if (!eventSel.value) {
            showError(eventSel, 'Please select an event');
            valid = false;
        }

        if (valid) {
            const btn = form.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = 'Processing...';

            setTimeout(() => {
                successMsg.classList.add('show');
                form.reset();
                btn.disabled = false;
                btn.textContent = 'Confirm Booking';
                setTimeout(() => successMsg.classList.remove('show'), 5000);
            }, 1000);
        }
    });

    function showError(input, msg) {
        input.classList.add('error');
        const el = input.parentElement.querySelector('.error-msg');
        if (el) {
            el.textContent = msg;
            el.classList.add('show');
        }
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const id = this.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                const top = target.getBoundingClientRect().top + window.pageYOffset - 76;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
});
