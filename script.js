// Mobile Menu Toggle
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === "#") return;
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
      // Close mobile menu if open
      if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
    }
  });
});

// Web3Forms Integration with Enhanced UX
const contactForm = document.getElementById('recruiterForm');
const feedbackDiv = document.getElementById('formFeedback');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Show loading state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Clear previous feedback
    feedbackDiv.style.opacity = "0";
    
    // Get form data
    const formData = new FormData(contactForm);
    
    try {
      // Submit to Web3Forms API
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Success message
        feedbackDiv.innerHTML = `
          <i class="fas fa-check-circle"></i> 
          ✅ Message sent successfully! Your message has been delivered to Srinivasa's inbox. 
          He'll get back to you within 24 hours. Thank you for reaching out, recruiter!
        `;
        feedbackDiv.style.color = "#2ecc71";
        feedbackDiv.style.backgroundColor = "rgba(46, 204, 113, 0.1)";
        feedbackDiv.style.borderLeft = "4px solid #2ecc71";
        feedbackDiv.style.padding = "12px";
        feedbackDiv.style.borderRadius = "12px";
        feedbackDiv.style.opacity = "1";
        
        // Reset form
        contactForm.reset();
        
        // Auto hide after 6 seconds
        setTimeout(() => {
          feedbackDiv.style.opacity = "0";
        }, 6000);
      } else {
        throw new Error(data.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      feedbackDiv.innerHTML = `
        <i class="fas fa-exclamation-circle"></i> 
        ⚠️ Oops! There was an error sending your message. 
        Please email directly at srinureddyguduru@gmail.com or try again.
      `;
      feedbackDiv.style.color = "#f87171";
      feedbackDiv.style.backgroundColor = "rgba(248, 113, 113, 0.1)";
      feedbackDiv.style.borderLeft = "4px solid #f87171";
      feedbackDiv.style.padding = "12px";
      feedbackDiv.style.borderRadius = "12px";
      feedbackDiv.style.opacity = "1";
      
      setTimeout(() => {
        feedbackDiv.style.opacity = "0";
      }, 5000);
    } finally {
      // Restore button
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
    }
  });
}

// Add scroll animation for navbar background
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10, 14, 26, 0.98)';
    navbar.style.backdropFilter = 'blur(12px)';
  } else {
    navbar.style.background = 'rgba(10, 14, 26, 0.95)';
  }
});

// Intersection Observer for fade-in animations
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

// Add animation to sections
const animatedElements = document.querySelectorAll('.about-grid, .timeline-item, .project-card, .contact-wrapper');
animatedElements.forEach((el, index) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
  observer.observe(el);
});

// Optional: Add a simple console log for GitHub deployment confirmation
console.log('Portfolio loaded successfully! | Srinivasa Reddy Guduru - Software Engineer');