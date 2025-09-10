 // GSAP Animations
        gsap.registerPlugin();

        // Initial page load animations
        window.addEventListener('load', function() {
            // Animate header
            gsap.from('header', {
                duration: 1,
                y: -100,
                opacity: 0,
                ease: 'power3.out'
            });

            // Animate left section content
            gsap.from('.service-tag', {
                duration: 0.8,
                x: -50,
                opacity: 0,
                delay: 0.3,
                ease: 'power3.out'
            });

            gsap.from('.main-heading', {
                duration: 1,
                x: -50,
                opacity: 0,
                delay: 0.5,
                ease: 'power3.out'
            });

            gsap.from('.description', {
                duration: 1,
                x: -50,
                opacity: 0,
                delay: 0.7,
                ease: 'power3.out'
            });

            gsap.from('.action-buttons', {
                duration: 1,
                x: -50,
                opacity: 0,
                delay: 0.9,
                ease: 'power3.out'
            });

            // Animate mobile mockup
            gsap.from('.mobile-mockup', {
                duration: 1.2,
                scale: 0.8,
                opacity: 0,
                delay: 0.6,
                ease: 'power3.out'
            });

            // Animate floating food elements
            gsap.from('.floating-food', {
                duration: 1.5,
                scale: 0,
                opacity: 0,
                delay: 1,
                stagger: 0.2,
                ease: 'back.out(1.7)'
            });

            // Animate webflow notice
            gsap.from('.webflow-notice', {
                duration: 1,
                x: 100,
                opacity: 0,
                delay: 2,
                ease: 'power3.out'
            });
        });

        // Continuous floating animations for food elements
        gsap.to('.food-1', {
            duration: 6,
            rotation: 360,
            y: "+=30",
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
        });

        gsap.to('.food-2', {
            duration: 8,
            rotation: -360,
            x: "+=20",
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
        });

        gsap.to('.food-3', {
            duration: 7,
            rotation: 360,
            x: "+=15",
            y: "+=20",
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
        });
        // Button hover animations
        const buttons = document.querySelectorAll('.register-btn, .register-restaurant-btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                gsap.to(button, {
                    duration: 0.3,
                    scale: 1.05,
                    y: -3,
                    ease: 'power2.out'
                });
            });

            button.addEventListener('mouseleave', () => {
                gsap.to(button, {
                    duration: 0.3,
                    scale: 1,
                    y: 0,
                    ease: 'power2.out'
                });
            });
        });

        // Restaurant card hover animations
        const restaurantCards = document.querySelectorAll('.restaurant-card');
        restaurantCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    duration: 0.3,
                    scale: 1.02,
                    y: -5,
                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                    ease: 'power2.out'
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    duration: 0.3,
                    scale: 1,
                    y: 0,
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                    ease: 'power2.out'
                });
            });
        });

        // Search bar focus animation
        const searchInput = document.querySelector('.search-bar input');
        searchInput.addEventListener('focus', () => {
            gsap.to('.search-bar', {
                duration: 0.3,
                scale: 1.02,
                boxShadow: '0 5px 15px rgba(255, 87, 34, 0.2)',
                ease: 'power2.out'
            });
        });

        searchInput.addEventListener('blur', () => {
            gsap.to('.search-bar', {
                duration: 0.3,
                scale: 1,
                boxShadow: 'none',
                ease: 'power2.out'
            });
        });

        // Category item hover animations
        const categoryItems = document.querySelectorAll('.category-item');
        categoryItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                gsap.to(item.querySelector('.category-icon'), {
                    duration: 0.3,
                    scale: 1.1,
                    rotation: 5,
                    ease: 'back.out(1.7)'
                });
            });

            item.addEventListener('mouseleave', () => {
                gsap.to(item.querySelector('.category-icon'), {
                    duration: 0.3,
                    scale: 1,
                    rotation: 0,
                    ease: 'back.out(1.7)'
                });
            });
        });

        // Parallax effect for mobile mockup
        document.addEventListener('mousemove', (e) => {
            const mockup = document.querySelector('.mobile-mockup');
            const rect = mockup.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (e.clientX - centerX) * 0.01;
            const deltaY = (e.clientY - centerY) * 0.01;
            
            gsap.to(mockup, {
                duration: 1,
                rotationY: deltaX,
                rotationX: -deltaY,
                ease: 'power2.out'
            });
        });

        // Scroll animations
        gsap.registerPlugin(ScrollTrigger);
        
        gsap.to('.webflow-notice', {
            scrollTrigger: {
                trigger: '.webflow-notice',
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.6,
            x: 0,
            opacity: 1,
            ease: 'power3.out'
        });