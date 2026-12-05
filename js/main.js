/* =========================================================
   Vihaan Construction — Executive Portfolio Interactions
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Drawer Navigation
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerLinks = document.querySelectorAll('.drawer-links a');

  const toggleDrawer = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => toggleDrawer(true));
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', () => toggleDrawer(false));
  drawerLinks.forEach((link) => link.addEventListener('click', () => toggleDrawer(false)));

  // 2. Save / Print Portfolio as PDF
  const printBtn = document.getElementById('printPortfolioBtn');
  const drawerPrintBtn = document.getElementById('drawerPrintBtn');
  const triggerPrintPdf = () => {
    toggleDrawer(false);
    setTimeout(() => window.print(), 150);
  };
  if (printBtn) printBtn.addEventListener('click', triggerPrintPdf);
  if (drawerPrintBtn) drawerPrintBtn.addEventListener('click', triggerPrintPdf);

  // 2b. Active Nav Link on Scroll
  const navLinks = document.querySelectorAll('.portfolio-nav a');
  const sections = document.querySelectorAll('main section[id]');
  const updateActiveNav = () => {
    let current = '';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // 3. Portfolio Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 3b. Product & Service Catalogue Tabs
  const catTabBtns = document.querySelectorAll('.cat-tab-btn');
  const catPanels = document.querySelectorAll('.cat-panel');

  catTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      catTabBtns.forEach((b) => b.classList.remove('active'));
      catPanels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');
    });
  });

  // 4. Project Case Study Modal
  const modalBackdrop = document.getElementById('projectModal');
  const modalImg = document.getElementById('modalImg');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalWhatsapp = document.getElementById('modalWhatsapp');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      const title = card.getAttribute('data-title');
      const category = card.getAttribute('data-category-label');
      const desc = card.getAttribute('data-desc');
      const img = card.getAttribute('data-img');
      const highlights = JSON.parse(card.getAttribute('data-highlights') || '[]');

      modalImg.src = img;
      modalImg.alt = title;
      modalCategory.textContent = category;
      modalTitle.textContent = title;
      modalDesc.textContent = desc;

      modalHighlights.innerHTML = highlights
        .map((item) => `<li><i class="fa-solid fa-circle-check"></i><span>${item}</span></li>`)
        .join('');

      const waText = encodeURIComponent(
        `Hi Vihaan Construction, I reviewed your portfolio case study "${title}" and would like a quotation for a similar project.`
      );
      modalWhatsapp.href = `https://api.whatsapp.com/send/?phone=917986375559&text=${waText}&type=phone_number&app_absent=0`;

      modalBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  // 5. Quote Form — WhatsApp & Email Actions
  const quoteForm = document.getElementById('quoteForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');

  const getFormValues = () => ({
    name: document.getElementById('clientName').value.trim(),
    phone: document.getElementById('clientPhone').value.trim(),
    service: document.getElementById('projectType').value,
    location: document.getElementById('projectLocation').value.trim(),
    message: document.getElementById('projectMessage').value.trim()
  });

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = getFormValues();
      const text = [
        'Hello Vihaan Construction,',
        'I reviewed your company portfolio and would like to request a quotation:',
        `• Name / Company: ${v.name}`,
        `• Phone: ${v.phone}`,
        `• Project Category: ${v.service}`,
        v.location ? `• Site Location: ${v.location}` : '',
        v.message ? `• Project Scope: ${v.message}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      const waUrl = `https://api.whatsapp.com/send/?phone=917986375559&text=${encodeURIComponent(text)}&type=phone_number&app_absent=0`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', () => {
      const v = getFormValues();
      if (!v.name || !v.phone) {
        quoteForm.reportValidity();
        return;
      }
      const subject = encodeURIComponent(`Portfolio Inquiry — ${v.service} (${v.name})`);
      const body = encodeURIComponent(
        `Hello Vihaan Construction,\n\nI reviewed your company portfolio and would like to request a quotation:\n\nName / Company: ${v.name}\nPhone: ${v.phone}\nProject Category: ${v.service}\nSite Location: ${v.location || 'N/A'}\nProject Scope: ${v.message || 'N/A'}\n\nThank you.`
      );
      window.location.href = `mailto:vihaanconstructions17@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
