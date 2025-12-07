
        // Mobile menu toggle
        document.getElementById('mobileMenuBtn').addEventListener('click', function() {
            const navLinks = document.getElementById('navLinks');
            navLinks.classList.toggle('active');
            
            // Change icon
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // ============================================================== Sample services data
        const services = [
            {
                id: 1,
                title: "Startup Business Plan Development",
                category: "Business Planning",
                description: "Comprehensive business plan development tailored to your startup idea, including market analysis, financial projections, and growth strategy.",
                price: "$499",
                icon: "fas fa-file-contract"
            },
            {
                id: 2,
                title: "Market Entry Strategy Consultation",
                category: "Strategy",
                description: "2-hour consultation to develop a market entry strategy for your product or service, including competitor analysis and positioning.",
                price: "$299",
                icon: "fas fa-chess-board"
            },
            {
                id: 3,
                title: "Financial Modeling & Projections",
                category: "Finance",
                description: "Create detailed 3-year financial projections and models to attract investors and guide your financial decisions.",
                price: "$399",
                icon: "fas fa-chart-pie"
            },
            {
                id: 4,
                title: "Digital Marketing Launch Package",
                category: "Marketing",
                description: "Complete digital marketing strategy for your startup launch including SEO, social media, and content marketing plan.",
                price: "$599",
                icon: "fas fa-bullhorn"
            },
            {
                id: 5,
                title: "Investor Pitch Deck Development",
                category: "Funding",
                description: "Professionally designed investor pitch deck that clearly communicates your value proposition and growth potential.",
                price: "$449",
                icon: "fas fa-presentation"
            },
            {
                id: 6,
                title: "Legal Structure Consultation",
                category: "Legal",
                description: "Guidance on choosing the right legal structure for your business (LLC, Corp, etc.) and initial setup assistance.",
                price: "$249",
                icon: "fas fa-balance-scale"
            },


            
        ];


        

        // Populate services on home page
        function populateServices() {
            const servicesGrid = document.querySelector('.services-grid');
            if (!servicesGrid) return;
            
            servicesGrid.innerHTML = '';
            
            // Show only 4 services on home page
            const homeServices = services.slice(0, 4);
            
            homeServices.forEach(service => {
                const serviceCard = document.createElement('div');
                serviceCard.className = 'service-card';
                serviceCard.innerHTML = `
                    <div class="service-image">
                        <i class="${service.icon}"></i>
                    </div>
                    <div class="service-content">
                        <span class="service-category">${service.category}</span>
                        <h3>${service.title}</h3>
                        <p>${service.description}</p>
                        <div class="service-footer">
                            <div class="service-price">${service.price}</div>
                            <a href="#" class="btn-primary btn" style="padding: 8px 16px; font-size: 14px;">View Details</a>
                        </div>
                    </div>
                `;
                servicesGrid.appendChild(serviceCard);
            });
        }

        // Page loading system
        function loadPage(page) {
            const pageContent = document.getElementById('pageContent');
            const navLinks = document.querySelectorAll('.nav-links a');
            
            // Update active nav link
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.textContent.toLowerCase().includes(page.toLowerCase())) {
                    link.classList.add('active');
                }
            });
            
            // Close mobile menu if open
            document.getElementById('navLinks').classList.remove('active');
            document.querySelector('.mobile-menu-btn i').classList.remove('fa-times');
            document.querySelector('.mobile-menu-btn i').classList.add('fa-bars');
            
            // Load page content
            switch(page) {
                // ============================================================== Home ==============================================================
                case 'home':
                    pageContent.innerHTML = `
                        <section class="hero">
                            <div class="container">
                                <div class="hero-content">
                                    <div class="hero-text">
                                        <h1>Connect Your Startup with Experienced Business Professionals</h1>
                                        <p>BizConnect Pro is the premier marketplace where startups find the expert guidance they need. From consultation to full startup guides, connect with proven business professionals who have been there before.</p>
                                        <div class="hero-buttons">
                                            <a href="#" class="btn-primary btn" onclick="loadPage('services')">Find Services</a>
                                            <a href="become-a-pro.html" class="btn-outline btn" onclick="loadPage('signup')">Become a Pro</a>
                                        </div>
                                    </div>
                                    <div class="hero-image">
                                        <i class="fas fa-chart-line" style="font-size: 300px; color: #2563eb;"></i>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section class="how-it-works">
                            <div class="container">
                                <div class="section-header">
                                    <h2>How BizConnect Pro Works</h2>
                                    <p>Get connected with business professionals in just a few simple steps</p>
                                </div>
                                
                                <div class="steps">
                                    <div class="step">
                                        <div class="step-icon">
                                            <i class="fas fa-user-plus"></i>
                                        </div>
                                        <h3>Create Your Profile</h3>
                                        <p>Sign up as a startup seeking guidance or as a business professional offering services.</p>
                                    </div>
                                    
                                    <div class="step">
                                        <div class="step-icon">
                                            <i class="fas fa-search"></i>
                                        </div>
                                        <h3>Find & Connect</h3>
                                        <p>Browse services by category, read reviews, and connect with the right professional for your needs.</p>
                                    </div>
                                    
                                    <div class="step">
                                        <div class="step-icon">
                                            <i class="fas fa-handshake"></i>
                                        </div>
                                        <h3>Secure Transaction</h3>
                                        <p>Use our secure payment system with escrow protection to ensure a safe transaction for both parties.</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section class="services-preview">
                            <div class="container">
                                <div class="section-header">
                                    <h2>Popular Business Services</h2>
                                    <p>Explore our most in-demand services from verified business professionals</p>
                                </div>
                                
                                <div class="services-grid">
                                    <!-- Services populated by JavaScript -->
                                </div>
                                
                                <div style="text-align: center; margin-top: 40px;">
                                    <a href="#" class="btn-primary btn" onclick="loadPage('services')">View All Services</a>
                                </div>
                            </div>
                        </section>

                        <section class="testimonials">
                            <div class="container">
                                <div class="section-header">
                                    <h2>Success Stories</h2>
                                    <p>Hear from startups and professionals who found success through BizConnect Pro</p>
                                </div>
                                
                                <div class="testimonial-slider">
                                    <div class="testimonial">
                                        <div class="testimonial-text">
                                            "Using BizConnect Pro, I found an experienced mentor who guided me through the process of launching my SaaS product. Without their expertise, I would have made costly mistakes in my go-to-market strategy."
                                        </div>
                                        <div class="testimonial-author">
                                            <div class="author-avatar">
                                                <i class="fas fa-user"></i>
                                            </div>
                                            <div class="author-info">
                                                <h4>Sarah Johnson</h4>
                                                <p>Founder, TechFlow Solutions</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    `;
                    populateServices();
                    break;
                   
                    // ============================================================== About Us ==============================================================
                case 'about':
                    pageContent.innerHTML = `
                        <section class="page-header">
                            <div class="container">
                                <h1>About BizConnect Pro</h1>
                                <p>Connecting startups with experienced business professionals since 2020</p>
                            </div>
                        </section>
                        
                        <section class="page-content">
                            <div class="container">
                                <div class="about-story">
                                    <div class="about-story-image">
                                        <i class="fas fa-users" style="font-size: 300px; color: #2563eb;"></i>
                                    </div>
                                    <div class="about-story-text">
                                        <h2>Our Story</h2>
                                        <p>BizConnect Pro was founded in 2020 by a group of entrepreneurs who struggled to find reliable, experienced guidance when starting their own businesses. We realized that while there were many talented business professionals with valuable knowledge, there was no centralized platform connecting them with startups who needed their expertise.</p>
                                        <p>Today, we've grown into the leading marketplace for business services, with thousands of successful connections made between startups and business professionals across dozens of industries.</p>
                                        
                                        <div class="about-values">
                                            <div class="value-item">
                                                <h3><i class="fas fa-bullseye" style="color: var(--primary); margin-right: 10px;"></i> Our Mission</h3>
                                                <p>To democratize access to business expertise by creating meaningful connections between startups and experienced professionals.</p>
                                            </div>
                                            <div class="value-item">
                                                <h3><i class="fas fa-eye" style="color: var(--primary); margin-right: 10px;"></i> Our Vision</h3>
                                                <p>A world where every startup has access to the guidance they need to succeed, regardless of their location or network.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    `;
                    break;
                    //============================================================== Contact us ============================================================== 
                    
                case 'contact':
                    pageContent.innerHTML = `
                        <section class="page-header">
                            <div class="container">
                                <h1>Contact Us</h1>
                                <p>Get in touch with our team for any questions or support</p>
                            </div>
                        </section>
                        
                        <section class="page-content">
                            <div class="container">
                                <div class="contact-container">
                                    <div class="contact-info">
                                        <h2 style="margin-bottom: 30px;">Get In Touch</h2>
                                        <p style="margin-bottom: 40px;">Have questions about our platform or need assistance? Our team is here to help you connect with the right business professionals or optimize your service offerings.</p>
                                        
                                        <div class="info-item">
                                            <div class="info-icon">
                                                <i class="fas fa-map-marker-alt"></i>
                                            </div>
                                            <div>
                                                <h3>Our Office</h3>
                                                <p>123 Business Ave, Suite 100<br>San Francisco, CA 94107</p>
                                            </div>
                                        </div>
                                        
                                        <div class="info-item">
                                            <div class="info-icon">
                                                <i class="fas fa-phone"></i>
                                            </div>
                                            <div>
                                                <h3>Phone Number</h3>
                                                <p>(555) 123-4567<br>Mon-Fri, 9am-6pm PST</p>
                                            </div>
                                        </div>
                                        
                                        <div class="info-item">
                                            <div class="info-icon">
                                                <i class="fas fa-envelope"></i>
                                            </div>
                                            <div>
                                                <h3>Email Address</h3>
                                                <p>info@bizconnectpro.com<br>support@bizconnectpro.com</p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div class="contact-form">
                                        <form id="contactForm">
                                            <h2 style="margin-bottom: 25px;">Send Us a Message</h2>
                                            
                                            <div class="form-group">
                                                <label for="name">Full Name</label>
                                                <input type="text" id="name" name="name" required>
                                            </div>
                                            
                                            <div class="form-group">
                                                <label for="email">Email Address</label>
                                                <input type="email" id="email" name="email" required>
                                            </div>
                                            
                                            <div class="form-group">
                                                <label for="subject">Subject</label>
                                                <select id="subject" name="subject" required>
                                                    <option value="">Select a subject</option>
                                                    <option value="general">General Inquiry</option>
                                                    <option value="support">Technical Support</option>
                                                    <option value="partnership">Partnership Opportunity</option>
                                                    <option value="feedback">Platform Feedback</option>
                                                </select>
                                            </div>
                                            
                                            <div class="form-group">
                                                <label for="message">Message</label>
                                                <textarea id="message" name="message" rows="5" required></textarea>
                                            </div>
                                            
                                            <button type="submit" class="btn-primary btn" style="width: 100%;">Send Message</button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </section>
                    `;
                    
                    // Add form submission handler
                    document.getElementById('contactForm')?.addEventListener('submit', function(e) {
                        e.preventDefault();
                        alert('Thank you for your message! We will get back to you within 24 hours.');
                        this.reset();
                    });
                    break;
                    
                
                }
            
            // Scroll to top
            window.scrollTo(0, 0);
        }

        // Filter services by category
        function filterServices(category) {
            const buttons = document.querySelectorAll('.category-btn');
            buttons.forEach(btn => {
                if (btn.textContent === category || (category === 'all' && btn.textContent === 'All')) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
            
            const allServicesGrid = document.getElementById('allServicesGrid');
            if (!allServicesGrid) return;
            
            allServicesGrid.innerHTML = '';
            
            const filteredServices = category === 'all' 
                ? services 
                : services.filter(service => service.category === category);
            
            filteredServices.forEach(service => {
                const serviceCard = document.createElement('div');
                serviceCard.className = 'service-card';
                serviceCard.innerHTML = `
                    <div class="service-image">
                        <i class="${service.icon}"></i>
                    </div>
                    <div class="service-content">
                        <span class="service-category">${service.category}</span>
                        <h3>${service.title}</h3>
                        <p>${service.description}</p>
                        <div class="service-footer">
                            <div class="service-price">${service.price}</div>
                            <a href="#" class="btn-primary btn" style="padding: 8px 16px; font-size: 14px;">Book Now</a>
                        </div>
                    </div>
                `;
                allServicesGrid.appendChild(serviceCard);
            });
        }

        // Populate all services on services page
        function populateAllServices() {
            const allServicesGrid = document.getElementById('allServicesGrid');
            if (!allServicesGrid) return;
            
            filterServices('all');
        }

        // Switch between profile tabs
        function switchTab(tabName) {
            const tabContents = document.querySelectorAll('.tab-content');
            const tabButtons = document.querySelectorAll('.tab-btn');
            
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            
            tabButtons.forEach(button => {
                button.classList.remove('active');
            });
            
            document.getElementById(`${tabName}Tab`).classList.add('active');
            
            // Activate the clicked button
            tabButtons.forEach(button => {
                if (button.textContent.includes(tabName.charAt(0).toUpperCase() + tabName.slice(1))) {
                    button.classList.add('active');
                }
            });
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            populateServices();
        });
 

