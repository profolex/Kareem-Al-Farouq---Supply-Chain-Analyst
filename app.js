document.addEventListener('DOMContentLoaded', () => {
    // --- Initialize Lucide Icons ---
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // --- DOM Elements ---
    const header = document.querySelector('.site-header');
    const mobileMenuToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const reveals = document.querySelectorAll('.reveal');
    const statNumbers = document.querySelectorAll('.stat-number');
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    // Modals
    const projectModal = document.getElementById('projectModal');
    const resumeModal = document.getElementById('resumeModal');
    const projectCards = document.querySelectorAll('.project-card');
    const heroResumeBtn = document.getElementById('heroResumeBtn');
    const navResumeBtn = document.getElementById('navResumeBtn');
    const closeButtons = document.querySelectorAll('.modal-close-btn');
    const modalOverlays = document.querySelectorAll('.modal-overlay');

    // --- Project Database for Modal Injection ---
    const projectData = {
        stocksight: {
            title: "StockSight Dashboard",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600&h=400",
            tags: ["Power BI", "Excel", "SQL", "Inventory Planning"],
            description: "StockSight is an automated reporting solution designed to bridge the gap between static warehouse storage ledgers and real-time inventory requirements. By establishing automated pipelines from SQL databases, the dashboard visualizes safety stocks, item ages, and replenishment cycles in a clean visual layout.",
            bullets: [
                "Developed custom SQL queries to extract SKU transaction tables from the ERP backend daily.",
                "Designed a DAX-powered Power BI model indicating dynamic safety stock reorder thresholds based on average demand velocity.",
                "Implemented conditional alert matrices showing immediate low-stock risks and slow-moving items (no movements >90 days).",
                "Automated the cycle count reconciliation log, saving the operations team 5 hours of manual data entry weekly."
            ],
            impact: "Improved warehouse visibility, cutting low-stock stockouts by 24% and reducing stock variance by 17% in supported categories."
        },
        vendorscore: {
            title: "VendorScore Tracker",
            image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600&h=400",
            tags: ["Tableau", "KPI Tracking", "Data Reconciliation", "Carrier Metrics"],
            description: "The VendorScore tracker evaluates and ranks third-party logistics carriers and manufacturing suppliers on core SLAs (Service Level Agreements). It centralizes receipt times, order completeness, and cargo damage logs, turning raw operational inputs into actionable performance scorecards.",
            bullets: [
                "Consolidated disjointed carrier manifests and warehouse gate receipts using Tableau data blending.",
                "Built OTIF (On-Time, In-Full) tracking charts showing lead-time deviations by supplier.",
                "Formulated a weighted scoring metric assessing carrier delay frequencies, cargo defects, and paperwork errors.",
                "Created monthly visual summaries used by purchasing managers to lead SLA compliance reviews."
            ],
            impact: "Provided concrete performance transparency, driving an 11% improvement in carrier OTIF delivery performance."
        },
        routeflow: {
            title: "RouteFlow Analysis",
            image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=600&h=400",
            tags: ["Excel", "Process Mapping", "Logistics Reporting", "Optimization"],
            description: "RouteFlow was a diagnostic routing audit conducted to investigate delivery delays between the Doha central warehouse and local retail hubs. By logging GPS route logs, driver manifests, and dispatch schedules, the analysis mapped transit waste and optimized carrier dispatch windows.",
            bullets: [
                "Audited over 1,200 delivery logs to identify recurring traffic and bottleneck spots in daily distribution routes.",
                "Mapped warehouse loading bay processes to identify truck dispatch delays related to picking delays.",
                "Redesigned delivery schedules in Excel to stagger truck departures, avoiding peak congestion periods.",
                "Drafted standard process mapping manuals for transport operations, coordinating warehouse picking and driver handoffs."
            ],
            impact: "Reduced average delivery transit delays by 14 minutes per route and lowered logistics buffer expenses."
        }
    };

    // --- Header Scroll Effect ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Navigation Menu ---
    function toggleMobileMenu() {
        const isOpen = navMenu.classList.contains('open');
        navMenu.classList.toggle('open');
        mobileMenuToggle.classList.toggle('open');
        mobileMenuToggle.setAttribute('aria-expanded', !isOpen);
    }

    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });

    // --- Intersection Observer for Scroll Animations ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it contains a progress bar, animate it
                const progressBars = entry.target.querySelectorAll('.progress-fill');
                if (progressBars.length > 0) {
                    progressBars.forEach(bar => {
                        const width = bar.style.width;
                        // Temp reset and animate
                        bar.style.width = '0%';
                        setTimeout(() => {
                            bar.style.width = width;
                        }, 100);
                    });
                }
                
                // If it contains statistics, run the counter animation
                const stats = entry.target.querySelectorAll('.stat-number');
                if (stats.length > 0) {
                    stats.forEach(stat => animateCounter(stat));
                }
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(element => {
        revealObserver.observe(element);
    });

    // --- Stat Counter Animation ---
    function animateCounter(element) {
        if (element.classList.contains('counted')) return; // Run once
        element.classList.add('counted');
        
        const target = parseInt(element.getAttribute('data-target'), 10);
        const duration = 1500; // ms
        const stepTime = Math.max(Math.floor(duration / target), 30);
        let current = 0;
        
        const timer = setInterval(() => {
            current += 1;
            element.textContent = current;
            if (current >= target) {
                element.textContent = target; // Ensure exact final value
                clearInterval(timer);
            }
        }, stepTime);
    }

    // --- Scrollspy Navigation Highlight ---
    window.addEventListener('scroll', () => {
        let currentSection = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - parseInt(getComputedStyle(document.documentElement).scrollPaddingTop, 10) - 10;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // --- Modal Managers ---
    function openModal(modal) {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock background scrolling
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Unlock scrolling
    }

    // Project Cards Modal Trigger
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            const data = projectData[projectId];
            
            if (data) {
                const modalBody = projectModal.querySelector('.modal-body-content');
                
                // Inject details dynamically
                modalBody.innerHTML = `
                    <div class="project-modal-grid">
                        <img src="${data.image}" alt="${data.title}" class="modal-project-img">
                        <h3 class="modal-project-title">${data.title}</h3>
                        <div class="modal-tags">
                            ${data.tags.map(tag => `<span class="badge">${tag}</span>`).join('')}
                        </div>
                        <p class="modal-desc">${data.description}</p>
                        <hr style="border: 0; height: 1px; background-color: var(--color-slate-light);">
                        <h4 style="font-family: var(--font-display); font-weight: 700; color: var(--color-primary);">Core Responsibilities:</h4>
                        <ul class="modal-bullets">
                            ${data.bullets.map(bullet => `<li>${bullet}</li>`).join('')}
                        </ul>
                        <div class="modal-impact-badge">
                            <span class="impact-label" style="margin-bottom: 0.25rem;">Project Impact Metrics:</span>
                            <span class="impact-text" style="font-size: 0.9rem; font-weight: 600; color: var(--color-primary-light);">${data.impact}</span>
                        </div>
                    </div>
                `;
                
                openModal(projectModal);
            }
        });
    });

    // Resume Modal triggers
    heroResumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(resumeModal);
    });

    navResumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(resumeModal);
    });

    // Close Modal Events
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            closeModal(modal);
        });
    });

    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeModal(overlay);
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal-overlay.active');
            if (activeModal) {
                closeModal(activeModal);
            }
        }
    });

    // --- Contact Form Submission & Validation ---
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Inputs
        const nameInput = document.getElementById('fullName');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        
        let isValid = true;
        
        // Name Validation
        if (!nameInput.value.trim()) {
            nameInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        } else {
            nameInput.closest('.form-group').classList.remove('invalid');
        }
        
        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
            emailInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        } else {
            emailInput.closest('.form-group').classList.remove('invalid');
        }
        
        // Message Validation
        if (!messageInput.value.trim()) {
            messageInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        } else {
            messageInput.closest('.form-group').classList.remove('invalid');
        }
        
        if (isValid) {
            // Simulate API Request
            const submitBtn = contactForm.querySelector('.form-submit-btn');
            const submitBtnText = submitBtn.querySelector('span');
            const submitBtnIcon = submitBtn.querySelector('i');
            
            submitBtn.disabled = true;
            submitBtnText.textContent = "Sending Message...";
            
            setTimeout(() => {
                // Hide Form, Show Success
                contactForm.style.opacity = '0';
                setTimeout(() => {
                    contactForm.style.display = 'none';
                    formSuccess.style.display = 'flex';
                }, 300);
            }, 1200);
        }
    });

    // Reset validations on input change
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            const formGroup = input.closest('.form-group');
            if (formGroup.classList.contains('invalid')) {
                formGroup.classList.remove('invalid');
            }
        });
    });
});
