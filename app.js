document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. THEME TOGGLER (DARK / LIGHT)
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'light';

  document.documentElement.setAttribute('data-theme', currentTheme);

  themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });


  // ==========================================
  // 2. STICKY HEADER & MOBILE HAMBURGER
  // ==========================================
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksList = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    highlightNavLink();
  });

  // Mobile menu toggle
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinksList.classList.toggle('active');
  });

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinksList.classList.remove('active');
    });
  });

  // Highlight navigation link on scroll
  const sections = document.querySelectorAll('section');
  function highlightNavLink() {
    let currentId = 'hero';
    const scrollPosition = window.scrollY + 150; // offset for nav height

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }


  // ==========================================
  // 3. PROGRAM CARD FILTER
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const programCards = document.querySelectorAll('.program-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active classes
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      programCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterVal === 'all' || cardCategory === filterVal) {
          card.style.display = 'flex';
          // Force reflow for fade animation
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transition = 'opacity 0.4s ease';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  // ==========================================
  // 4. IMPACT CALCULATOR SLIDER
  // ==========================================
  const slider = document.getElementById('impact-slider');
  const sliderValLabel = document.getElementById('slider-val');
  const calcHeadline = document.getElementById('calc-headline');
  const calcDescription = document.getElementById('calc-description');
  const presetBtns = document.querySelectorAll('.preset-btn');

  const impacts = [
    {
      min: 500,
      max: 1000,
      title: "1 Health & Hygiene Kit",
      desc: "Supplies ecological sanitary pads, washing bars, health guides, and basic physical diagnostic support for 1 adolescent girl."
    },
    {
      min: 1001,
      max: 2000,
      title: "1 Girl's Scholar Pack",
      desc: "Covers standard educational registration fees, books, drawing materials, uniform sets, and school transport support for 1 month."
    },
    {
      min: 2001,
      max: 4000,
      title: "Digital Skill Academy",
      desc: "Sponsors specialized computer workshop modules, software registrations, web design materials, and job placement assistance for 1 student."
    },
    {
      min: 4001,
      max: 7000,
      title: "Vocational Start-Up Kit",
      desc: "Funds a self-reliance startup asset (e.g. professional mechanical sewing machine, raw cotton fabrics, or cosmetic kit) enabling instant home income."
    },
    {
      min: 7001,
      max: 10000,
      title: "Village Health Clinic Drive",
      desc: "Sets up a centralized doctor consultation workspace for regular checkups and supports sanitary napkin dispenser installations in village schools."
    }
  ];

  function updateCalculator(amount) {
    sliderValLabel.textContent = `₹ ${amount.toLocaleString('en-IN')}`;
    
    // Find matching bracket
    const matched = impacts.find(imp => amount >= imp.min && amount <= imp.max);
    if (matched) {
      calcHeadline.textContent = matched.title;
      calcDescription.textContent = matched.desc;
    }
  }

  // Range Slider input listener
  slider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    updateCalculator(val);

    // Sync presets state (remove active state unless matches preset value)
    presetBtns.forEach(btn => {
      if (parseInt(btn.getAttribute('data-value')) === val) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  });

  // Preset button action listener
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const val = parseInt(btn.getAttribute('data-value'));
      slider.value = val;
      updateCalculator(val);
    });
  });


  // ==========================================
  // 5. TESTIMONIALS SLIDER / CAROUSEL
  // ==========================================
  const track = document.getElementById('carousel-track');
  const slides = Array.from(track.children);
  const nextBtn = document.getElementById('carousel-next');
  const prevBtn = document.getElementById('carousel-prev');
  const dotsContainer = document.getElementById('carousel-dots');

  let currentIndex = 0;
  let autoplayTimer;

  // Initialize dot controllers
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      moveToSlide(index);
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.children);

  function moveToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    
    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    // Update dots state
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  nextBtn.addEventListener('click', () => {
    moveToSlide(currentIndex + 1);
    resetAutoplay();
  });

  prevBtn.addEventListener('click', () => {
    moveToSlide(currentIndex - 1);
    resetAutoplay();
  });

  // Autoplay function
  function startAutoplay() {
    autoplayTimer = setInterval(() => {
      moveToSlide(currentIndex + 1);
    }, 6000); // changes every 6s
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  startAutoplay();

  // Pause autoplay on card hover
  const testimonialContainer = document.querySelector('.carousel-container');
  testimonialContainer.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
  testimonialContainer.addEventListener('mouseleave', startAutoplay);


  // ==========================================
  // 6. DONATION MODAL MANAGER (MULTI-STEP)
  // ==========================================
  const modal = document.getElementById('donation-modal');
  const modalClose = document.getElementById('modal-close');
  const openNavBtn = document.getElementById('donate-btn-nav');
  const openHeroBtn = document.getElementById('donate-btn-hero');
  const customDonationGroup = document.getElementById('custom-donation-group');
  const customAmountVal = document.getElementById('custom-amount-val');
  const donationPresets = document.querySelectorAll('.donation-preset');

  const step1 = document.getElementById('modal-step-1');
  const step2 = document.getElementById('modal-step-2');
  const step3 = document.getElementById('modal-step-3');

  const btnNextStep = document.getElementById('btn-next-step');
  const btnPrevStep = document.getElementById('btn-prev-step');
  const btnSubmitPayment = document.getElementById('btn-submit-payment');
  const btnCloseSuccess = document.getElementById('btn-close-success');

  const payBtns = document.querySelectorAll('.pay-btn');

  let selectedAmount = 1500;
  let selectedPaymentMethod = 'upi';

  // Toggle presets selection
  donationPresets.forEach(preset => {
    preset.addEventListener('click', () => {
      donationPresets.forEach(p => p.classList.remove('active'));
      preset.classList.add('active');

      const val = preset.getAttribute('data-val');
      if (val === 'other') {
        customDonationGroup.style.display = 'block';
        selectedAmount = 0; // wait for input
        customAmountVal.focus();
      } else {
        customDonationGroup.style.display = 'none';
        selectedAmount = parseInt(val);
      }
    });
  });

  // Toggle payment methods
  payBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      payBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedPaymentMethod = btn.getAttribute('data-method');
    });
  });

  // Modal display controllers
  function openModal() {
    modal.classList.add('active');
    resetModalFlow();
  }

  function closeModal() {
    modal.classList.remove('active');
  }

  function resetModalFlow() {
    step1.classList.add('active');
    step2.classList.remove('active');
    step3.classList.remove('active');
    
    // reset defaults
    donationPresets.forEach(p => p.classList.remove('active'));
    document.querySelector('.donation-preset[data-val="1500"]').classList.add('active');
    customDonationGroup.style.display = 'none';
    customAmountVal.value = '';
    selectedAmount = 1500;
    
    // reset form fields
    document.getElementById('donor-name').value = '';
    document.getElementById('donor-email').value = '';
  }

  openNavBtn.addEventListener('click', openModal);
  openHeroBtn.addEventListener('click', openModal);
  modalClose.addEventListener('click', closeModal);
  
  // Close modal when clicking outside box
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Step 1 -> Step 2
  btnNextStep.addEventListener('click', () => {
    // If other is chosen, validate custom input
    const isCustom = document.querySelector('.donation-preset[data-val="other"]').classList.contains('active');
    if (isCustom) {
      const customVal = parseInt(customAmountVal.value);
      if (isNaN(customVal) || customVal < 100) {
        showToast('Please enter a valid amount (minimum ₹100)', 'error');
        return;
      }
      selectedAmount = customVal;
    }

    step1.classList.remove('active');
    step2.classList.add('active');
  });

  // Step 2 -> Step 1
  btnPrevStep.addEventListener('click', () => {
    step2.classList.remove('active');
    step1.classList.add('active');
  });

  // Step 2 -> Step 3 (Submit Pay)
  btnSubmitPayment.addEventListener('click', () => {
    const name = document.getElementById('donor-name').value.trim();
    const email = document.getElementById('donor-email').value.trim();

    if (!name) {
      showToast('Please enter your full name', 'error');
      return;
    }
    if (!validateEmail(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    // Process Mock Payment
    btnSubmitPayment.textContent = 'Processing...';
    btnSubmitPayment.disabled = true;

    setTimeout(() => {
      btnSubmitPayment.textContent = 'Pay & Donate';
      btnSubmitPayment.disabled = false;
      
      step2.classList.remove('active');
      step3.classList.add('active');
      showToast(`Thank you! ₹${selectedAmount.toLocaleString('en-IN')} donation received successfully.`, 'success');
    }, 1500);
  });

  btnCloseSuccess.addEventListener('click', closeModal);


  // ==========================================
  // 7. FORM VALIDATION & TOAST CONTROLLER
  // ==========================================
  const volunteerForm = document.getElementById('volunteer-form');
  const newsletterForm = document.getElementById('newsletter-form');
  const toast = document.getElementById('toast-notif');
  const toastMsg = document.getElementById('toast-message');

  function showToast(message, type = 'success') {
    toastMsg.textContent = message;
    
    if (type === 'success') {
      toast.classList.add('success');
    } else {
      toast.classList.remove('success');
      // swap icon border-color/style if custom error styling preferred
    }

    toast.classList.add('active');

    setTimeout(() => {
      toast.classList.remove('active');
    }, 4000);
  }

  function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  }

  // Volunteer form submissions
  volunteerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('vol-name').value.trim();
    const email = document.getElementById('vol-email').value.trim();
    const interest = document.getElementById('vol-interest').value;
    const msg = document.getElementById('vol-message').value.trim();
    const agreement = document.getElementById('vol-agreement').checked;

    if (!name) {
      showToast('Please enter your name', 'error');
      return;
    }
    if (!validateEmail(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    if (!interest) {
      showToast('Please select your area of interest', 'error');
      return;
    }
    if (!msg) {
      showToast('Please write a brief statement about yourself', 'error');
      return;
    }
    if (!agreement) {
      showToast('Please accept the volunteer agreement terms', 'error');
      return;
    }

    // Success State
    const submitBtn = volunteerForm.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;

    setTimeout(() => {
      showToast(`Thank you, ${name}! Your volunteer application has been received.`, 'success');
      volunteerForm.reset();
      submitBtn.textContent = 'Submit Application';
      submitBtn.disabled = false;
    }, 1200);
  });

  // Newsletter Form Submissions
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailInput = document.getElementById('news-email');
    const email = emailInput.value.trim();

    if (!validateEmail(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    const submitBtn = newsletterForm.querySelector('button');
    submitBtn.textContent = '...';
    submitBtn.disabled = true;

    setTimeout(() => {
      showToast('Subscription successful! Welcome to She Can Newsletter.', 'success');
      emailInput.value = '';
      submitBtn.textContent = 'Join';
      submitBtn.disabled = false;
    }, 1000);
  });

  // FAQ Accordion dropdown interaction
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(i => i.classList.remove('active'));
      
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

});
