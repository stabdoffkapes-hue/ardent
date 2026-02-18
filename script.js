// Initialize Three.js scene for hero section
let scene, camera, renderer, particles;

function initThreeJS() {
    // Create scene
    scene = new THREE.Scene();
    
    // Create camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    
    // Create renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    
    // Add renderer to DOM
    const canvasContainer = document.getElementById('three-canvas');
    while (canvasContainer.firstChild) {
        canvasContainer.removeChild(canvasContainer.firstChild);
    }
    canvasContainer.appendChild(renderer.domElement);
    
    // Create particles
    const particleCount = 2000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        // Position particles in a sphere
        const radius = 5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i3 + 2] = radius * Math.cos(phi);
        
        // Random colors based on position
        colors[i3] = Math.abs(positions[i3]) / radius;
        colors[i3 + 1] = Math.abs(positions[i3 + 1]) / radius;
        colors[i3 + 2] = Math.abs(positions[i3 + 2]) / radius;
    }
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const material = new THREE.PointsMaterial({
        size: 0.02,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    particles = new THREE.Points(geometry, material);
    scene.add(particles);
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize);
    
    // Start animation
    animate();
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    
    if (particles) {
        particles.rotation.x += 0.001;
        particles.rotation.y += 0.002;
        
        // Animate particle positions
        const positions = particles.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            // Add some subtle movement to each particle
            positions[i] += (Math.random() - 0.5) * 0.001;
            positions[i + 1] += (Math.random() - 0.5) * 0.001;
            positions[i + 2] += (Math.random() - 0.5) * 0.001;
            
            // Keep particles within bounds
            const length = Math.sqrt(
                positions[i] * positions[i] +
                positions[i + 1] * positions[i + 1] +
                positions[i + 2] * positions[i + 2]
            );
            
            if (length > 5) {
                positions[i] *= 0.99;
                positions[i + 1] *= 0.99;
                positions[i + 2] *= 0.99;
            }
        }
        
        particles.geometry.attributes.position.needsUpdate = true;
    }
    
    renderer.render(scene, camera);
}

// Loading screen functionality
function initLoadingScreen() {
    // Simulate loading progress
    let progress = 0;
    const progressBar = document.querySelector('.loading-progress');
    
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            
            // Fade out loading screen and show main content
            setTimeout(() => {
                const loadingScreen = document.getElementById('loading-screen');
                const mainContent = document.getElementById('main-content');
                
                loadingScreen.style.opacity = '0';
                mainContent.style.opacity = '1';
                
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 300);
        }
        
        progressBar.style.width = `${progress}%`;
    }, 100 + Math.random() * 200);
}

// Navigation functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.nav-hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    // Handle scroll effect on navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
}

// Intersection Observer for animations
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Form submission handling
function initForms() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
    
    // Demo form submission
    const demoSubmitBtn = document.querySelector('.demo-submit-btn');
    if (demoSubmitBtn) {
        demoSubmitBtn.addEventListener('click', function() {
            const inputText = document.getElementById('input-text');
            if (inputText.value.trim() === '') {
                alert('Please enter a query to submit.');
                return;
            }
            
            // Show loading state
            const originalText = demoSubmitBtn.textContent;
            demoSubmitBtn.textContent = 'PROCESSING...';
            demoSubmitBtn.disabled = true;
            
            // Simulate processing
            setTimeout(() => {
                demoSubmitBtn.textContent = originalText;
                demoSubmitBtn.disabled = false;
                
                // Show result
                alert('Query processed successfully! Ardent 7 analyzed your input using its 4M token context window.');
            }, 2000);
        });
    }
}

// Initialize GSAP animations
function initGSAPAnimations() {
    // Animate title on page load
    gsap.from('.hero-title .title-line', {
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.5
    });
    
    // Animate context display
    gsap.from('.context-display', {
        duration: 1,
        scale: 0.5,
        opacity: 0,
        ease: 'back.out(1.7)',
        delay: 1
    });
    
    // Animate CTA button
    gsap.from('.cta-button', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power3.out',
        delay: 1.5
    });
    
    // Animate stats items
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.from('.stat-item', {
        scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 80%',
        },
        duration: 1,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out'
    });
    
    // Animate tech cards
    gsap.from('.tech-card', {
        scrollTrigger: {
            trigger: '.tech-grid',
            start: 'top 80%',
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out'
    });
    
    // Animate capability items
    gsap.from('.capability-item', {
        scrollTrigger: {
            trigger: '.capabilities-grid',
            start: 'top 80%',
        },
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize loading screen first
    initLoadingScreen();
    
    // After a short delay to let loading screen show, initialize other components
    setTimeout(() => {
        initThreeJS();
        initNavigation();
        initIntersectionObserver();
        initForms();
        initGSAPAnimations();
    }, 3500); // Slightly after loading completes
    
    // Add click event to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Scroll to capabilities section
            document.querySelector('#capabilities').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
});

// Additional utility functions

// Parallax effect for hero section
window.addEventListener('mousemove', (e) => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        heroContent.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    }
});

// Add mouse enter/leave effects to interactive elements
document.querySelectorAll('.cta-button, .tech-card, .capability-item, .demo-submit-btn, .contact-form button').forEach(el => {
    el.addEventListener('mouseenter', function() {
        this.style.transform = this.style.transform ? this.style.transform.replace(/translateY\(.*?\)/g, 'translateY(-5px)') : 'translateY(-5px)';
    });
    
    el.addEventListener('mouseleave', function() {
        this.style.transform = this.style.transform ? this.style.transform.replace(/translateY\(.*?\)/g, 'translateY(0px)') : 'translateY(0px)';
    });
});

// Update context counter animation
function animateContextCounter() {
    const contextValue = document.querySelector('.context-value');
    if (contextValue) {
        let current = 0;
        const target = 4000000;
        const duration = 2000;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            contextValue.textContent = Math.floor(current).toLocaleString();
        }, 16);
    }
}

// Run context counter animation when element is visible
const contextObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateContextCounter();
            contextObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const contextDisplay = document.querySelector('.context-display');
if (contextDisplay) {
    contextObserver.observe(contextDisplay);
}

// Add ripple effect to buttons
function addRippleEffect(button) {
    button.addEventListener('click', function(e) {
        // Remove existing ripples
        const existingRipples = this.querySelectorAll('.ripple');
        existingRipples.forEach(ripple => ripple.remove());
        
        // Create ripple element
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        
        // Position ripple
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        
        this.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// Apply ripple effect to all buttons
document.querySelectorAll('button, .cta-button, .demo-submit-btn, .contact-form button').forEach(button => {
    addRippleEffect(button);
});

// Add ripple effect styles dynamically
const rippleStyles = document.createElement('style');
rippleStyles.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyles);

// Add parallax scrolling effect to background elements
let scrollPosition = 0;
window.addEventListener('scroll', () => {
    scrollPosition = window.scrollY;
    
    // Apply parallax to hero overlay
    const heroOverlay = document.querySelector('.hero-overlay');
    if (heroOverlay) {
        heroOverlay.style.background = `radial-gradient(circle at center, transparent 0%, rgba(10, 10, 10, ${0.8 - Math.min(scrollPosition / 1000, 0.3)}) 70%)`;
    }
});

// Add color-changing effect to the rotating circles in the logo
function animateLogoCircles() {
    const logos = document.querySelectorAll('.logo-icon svg circle');
    if (logos.length > 0) {
        logos.forEach((circle, index) => {
            // Cycle through different colors
            const colors = ['#00f3ff', '#ff00c8', '#00ff9d', '#ffcc00'];
            const originalColor = colors[index % colors.length];
            
            // Create animation effect
            setInterval(() => {
                const hue = (Date.now() / 20) % 360;
                circle.style.stroke = `hsl(${hue}, 100%, 70%)`;
            }, 50);
        });
    }
}

// Run logo animation
animateLogoCircles();

// Add particle connection simulation
function simulateParticleConnections() {
    // This would normally connect particles that are close to each other
    // For performance reasons, we'll just add a subtle glow effect to particles
    const particlesContainer = document.querySelector('.neural-network');
    if (particlesContainer) {
        // Add glow effect to nodes
        const nodes = particlesContainer.querySelectorAll('.node');
        nodes.forEach((node, index) => {
            // Create a delayed glow effect
            setTimeout(() => {
                node.style.boxShadow = '0 0 20px currentColor, 0 0 30px currentColor';
            }, index * 200);
        });
    }
}

// Run particle connections simulation
simulateParticleConnections();

// Add dynamic background effect to technology section
function animateTechSectionBackground() {
    const techSection = document.querySelector('.technology-section');
    if (techSection) {
        // Create a subtle moving gradient effect
        let hue = 0;
        setInterval(() => {
            hue = (hue + 0.1) % 360;
            techSection.style.background = `linear-gradient(to bottom, hsl(${hue}, 10%, 10%), hsl(${(hue + 30) % 360}, 10%, 5%))`;
        }, 50);
    }
}

// Run tech section animation
// Note: Commenting out for performance, but keeping the function available
// animateTechSectionBackground();

// Add floating animation to capability items
function animateCapabilities() {
    const items = document.querySelectorAll('.capability-item');
    items.forEach((item, index) => {
        // Set random animation delays
        item.style.animationDelay = `${index * 0.1}s`;
        
        // Add floating effect
        setInterval(() => {
            const floatAmount = 5 + Math.sin(Date.now() / 1000 + index) * 3;
            item.style.transform = `translateY(${-floatAmount}px)`;
        }, 16);
    });
}

// Run capability animations
animateCapabilities();

// Add typing animation to hero description
function animateHeroDescription() {
    const description = document.querySelector('.context-description');
    if (description) {
        const originalText = description.textContent;
        description.textContent = '';
        
        let i = 0;
        const speed = 50;
        
        const typeWriter = () => {
            if (i < originalText.length) {
                description.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            }
        };
        
        // Start typing after a delay
        setTimeout(typeWriter, 1500);
    }
}

// Run hero description animation
animateHeroDescription();

// Add scroll-to-top functionality
function initScrollToTop() {
    const scrollTopBtn = document.createElement('div');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(45deg, #00f3ff, #ff00c8);
        color: #0a0a0a;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        font-weight: bold;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s, transform 0.3s;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0, 243, 255, 0.3);
    `;
    
    document.body.appendChild(scrollTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.style.opacity = '1';
        } else {
            scrollTopBtn.style.opacity = '0';
        }
    });
    
    // Scroll to top when clicked
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll to top button
initScrollToTop();

// Add dynamic favicon update
function updateFavicon() {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    
    // Draw a simple animated icon
    ctx.fillStyle = '#00f3ff';
    ctx.beginPath();
    ctx.arc(8, 8, 6, 0, Math.PI * 2);
    ctx.fill();
    
    const link = document.querySelector('link[rel="icon"]') || document.createElement('link');
    link.rel = 'icon';
    link.href = canvas.toDataURL('image/png');
    
    if (!document.querySelector('link[rel="icon"]')) {
        document.head.appendChild(link);
    }
}

// Update favicon
updateFavicon();

// Add audio visualization effect (simulated)
function simulateAudioVisualization() {
    const nodes = document.querySelectorAll('.node');
    if (nodes.length > 0) {
        setInterval(() => {
            nodes.forEach(node => {
                // Randomly adjust size to simulate audio visualization
                const scale = 1 + Math.random() * 0.5;
                node.style.transform = `scale(${scale})`;
                
                // Reset transform after animation frame
                setTimeout(() => {
                    node.style.transform = '';
                }, 100);
            });
        }, 200);
    }
}

// Run audio visualization
simulateAudioVisualization();

// Add color cycling to highlight elements
function cycleHighlightColors() {
    const highlights = document.querySelectorAll('.highlight');
    if (highlights.length > 0) {
        let hue = 0;
        setInterval(() => {
            hue = (hue + 1) % 360;
            highlights.forEach(highlight => {
                highlight.style.color = `hsl(${hue}, 100%, 70%)`;
                highlight.style.textShadow = `0 0 10px hsla(${hue}, 100%, 70%, 0.5)`;
            });
        }, 50);
    }
}

// Run highlight color cycling
cycleHighlightColors();

// Add final touches to make the site feel more alive
function addFinalTouches() {
    // Add subtle shake to the entire page occasionally
    setInterval(() => {
        if (Math.random() > 0.7) { // 30% chance every interval
            document.body.style.transform = 'translate(1px, 1px)';
            setTimeout(() => {
                document.body.style.transform = '';
            }, 50);
        }
    }, 5000);
    
    // Add subtle flicker to lights
    setInterval(() => {
        const lightElements = document.querySelectorAll('[style*="box-shadow"], [style*="text-shadow"]');
        lightElements.forEach(el => {
            if (Math.random() > 0.8) { // 20% chance
                const originalOpacity = el.style.opacity || 1;
                el.style.opacity = originalOpacity * 0.8;
                setTimeout(() => {
                    el.style.opacity = originalOpacity;
                }, 100);
            }
        });
    }, 1000);
}

// Add final touches
addFinalTouches();