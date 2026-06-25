document.addEventListener('DOMContentLoaded', () => {
  // --- Theme Toggle Setup ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const moonIcon = themeToggleBtn.querySelector('.icon-moon');
  const sunIcon = themeToggleBtn.querySelector('.icon-sun');
  const currentTheme = localStorage.getItem('theme');

  // Check saved theme or default to dark
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    moonIcon.style.display = 'none';
    sunIcon.style.display = 'block';
  } else {
    document.body.classList.remove('light-theme');
    moonIcon.style.display = 'block';
    sunIcon.style.display = 'none';
  }

  // Toggle Theme event handler
  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    
    if (isLight) {
      moonIcon.style.display = 'none';
      sunIcon.style.display = 'block';
      localStorage.setItem('theme', 'light');
    } else {
      moonIcon.style.display = 'block';
      sunIcon.style.display = 'none';
      localStorage.setItem('theme', 'dark');
    }
  });


  // --- Header Scrolled Effect ---
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.fade-in, .skill-card, .project-card, .timeline-item, .about-container, .contact-container');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        // If skill card is revealed, trigger the skill-progress bar animation
        if (entry.target.classList.contains('skill-card')) {
          const progress = entry.target.querySelector('.skill-progress');
          if (progress) {
            // Restore width from style setup
            progress.style.width = progress.getAttribute('style').split(':')[1].trim();
          }
        }
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    // Add default reveal style helper class if not already hero fade-ins
    if (!el.classList.contains('fade-in')) {
      el.classList.add('fade-in');
    }
    
    // For skill cards, temporarily override progress bar width to 0% to animate on scroll
    if (el.classList.contains('skill-card')) {
      const progress = el.querySelector('.skill-progress');
      if (progress) {
        const targetWidth = progress.style.width;
        progress.setAttribute('style', `width: ${targetWidth}`);
        progress.style.width = '0%';
      }
    }
    
    revealObserver.observe(el);
  });


  // --- Skills Category Filtering ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all and add to current
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'block';
          // Force layout recalculation and animate progress bars again
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
            const progress = card.querySelector('.skill-progress');
            if (progress) {
              progress.style.width = progress.getAttribute('style').split(':')[1].trim();
            }
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px) scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  // --- Contact Form Submission Handler ---
  const contactForm = document.getElementById('portfolio-contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Visual feedback - loading state
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
      formStatus.style.display = 'none';

      // Simulate API call/processing time
      setTimeout(() => {
        const name = document.getElementById('form-name').value;
        
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        
        // Show success status
        formStatus.textContent = `ありがとうございます、${name}様。メッセージは正常に送信されました！`;
        formStatus.className = 'form-status success';
        formStatus.style.display = 'block';
        
        // Reset form inputs
        contactForm.reset();
      }, 1500);
    });
  }
});
