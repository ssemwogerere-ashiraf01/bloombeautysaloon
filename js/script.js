/**
 * Bloom Beauty Salon - Main JavaScript
 * Interactive features:
 * 1. Mobile navigation toggle
 * 2. Service Cost Estimator (variables, functions, if/else, DOM changes)
 * 3. Gallery Filter (variables, functions, if/else, DOM changes)
 * 4. Contact form handling with success message
 */

document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // 1. Mobile Navigation Toggle
    // ========================================
    const navToggle = document.getElementById("navToggle");
    const mainNav = document.getElementById("mainNav");

    if (navToggle && mainNav) {
        navToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");
        });
    }

    const themeModeSelect = document.getElementById("themeMode");
    const themeModes = ["system", "light", "dark"];

    if (themeModeSelect) {
        const savedThemeMode = window.localStorage.getItem("bloom-theme-mode");
        const initialThemeMode = themeModes.includes(savedThemeMode) ? savedThemeMode : "system";

        themeModeSelect.value = initialThemeMode;

        const applyTheme = function (mode) {
            if (mode === "system") {
                document.documentElement.removeAttribute("data-theme");
            } else {
                document.documentElement.setAttribute("data-theme", mode);
            }
        };

        applyTheme(initialThemeMode);

        themeModeSelect.addEventListener("change", function () {
            const selectedThemeMode = themeModeSelect.value;
            applyTheme(selectedThemeMode);
            window.localStorage.setItem("bloom-theme-mode", selectedThemeMode);
        });
    }

    // ========================================
    // 2. Service Cost Estimator (Signature Feature)
    // Uses: variables, functions, if/else, DOM changes
    // ========================================
    const serviceChecks = document.querySelectorAll(".service-check");
    const selectedList = document.getElementById("selectedList");
    const totalAmount = document.getElementById("totalAmount");

    if (serviceChecks.length > 0 && selectedList && totalAmount) {
        // Function to update the estimator display
        function updateEstimator() {
            let total = 0;
            let selectedItems = [];

            // Loop through all checkboxes
            serviceChecks.forEach(function (checkbox) {
                if (checkbox.checked) {
                    // Get data from the checkbox
                    let price = Number(checkbox.getAttribute("data-price"));
                    let name = checkbox.getAttribute("data-name");

                    total = total + price;
                    selectedItems.push(name + " – UGX " + price.toLocaleString());
                }
            });

            // Update the selected list on the page
            if (selectedItems.length === 0) {
                selectedList.innerHTML = '<p class="empty-msg">No services selected yet.</p>';
            } else {
                let listHTML = "";
                selectedItems.forEach(function (item) {
                    listHTML += "<p>✓ " + item + "</p>";
                });
                selectedList.innerHTML = listHTML;
            }

            // Update total amount with formatting
            totalAmount.textContent = "UGX " + total.toLocaleString();
        }

        // Add change event to every checkbox
        serviceChecks.forEach(function (checkbox) {
            checkbox.addEventListener("change", updateEstimator);
        });
    }

    // ========================================
    // 3. Gallery Filter Feature
    // Uses: variables, functions, if/else, DOM changes
    // ========================================
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    if (filterButtons.length > 0 && galleryItems.length > 0) {
        filterButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                // Remove active class from all buttons
                filterButtons.forEach(function (btn) {
                    btn.classList.remove("active");
                });

                // Add active class to the clicked button
                button.classList.add("active");

                // Get the filter category
                let filterValue = button.getAttribute("data-filter");

                // Show or hide gallery items based on filter
                galleryItems.forEach(function (item) {
                    let itemCategory = item.getAttribute("data-category");

                    if (filterValue === "all") {
                        item.classList.remove("hidden");
                    } else {
                        if (itemCategory === filterValue) {
                            item.classList.remove("hidden");
                        } else {
                            item.classList.add("hidden");
                        }
                    }
                });
            });
        });
    }

    // ========================================
    // 4. Contact Form Handling
    // Shows success message on the page after submit
    // (Works with Formspree or similar services)
    // ========================================
    const contactForm = document.getElementById("contactForm");
    const formSuccess = document.getElementById("formSuccess");
    const submitBtn = document.getElementById("submitBtn");
    const sendAnotherBtn = document.getElementById("sendAnother");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            // Basic client-side validation before sending
            let name = document.getElementById("name").value.trim();
            let phone = document.getElementById("phone").value.trim();
            let message = document.getElementById("message").value.trim();

            if (name === "" || phone === "" || message === "") {
                event.preventDefault();
                alert("Please fill in all required fields (Name, Phone and Message).");
                return;
            }

            // Form has a real Formspree endpoint (https://formspree.io/f/xpprzznr).
            // It will submit normally and Formspree will deliver the message.
            // Optional: you can add a success redirect in your Formspree settings.
        });
    }



    // ========================================
    // 5. Scroll Reveal (Intersection Observer)
    // ========================================
    const revealElements = document.querySelectorAll(".reveal, .feature-card, .service-card, .advantage-card, .team-card, .gallery-item, .section-title");
    revealElements.forEach(function (el, index) {
        if (!el.classList.contains("reveal")) {
            el.classList.add("reveal");
        }
        // Stagger a little
        if (index % 4 === 1) el.classList.add("reveal-delay-1");
        if (index % 4 === 2) el.classList.add("reveal-delay-2");
        if (index % 4 === 3) el.classList.add("reveal-delay-3");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        document.querySelectorAll(".reveal").forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Fallback: show everything
        document.querySelectorAll(".reveal").forEach(function (el) {
            el.classList.add("visible");
        });
    }

    // ========================================
    // 6. Header shadow on scroll
    // ========================================
    const header = document.querySelector(".main-header");
    if (header) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 40) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        });
    }

    // ========================================
    // 7. Estimator total "pop" animation
    // ========================================
    const totalEl = document.getElementById("totalAmount");
    if (totalEl) {
        const serviceChecks2 = document.querySelectorAll(".service-check");
        serviceChecks2.forEach(function (cb) {
            cb.addEventListener("change", function () {
                totalEl.classList.remove("updated");
                void totalEl.offsetWidth; // reflow
                totalEl.classList.add("updated");
            });
        });
    }



    // ========================================
    // 8. FAQ Accordion (dynamic open/close)
    // Uses: variables, functions, if/else, DOM changes
    // ========================================
    const faqQuestions = document.querySelectorAll(".faq-question");

    if (faqQuestions.length > 0) {
        faqQuestions.forEach(function (button) {
            button.addEventListener("click", function () {
                const item = button.parentElement;
                const isOpen = item.classList.contains("active");

                // Close all FAQ items first
                document.querySelectorAll(".faq-item").forEach(function (faq) {
                    faq.classList.remove("active");
                    const btn = faq.querySelector(".faq-question");
                    if (btn) {
                        btn.setAttribute("aria-expanded", "false");
                    }
                });

                // If it was closed, open it
                if (!isOpen) {
                    item.classList.add("active");
                    button.setAttribute("aria-expanded", "true");
                }
            });
        });
    }

    // ========================================
    // 9. Super Dynamic Scroll-to-Top Button
    // ========================================
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    if (scrollTopBtn) {
        window.addEventListener("scroll", function () {
            if (window.pageYOffset > 420) {
                scrollTopBtn.classList.add("visible");
            } else {
                scrollTopBtn.classList.remove("visible");
            }
        });

        scrollTopBtn.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ========================================
    // 10. Promo Video - ensure plays on load + unmute toggle
    // ========================================
    const promoVideo = document.getElementById("promoVideo");
    const unmuteBtn = document.getElementById("unmuteBtn");

    if (promoVideo) {
        // Force play as soon as possible (muted autoplay is allowed by browsers)
        const tryPlay = function () {
            const playPromise = promoVideo.play();
            if (playPromise !== undefined) {
                playPromise.catch(function () {
                    // Autoplay blocked – user interaction required; keep muted ready
                });
            }
        };

        // Try immediately and again after a short delay / when data is ready
        tryPlay();
        promoVideo.addEventListener("loadeddata", tryPlay);
        promoVideo.addEventListener("canplay", tryPlay);

        if (unmuteBtn) {
            unmuteBtn.addEventListener("click", function () {
                if (promoVideo.muted) {
                    promoVideo.muted = false;
                    unmuteBtn.textContent = "🔇 Mute";
                } else {
                    promoVideo.muted = true;
                    unmuteBtn.textContent = "🔊 Tap for sound";
                }
            });
        }
    }

});
