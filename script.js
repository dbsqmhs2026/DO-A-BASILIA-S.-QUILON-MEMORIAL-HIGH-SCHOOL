/**
 * ==============================================================================
 * assets (DBSQMHS) - WEBSITE SCRIPT
 * File: script.js
 * Function / Purpose:
 *   Naglalaman ng lahat ng interactive functionality ng website tulad ng:
 *   1. Single-Page Application (SPA) View Switching (walang page reload).
 *   2. Mobile Hamburger Menu Toggle (para sa mga cellphone at tablet).
 *   3. Poster Lightbox Modal (popup preview ng school announcement posters).
 *   4. Keyboard Accessibility (pagsara ng modal gamit ang Escape key).
 *   5. Dynamic localStorage overrides for Admin Dashboard (Welcome message, Header, Contact, About, Academics, Announcements, Gallery, Teachers).
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================================
  // SECTION 1: DOM ELEMENT REFERENCES
  // ============================================================================
  const navLinks = document.querySelectorAll('.nav-link');
  const pageViews = document.querySelectorAll('.page-view');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinksContainer = document.getElementById('navLinks');

  const posterModal = document.getElementById('posterModal');
  const closePosterModal = document.getElementById('closePosterModal');
  const modalPosterImg = document.getElementById('modalPosterImg');
  const posterTriggers = document.querySelectorAll('.poster-trigger');


  // ============================================================================
  // SECTION 2: MOBILE HAMBURGER MENU FUNCTIONALITY
  // ============================================================================
  if (mobileMenuBtn && navLinksContainer) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileMenuBtn.classList.toggle('active');
      navLinksContainer.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!navLinksContainer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenuBtn.classList.remove('active');
        navLinksContainer.classList.remove('open');
      }
    });
  }


  // ============================================================================
  // SECTION 3: MULTI-PAGE & IN-PAGE NAVIGATION SUPPORT
  // ============================================================================
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.classList.remove('active');
        navLinksContainer.classList.remove('open');
      }

      const targetViewId = link.getAttribute('data-target');
      const targetView = targetViewId ? document.getElementById(targetViewId) : null;

      if (targetView) {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        pageViews.forEach(v => v.classList.remove('active'));
        targetView.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });


  // ============================================================================
  // SECTION 4: ANNOUNCEMENT POSTER LIGHTBOX MODAL
  // ============================================================================
  function openPoster(imgSrc) {
    if (posterModal && modalPosterImg) {
      if (imgSrc) {
        modalPosterImg.src = imgSrc;
      }
      posterModal.classList.add('active');
    }
  }

  function closePoster() {
    if (posterModal) {
      posterModal.classList.remove('active');
    }
  }

  // Delegate listener for dynamically added posters
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.poster-trigger');
    if (trigger) {
      e.stopPropagation();
      const imgSrc = trigger.getAttribute('data-img');
      openPoster(imgSrc);
    }
  });

  if (closePosterModal) {
    closePosterModal.addEventListener('click', closePoster);
  }

  if (posterModal) {
    posterModal.addEventListener('click', (e) => {
      if (e.target === posterModal) {
        closePoster();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && posterModal.classList.contains('active')) {
        closePoster();
      }
    });
  }


  function isValidImg(url) {
    if (!url || typeof url !== 'string') return false;
    const t = url.trim();
    return t.startsWith('school/') || t.startsWith('data:image/') || t.startsWith('http://') || t.startsWith('https://');
  }

  // ============================================================================
  // SECTION 5: GALLERY IMAGE CAROUSEL / SLIDER
  // ============================================================================
  const galleryTrack = document.getElementById('galleryTrack');
  const galleryPrevBtn = document.getElementById('galleryPrevBtn');
  const galleryNextBtn = document.getElementById('galleryNextBtn');
  const galleryDotsContainer = document.getElementById('galleryDots');

  if (galleryTrack) {
    let customGallery = JSON.parse(localStorage.getItem('customGallery') || '[]');
    const hasOldGalleryItems = customGallery.some(item =>
      !item || !item.img ||
      item.img.includes('school_gate') ||
      item.img.includes('campus_grounds') ||
      item.img.includes('classroom_learning') ||
      (typeof item.caption === 'string' && (item.caption.includes('School Gate') || item.caption.includes('Campus Grounds') || item.caption.includes('Classroom Learning')))
    );
    const hasInvalidImages = customGallery.length === 0 || hasOldGalleryItems || customGallery.some(item => !item || !isValidImg(item.img));

    if (hasInvalidImages) {
      customGallery = [
        { img: "school/gallery_parade_excellence.jpg?v=20261126_gallery", caption: "A Celebration of Excellence - 207th Pili Town Fiesta Parade Competition" },
        { img: "school/gallery_himdayog_champion.jpg?v=20261126_gallery", caption: "Champion - Himdayog 2026 Municipal Inter-High School Dancing Competition" },
        { img: "school/gallery_sayaw_pagasa_champion.jpg?v=20261126_gallery", caption: "Champion - World AIDS Day 2026 Sayaw ng Pag-asa" },
        { img: "school/gallery_leadership_capacity_building.jpg?v=20261203_gallery", caption: "DBSQMHS Student Leaders Empowered Through Pili East District Leadership and Capacity Building Activity" },
        { img: "school/gallery_sports_festival_2026.jpg?v=20261203_gallery", caption: "Tierra and Vegel Crowned as DBSQMHS Mr. and Ms. Sports Festival 2026" },
        { img: "school/gallery_buwan_ng_wika_2026.jpg?v=20261203_gallery", caption: "Buwan ng Wika 2026 - Matagumpay na Naidaos sa DBSQMHS" },
        { img: "school/gallery_induction_2026.jpg?v=20261203_gallery", caption: "Prosperous and Successful DBSQMHS Conducted SPTA/HPTA/Academic Organization Induction 2026" }
      ];
      localStorage.setItem('customGallery', JSON.stringify(customGallery));
    }

    galleryTrack.innerHTML = '';
    customGallery.forEach((item, index) => {
      const slide = document.createElement('div');
      slide.className = 'gallery-slide';
      slide.innerHTML = `
        <div class="gallery-slide-bg" style="background-image: url('${item.img}');"></div>
        <img src="${item.img}" alt="${item.caption || 'Gallery Image'}" class="gallery-slide-img poster-trigger" data-img="${item.img}">
      `;
      galleryTrack.appendChild(slide);
    });

    if (galleryDotsContainer) {
      galleryDotsContainer.innerHTML = '';
      customGallery.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = `gallery-dot ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('data-slide', index);
        dot.setAttribute('aria-label', `Slide ${index + 1}`);
        dot.addEventListener('click', () => {
          currentIndex = index;
          updateCarousel();
        });
        galleryDotsContainer.appendChild(dot);
      });
    }

    let currentIndex = 0;
    const slides = galleryTrack.querySelectorAll('.gallery-slide');
    const dots = galleryDotsContainer ? galleryDotsContainer.querySelectorAll('.gallery-dot') : [];

    if (slides.length > 0) {
      galleryTrack.style.width = `${slides.length * 100}%`;
      slides.forEach(slide => {
        slide.style.width = `${100 / slides.length}%`;
        slide.style.flex = `0 0 ${100 / slides.length}%`;
      });
    }

    function updateCarousel() {
      if (slides.length === 0) return;
      if (currentIndex < 0) currentIndex = slides.length - 1;
      if (currentIndex >= slides.length) currentIndex = 0;

      const offset = currentIndex * (100 / slides.length);
      galleryTrack.style.transform = `translateX(-${offset}%)`;

      dots.forEach((dot, idx) => {
        if (idx === currentIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    if (galleryPrevBtn) {
      galleryPrevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIndex--;
        updateCarousel();
      });
    }

    if (galleryNextBtn) {
      galleryNextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIndex++;
        updateCarousel();
      });
    }

    let autoSlideInterval = setInterval(() => {
      currentIndex++;
      updateCarousel();
    }, 4500);

    const galleryCarouselContainer = document.getElementById('galleryCarousel');
    if (galleryCarouselContainer) {
      galleryCarouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
      });
      galleryCarouselContainer.addEventListener('mouseleave', () => {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(() => {
          currentIndex++;
          updateCarousel();
        }, 4500);
      });
    }
  }


  // ============================================================================
  // SECTION 6: LOCALSTORAGE ADMIN DATA INJECTION & OVERRIDES
  // ============================================================================

  // Clear stale localStorage cache for custom items to ensure school/ paths are always used
  ['customAnnouncements', 'customGallery', 'customTeachers', 'customAcademics', 'customBranding', 'customContactItems'].forEach(key => {
    localStorage.removeItem(key);
  });

  // Ensure default announcements and gallery exist in localStorage
  let announcements = JSON.parse(localStorage.getItem('customAnnouncements') || '[]');
  if (announcements.length === 0 || announcements.some(item => !item || !item.img || item.img.includes('school/'))) {
    announcements = [
      { img: "school/announcement_aral_tutors.jpg?v=20261126_new4", title: "Now Accepting Applications - ARAL Program Tutors 2026-2027" },
      { img: "school/announcement_journalism.jpg?v=20261126_new4", title: "Campus Journalism Blaze Liyab & ARAL Program Tutors" },
      { img: "school/announcement_induction.jpg?v=20261126_new4", title: "SPTA / HRPT / Academic Organization Induction Ceremony 2026" },
      { img: "school/announcement_convergence.jpg?v=20261126_new4", title: "Pili East District Learners' Convergence 2026" }
    ];
    localStorage.setItem('customAnnouncements', JSON.stringify(announcements));
  }

  let gallery = JSON.parse(localStorage.getItem('customGallery') || '[]');
  if (gallery.length === 0) {
    gallery = [
      { img: "school/gallery_parade_excellence.jpg?v=20261126_gallery", caption: "A Celebration of Excellence - 207th Pili Town Fiesta Parade Competition" },
      { img: "school/gallery_himdayog_champion.jpg?v=20261126_gallery", caption: "Champion - Himdayog 2026 Municipal Inter-High School Dancing Competition" },
      { img: "school/gallery_sayaw_pagasa_champion.jpg?v=20261126_gallery", caption: "Champion - World AIDS Day 2026 Sayaw ng Pag-asa" },
      { img: "school/gallery_leadership_capacity_building.jpg?v=20261203_gallery", caption: "DBSQMHS Student Leaders Empowered Through Pili East District Leadership and Capacity Building Activity" },
      { img: "school/gallery_sports_festival_2026.jpg?v=20261203_gallery", caption: "Tierra and Vegel Crowned as DBSQMHS Mr. and Ms. Sports Festival 2026" },
      { img: "school/gallery_buwan_ng_wika_2026.jpg?v=20261203_gallery", caption: "Buwan ng Wika 2026 - Matagumpay na Naidaos sa DBSQMHS" },
      { img: "school/gallery_induction_2026.jpg?v=20261203_gallery", caption: "Prosperous and Successful DBSQMHS Conducted SPTA/HPTA/Academic Organization Induction 2026" }
    ];
    localStorage.setItem('customGallery', JSON.stringify(gallery));
  }

  // Custom School Branding (Background & Logo)
  const savedBranding = JSON.parse(localStorage.getItem('customBranding') || '{}');
  if (savedBranding.bg) {
    const bgGates = document.querySelectorAll('.bg-gate');
    bgGates.forEach(img => img.src = savedBranding.bg);
  }
  if (savedBranding.logo) {
    const schoolLogos = document.querySelectorAll('.school-logo-overlap, .school-logo');
    schoolLogos.forEach(img => img.src = savedBranding.logo);
  }

  // 0. Custom Home Welcome Message
  let savedHomeWelcome = localStorage.getItem('customHomeWelcome');
  const savedWelcomeSize = localStorage.getItem('customHomeWelcomeSize');
  const welcomeDescBox = document.querySelector('.welcome-description-box p');

  const defaultWelcomeText = "Hello and Welcome! Welcome to our school website! Get to know our school, explore its activities, and check the latest announcements. Everything you need to know about our school is just one click away! Enjoy browsing!";

  if (!savedHomeWelcome || savedHomeWelcome.includes('<br>')) {
    savedHomeWelcome = defaultWelcomeText;
    localStorage.setItem('customHomeWelcome', savedHomeWelcome);
  }

  if (welcomeDescBox) {
    if (savedHomeWelcome) {
      welcomeDescBox.textContent = savedHomeWelcome.replace(/<br\s*[\/]?>/gi, ' ').replace(/\n/g, ' ');
    } else {
      welcomeDescBox.textContent = defaultWelcomeText;
    }
    if (savedWelcomeSize) {
      welcomeDescBox.style.fontSize = savedWelcomeSize;
    }
  }

  // 1. Custom Header / School Name
  const savedHeader = JSON.parse(localStorage.getItem('customHeader') || '{}');
  if (savedHeader.title1 || savedHeader.title2) {
    const titleParts1 = document.querySelectorAll('.title-part-1');
    const titleParts2 = document.querySelectorAll('.title-part-2');
    titleParts1.forEach(el => { if (savedHeader.title1) el.textContent = savedHeader.title1; });
    titleParts2.forEach(el => { if (savedHeader.title2) el.textContent = savedHeader.title2; });
  }
  if (savedHeader.titleSize) {
    const schoolMainNames = document.querySelectorAll('.school-main-name');
    schoolMainNames.forEach(el => el.style.fontSize = savedHeader.titleSize);
  }

  // 2. Custom Contact Info & Custom Contact Items
  const savedContact = JSON.parse(localStorage.getItem('customContact') || '{}');
  const contactCardsStack = document.querySelector('.contact-cards-stack');
  if (contactCardsStack) {
    let customContactItems = JSON.parse(localStorage.getItem('customContactItems') || '[]');
    if (customContactItems.length === 0) {
      customContactItems = [
        { icon: "fa-solid fa-location-dot", label: "School Address:", value: savedContact.address || "Bagong Sirang, Pili Camarines Sur", link: "" },
        { icon: "fa-solid fa-envelope", label: "Email:", value: savedContact.email || "309719@deped.gov.ph", link: `mailto:${savedContact.email || "309719@deped.gov.ph"}` },
        { icon: "fa-brands fa-facebook-f", label: "Facebook Page:", value: savedContact.fbName || "Doña Basilia S. Quilon Memorial High School - 309719", link: savedContact.fbUrl || "https://www.facebook.com/DBSQMHS309719" },
        { icon: "fa-solid fa-map-location-dot", label: "Google Maps Pin Location:", value: "View Location on Google Maps (Doña Basilia S. Quilon Memorial High School, Pili, Camarines Sur)", link: savedContact.mapUrl || "https://maps.app.goo.gl/rgnqPGazxbbNYccRA" }
      ];
      localStorage.setItem('customContactItems', JSON.stringify(customContactItems));
    } else {
      // Ensure map item exists
      if (!customContactItems.some(i => i.icon && i.icon.includes('map-location'))) {
        customContactItems.push({
          icon: "fa-solid fa-map-location-dot",
          label: "Google Maps Pin Location:",
          value: "View Location on Google Maps (Doña Basilia S. Quilon Memorial High School, Pili, Camarines Sur)",
          link: savedContact.mapUrl || "https://maps.app.goo.gl/rgnqPGazxbbNYccRA"
        });
        localStorage.setItem('customContactItems', JSON.stringify(customContactItems));
      } else {
        // Update map link if savedContact.mapUrl exists
        customContactItems.forEach(i => {
          if (i.icon && i.icon.includes('map-location') && savedContact.mapUrl) {
            i.link = savedContact.mapUrl;
          }
        });
      }
    }

    contactCardsStack.innerHTML = '';
    customContactItems.forEach(item => {
      const card = document.createElement('div');
      card.className = 'c-info-card';
      let valueHtml = '';
      if (item.link) {
        valueHtml = `<a href="${item.link}" ${item.link.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="c-link">${item.value}</a>`;
      } else {
        valueHtml = `<strong class="c-value">${item.value}</strong>`;
      }
      card.innerHTML = `
        <div class="c-card-icon ${item.icon.includes('facebook') ? 'fb-icon' : ''}"><i class="${item.icon}"></i></div>
        <div class="c-card-content">
          <span class="c-label">${item.label}</span>
          ${valueHtml}
        </div>
      `;
      contactCardsStack.appendChild(card);
    });
  }

  const contactMapLink = document.getElementById('contactMapLink');
  if (contactMapLink && savedContact.mapUrl) {
    contactMapLink.setAttribute('href', savedContact.mapUrl);
  }

  if (savedContact.contactSize) {
    const contactTexts = document.querySelectorAll('.c-card-content, .c-card-content span, .c-card-content a, .c-card-content strong');
    contactTexts.forEach(el => el.style.fontSize = savedContact.contactSize);
  }

  // 3. Custom About Us & History
  const savedAbout = JSON.parse(localStorage.getItem('customAbout') || '{}');
  const profileLead = document.querySelector('.profile-lead');
  if (profileLead && savedAbout.profile) profileLead.textContent = savedAbout.profile;

  const mvBlocks = document.querySelectorAll('.mv-block p');
  if (savedAbout.mission && mvBlocks.length > 0) {
    if (mvBlocks[0]) mvBlocks[0].textContent = savedAbout.mission;
  }
  if (savedAbout.vision && mvBlocks.length > 1) {
    if (mvBlocks[1]) mvBlocks[1].textContent = savedAbout.vision;
  }

  const historyContent = document.querySelector('.history-content-text');
  if (historyContent && savedAbout.history) {
    historyContent.innerHTML = `<p>${savedAbout.history.replace(/\n\n/g, '</p><p>')}</p>`;
  }

  const plainCoreValues = document.querySelector('.plain-core-values');
  if (plainCoreValues && savedAbout.coreValues) {
    const raw = savedAbout.coreValues;
    const items = raw.split('\n').map(l => l.trim()).filter(l => l.length > 0).map(l => `<p>${l}</p>`).join('');
    plainCoreValues.innerHTML = items;
  }

  if (savedAbout.aboutSize) {
    const aboutTexts = document.querySelectorAll('.profile-lead, .mv-block p, .history-content-text p, .plain-mission-paragraphs p, .plain-core-values p');
    aboutTexts.forEach(el => el.style.fontSize = savedAbout.aboutSize);
  }

  // 4. Custom Academics Content
  if (!localStorage.getItem('customAcademics')) {
    localStorage.setItem('customAcademics', JSON.stringify({
      shsCurr: "Tech Pro\nAcademics"
    }));
  } else {
    let ac = JSON.parse(localStorage.getItem('customAcademics') || '{}');
    if (ac.shsCurr && ac.shsCurr.includes('Technical-Vocational-Livelihood')) {
      ac.shsCurr = "Tech Pro\nAcademics";
      localStorage.setItem('customAcademics', JSON.stringify(ac));
    }
  }
  const savedAcademics = JSON.parse(localStorage.getItem('customAcademics') || '{}');
  const academicsIntroP = document.getElementById('academicsIntroP');
  if (academicsIntroP && savedAcademics.intro) academicsIntroP.textContent = savedAcademics.intro;

  const jhsTitle = document.getElementById('jhsTitle');
  if (jhsTitle && savedAcademics.jhsTitle) jhsTitle.textContent = savedAcademics.jhsTitle;

  const jhsBullets = document.getElementById('jhsBullets');
  if (jhsBullets && savedAcademics.jhsBullets) {
    let raw = savedAcademics.jhsBullets;
    if (!raw.includes('<li>')) {
      raw = raw.split('\n').map(l => l.trim()).filter(l => l.length > 0).map(l => `<li>${l}</li>`).join('');
    }
    jhsBullets.innerHTML = raw;
  }

  const jhsNote = document.getElementById('jhsNote');
  if (jhsNote && savedAcademics.jhs) jhsNote.textContent = savedAcademics.jhs;

  const shsTitle = document.getElementById('shsTitle');
  if (shsTitle && savedAcademics.shsTitle) shsTitle.textContent = savedAcademics.shsTitle;

  const shsBullets = document.getElementById('shsBullets');
  if (shsBullets && savedAcademics.shsBullets) {
    let raw = savedAcademics.shsBullets;
    if (!raw.includes('<li>')) {
      raw = raw.split('\n').map(l => l.trim()).filter(l => l.length > 0).map(l => `<li>${l}</li>`).join('');
    }
    shsBullets.innerHTML = raw;
  }

  const shsNote = document.getElementById('shsNote');
  if (shsNote && savedAcademics.shs) shsNote.textContent = savedAcademics.shs;

  const jhsImg = document.getElementById('jhsImg');
  if (jhsImg && savedAcademics.jhsImg) {
    jhsImg.src = savedAcademics.jhsImg;
    jhsImg.setAttribute('data-img', savedAcademics.jhsImg);
  }

  const shsImg = document.getElementById('shsImg');
  if (shsImg && savedAcademics.shsImg) {
    shsImg.src = savedAcademics.shsImg;
    shsImg.setAttribute('data-img', savedAcademics.shsImg);
  }

  const jhsCurriculumBullets = document.getElementById('jhsCurriculumBullets');
  if (jhsCurriculumBullets && savedAcademics.jhsCurr) {
    let raw = savedAcademics.jhsCurr;
    if (!raw.includes('<li>')) {
      raw = raw.split('\n').map(l => l.trim()).filter(l => l.length > 0).map(l => `<li>${l}</li>`).join('');
    }
    jhsCurriculumBullets.innerHTML = raw;
  }

  const shsCurriculumBullets = document.getElementById('shsCurriculumBullets');
  if (shsCurriculumBullets && savedAcademics.shsCurr) {
    let raw = savedAcademics.shsCurr;
    if (!raw.includes('<li>')) {
      raw = raw.split('\n').map(l => l.trim()).filter(l => l.length > 0).map(l => `<li>${l}</li>`).join('');
    }
    shsCurriculumBullets.innerHTML = raw;
  }

  if (savedAcademics.academicsSize) {
    const academicsTexts = document.querySelectorAll('.academics-intro-p, .academics-note, .academics-card p, .academics-card li');
    academicsTexts.forEach(el => el.style.fontSize = savedAcademics.academicsSize);
  }

  // 5. Custom Announcements
  const announcementsGrid = document.querySelector('.announcements-posters-grid');
  if (announcementsGrid) {
    if (!localStorage.getItem('customAnnouncements')) {
      const defaultAnnouncements = [
        { img: "school/announcement_aral_tutors.jpg?v=20261126_new4", title: "Now Accepting Applications - ARAL Program Tutors 2026-2027" },
        { img: "school/announcement_journalism.jpg?v=20261126_new4", title: "Campus Journalism Blaze Liyab & ARAL Program Tutors" },
        { img: "school/announcement_induction.jpg?v=20261126_new4", title: "SPTA / HRPT / Academic Organization Induction Ceremony 2026" },
        { img: "school/announcement_convergence.jpg?v=20261126_new4", title: "Pili East District Learners' Convergence 2026" }
      ];
      localStorage.setItem('customAnnouncements', JSON.stringify(defaultAnnouncements));
    }
    const customAnnouncements = JSON.parse(localStorage.getItem('customAnnouncements') || '[]');
    announcementsGrid.innerHTML = '';
    customAnnouncements.forEach(item => {
      const card = document.createElement('div');
      card.className = 'poster-card';
      card.innerHTML = `<img src="${item.img}" alt="${item.title}" class="poster-card-img poster-trigger" data-img="${item.img}">`;
      announcementsGrid.appendChild(card);
    });
  }

  // 7. Custom Teachers (Preserving exact correct positions, titles, and departments)
  const defaultTeachers = [
    { name: "LUZON, REYNAN F.", role: "Head Teacher III / School Head", dept: "admin", img: "school/faculty_reynan_luzon.jpg?v=20261201_v1" },
    { name: "ALARCON, RYAN D.", role: "Teacher III", dept: "jhs", img: "school/faculty_ryan_alarcon.jpg?v=20261130_v2" },
    { name: "ALBINO, EMIDA A.", role: "Teacher I", dept: "jhs", img: "school/faculty_emida_albino.jpg?v=20261130_v2" },
    { name: "AZAÑES, CHANTAL C.", role: "Teacher VI", dept: "jhs", img: "school/faculty_chantal_azanes.jpg?v=20261130_v2" },
    { name: "BABELONIA, RUFA MAE D.", role: "Teacher VI", dept: "jhs", img: "school/faculty_rufa_mae_babelonia.jpg?v=20261130_v2" },
    { name: "BORJA, MARLON O.", role: "Teacher VI", dept: "jhs", img: "school/faculty_marlon_borja.jpg?v=20261130_v2" },
    { name: "DASMARIÑAS, THEA T.", role: "Teacher III", dept: "jhs", img: "school/faculty_thea_dasmarinas.jpg?v=20261130_v2" },
    { name: "DINEROS, MILLANDRES JR. P.", role: "Teacher I", dept: "jhs", img: "school/faculty_millandres_dineros.jpg?v=20261202_v2" },
    { name: "ESPINA, SHARMIENE MAE P.", role: "Teacher VI", dept: "jhs", img: "school/faculty_sharmiene_mae_espina.jpg?v=20261130_v2" },
    { name: "ESPIÑA, JESSA C.", role: "Teacher I", dept: "jhs", img: "school/faculty_jessa_espina.jpg?v=20261130_v2" },
    { name: "HERRERO, HAZEL ANNE P.", role: "Teacher IV", dept: "jhs", img: "school/faculty_hazel_anne_herrero.jpg?v=20261130_v2" },
    { name: "JIMENEZ, APRILLE ROSE I.", role: "Teacher IV", dept: "jhs", img: "school/faculty_aprille_rose_jimenez.jpg?v=20261130_v2" },
    { name: "MARMOL, ELEANOR A.", role: "Teacher VI", dept: "jhs", img: "school/faculty_eleanor_marmol.jpg?v=20261130_v2" },
    { name: "MOJADO, CINDY L.", role: "Teacher VI", dept: "jhs", img: "school/faculty_cindy_mojado.jpg?v=20261130_v2" },
    { name: "MOJAR, EDITH ABEGAIL B.", role: "Teacher VI", dept: "jhs", img: "school/faculty_edith_abegail_mojar.jpg?v=20261130_v2" },
    { name: "NACARIO, KAREN D.", role: "Teacher VI", dept: "jhs", img: "school/faculty_karen_nacario.jpg?v=20261130_v2" },
    { name: "OLIVARES, JAN CARLO L.", role: "Teacher I", dept: "jhs", img: "school/faculty_jan_carlo_olivares.jpg?v=20261130_v2" },
    { name: "SAN ANDRES, BEVERLY G.", role: "Teacher VI", dept: "jhs", img: "school/faculty_beverly_san_andres.jpg?v=20261130_v2" },
    { name: "SOLOSA, JUNAVEL L.", role: "Teacher I", dept: "jhs", img: "school/faculty_junavel_solosa.jpg?v=20261130_v2" },
    { name: "VELARDE, CYRELL R.", role: "Teacher VI", dept: "jhs", img: "school/faculty_cyrell_velarde.jpg?v=20261130_v2" },
    { name: "VIÑAS, RAQUEL B.", role: "Teacher VI", dept: "jhs", img: "school/faculty_raquel_vinas.jpg?v=20261130_v2" },
    { name: "CABALQUINTO, CLARISSA M.", role: "Teacher II", dept: "shs", img: "school/faculty_clarissa_cabalquinto.jpg?v=20261130_v2" },
    { name: "CANCHELA, MARY JEAN A.", role: "Teacher I", dept: "shs", img: "school/faculty_mary_jean_canchela.jpg?v=20261201_v2" },
    { name: "CARANDANG, RAPHA-EL B.", role: "Teacher II", dept: "shs", img: "school/faculty_rapha_el_carandang.jpg?v=20261130_v2" },
    { name: "CONTANTE, RAZEL B.", role: "Teacher I", dept: "shs", img: "school/faculty_razel_contante.jpg?v=20261130_v2" },
    { name: "DELA TORRE, JELYN B.", role: "Teacher V", dept: "shs", img: "school/faculty_jelyn_dela_torre.jpg?v=20261130_v2" },
    { name: "ELQUIERO, MICKO A.", role: "Teacher I", dept: "shs", img: "school/faculty_micko_elquiero.jpg?v=20261130_v2" },
    { name: "MARASIGAN, ELVIE JOY D.", role: "Teacher I", dept: "shs", img: "school/faculty_elvie_joy_marasigan.jpg?v=20261130_v2" },
    { name: "MORADA, REYMAR R.", role: "Teacher I", dept: "shs", img: "school/faculty_reymar_morada.jpg?v=20261130_v2" },
    { name: "RAMIREZ, NERISSA B.", role: "Teacher I", dept: "shs", img: "school/faculty_nerissa_ramirez.jpg?v=20261130_v2" },
    { name: "RETRETA, JHONA B.", role: "Teacher II", dept: "shs", img: "school/faculty_jhona_retreta.jpg?v=20261201_v1" },
    { name: "VILLANO, FURIMAE V.", role: "Teacher IV", dept: "shs", img: "school/faculty_furimae_villano.jpg?v=20261201_v2" },
    { name: "HERNANDEZ, EMMANUEL V.", role: "Administrative Officer II", dept: "officer", img: "school/faculty_emmanuel_hernandez.jpg?v=20261201_v4" },
    { name: "STA. CLARA, ANA FATIMA A.", role: "School Counselor Associate I", dept: "officer", img: "school/faculty_ana_fatima_sta_clara.jpg?v=20261201_v3" }
  ];

  if (!localStorage.getItem('customTeachers') || localStorage.getItem('customTeachers').includes('DOÑA BASILIA S. QUILON MEMORIAL HIGH SCHOOL')) {
    localStorage.setItem('customTeachers', JSON.stringify(defaultTeachers));
  }

  const facultyGrids = document.querySelectorAll('.faculty-grid');
  const facultyHeadWrap = document.querySelector('.faculty-head-wrap');
  let customTeachers = JSON.parse(localStorage.getItem('customTeachers') || '[]');

  if (customTeachers.length > 0 && (facultyGrids.length > 0 || facultyHeadWrap)) {
    const isHeadEmpty = facultyHeadWrap && facultyHeadWrap.innerHTML.trim() === '';
    const areGridsEmpty = Array.from(facultyGrids).every(g => g.innerHTML.trim() === '');
    if (isHeadEmpty && areGridsEmpty) {
      if (facultyHeadWrap) facultyHeadWrap.innerHTML = '';
      facultyGrids.forEach(g => g.innerHTML = '');

      customTeachers.forEach(teacher => {
        const card = document.createElement('div');
        card.className = 'faculty-card';
        if (teacher.dept === 'admin') card.className += ' faculty-head-card';

        card.innerHTML = `
          <div class="faculty-photo-wrap">
            <img src="${teacher.img}" alt="${teacher.name}" class="faculty-photo poster-trigger" data-img="${teacher.img}">
          </div>
          <div class="faculty-info">
            <h4 class="faculty-name">${teacher.name}</h4>
            <p class="faculty-role">${teacher.role}</p>
          </div>
        `;

        if (teacher.dept === 'admin' && facultyHeadWrap) {
          facultyHeadWrap.appendChild(card);
        } else if (teacher.dept === 'jhs' && facultyGrids.length > 0) {
          facultyGrids[0].appendChild(card);
        } else if (teacher.dept === 'shs' && facultyGrids.length > 1) {
          facultyGrids[1].appendChild(card);
        } else if (teacher.dept === 'officer' && facultyGrids.length > 2) {
          facultyGrids[2].appendChild(card);
        } else if (facultyHeadWrap) {
          facultyHeadWrap.appendChild(card);
        }
      });
    }
  }

});
