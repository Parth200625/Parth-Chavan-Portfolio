/**
 * Main Portfolio Application Controller
 * Renders sections from PORTFOLIO_DATA, manages the Project Explorer,
 * Skill-to-Project Highlighting, Dynamic Duration, Modals, and Form Validation.
 */
(function (global) {
  'use strict';

  const DATA = global.PORTFOLIO_DATA;
  const ASSETS = global.PORTFOLIO_ASSETS;
  if (!DATA || !ASSETS) return;

  const state = {
    activeFilter: 'all',
    activeSkill: null,
    lastFocused: null
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  /**
   * Calculate dynamic duration from startYear / startMonth (1-indexed) to current date.
   */
  function calculateDuration(startYear, startMonth) {
    const now = new Date();
    const start = new Date(startYear, startMonth - 1, 1);

    if (now < start) {
      return 'Starts April 2026';
    }

    const totalMonths =
      (now.getFullYear() - startYear) * 12 + (now.getMonth() - (startMonth - 1)) + 1;
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    const parts = [];
    if (years > 0) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
    if (months > 0) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
    return parts.join(' ') || '1 mo';
  }

  /* --------------------------------------------------------------------------
     Hero, Stats & About Hydration
     -------------------------------------------------------------------------- */
  function hydrateHeroAndAbout() {
    const availabilityEl = document.getElementById('availability-text');
    const portraitEl = document.getElementById('hero-portrait');
    const footerYearEl = document.getElementById('footer-year');

    if (availabilityEl) availabilityEl.textContent = DATA.profile.availabilityStatus;
    if (portraitEl && ASSETS.profile.portrait) {
      portraitEl.src = ASSETS.profile.portrait.src;
      portraitEl.alt = ASSETS.profile.portrait.alt;
    }
    if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());

    const capList = document.getElementById('about-capabilities');
    if (capList) {
      capList.innerHTML = '';
      DATA.profile.aboutExperiences.forEach((item) => {
        capList.appendChild(el('li', '', item));
      });
    }
  }

  function renderStats() {
    const statsGrid = document.getElementById('stats-grid');
    if (!statsGrid) return;

    const soloCount = DATA.projects.filter((p) => p.teamType === 'Solo').length;
    const teamCount = DATA.projects.filter((p) => p.teamType === 'Team').length;

    const stats = [
      {
        value: String(DATA.projects.length),
        label: 'Featured Projects & Disciplines',
        note: 'Unity, Unreal Engine & Java Forge'
      },
      {
        value: '2',
        label: 'Core Game Engines',
        note: 'Unity & Unreal Engine'
      },
      {
        value: String(soloCount),
        label: 'Solo-Developed Games',
        note: 'Egg Rise & Kinda Hard'
      },
      {
        value: String(teamCount),
        label: 'Team-Developed Games',
        note: 'Tatya (5) & Memories (3)'
      }
    ];

    statsGrid.innerHTML = '';
    stats.forEach((s) => {
      const card = el('div', 'stat-card reveal');
      card.appendChild(el('div', 'stat-value', s.value));
      card.appendChild(el('div', 'stat-label', s.label));
      card.appendChild(el('div', 'stat-note', s.note));
      statsGrid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     Featured Projects & Explorer Rendering
     -------------------------------------------------------------------------- */
  function projectMatchesFilter(project, filter) {
    if (filter === 'all') return true;
    if (filter === 'Unity') return project.engine === 'Unity';
    if (filter === 'Unreal Engine') return project.engine === 'Unreal Engine';
    if (filter === 'Java') return project.engine.includes('Java');
    if (filter === 'Solo') return project.teamType === 'Solo';
    if (filter === 'Team') return project.teamType.includes('Team');
    return true;
  }

  function getSkillHighlightState(project) {
    if (!state.activeSkill) return 'neutral';
    return project.skillsUsed.includes(state.activeSkill.name) ? 'highlighted' : 'dimmed';
  }

  function renderFeaturedSpotlight(featured) {
    const slot = document.getElementById('featured-project-slot');
    if (!slot) return;
    slot.innerHTML = '';

    if (!featured || !projectMatchesFilter(featured, state.activeFilter)) {
      return;
    }

    const highlightState = getSkillHighlightState(featured);
    const card = el('article', 'featured-project-card');
    if (highlightState === 'highlighted') card.classList.add('is-highlighted');
    if (highlightState === 'dimmed') card.classList.add('is-dimmed');

    // Left: Media
    const mediaBox = el('div', 'project-media-box');
    const img = document.createElement('img');
    img.src = featured.media.cover.src;
    img.alt = featured.media.cover.alt;
    img.loading = 'lazy';
    mediaBox.appendChild(img);
    mediaBox.appendChild(
      el('span', 'media-corner-badge media-corner-badge--purple', featured.media.cover.label)
    );
    card.appendChild(mediaBox);

    // Right: Details
    const info = document.createElement('div');
    info.appendChild(el('p', 'project-kicker', featured.badge));
    info.appendChild(el('h3', 'project-title', featured.title));

    const metaRow = el('div', 'project-meta-row');
    [featured.engine, featured.genre, featured.teamSize].forEach((m) => {
      metaRow.appendChild(el('span', 'meta-tag', m));
    });
    info.appendChild(metaRow);

    const igdc = el('div', 'igdc-callouts', '★ Showcased at IGDC');
    info.appendChild(igdc);

    info.appendChild(el('p', 'project-desc', featured.overview));

    const contribList = el('ul', 'contrib-list');
    featured.contributions.slice(0, 4).forEach((item) => {
      contribList.appendChild(el('li', '', item));
    });
    info.appendChild(contribList);

    const actions = el('div', 'project-card-actions');
    const openBtn = el('button', 'btn btn-primary btn-sm', 'Explore Full Project Details');
    openBtn.type = 'button';
    openBtn.dataset.openProject = featured.id;
    actions.appendChild(openBtn);
    info.appendChild(actions);

    card.appendChild(info);
    slot.appendChild(card);
  }

  function renderProjectsGrid() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const featured = DATA.projects.find((p) => p.featured);
    renderFeaturedSpotlight(featured);

    grid.innerHTML = '';
    const remaining = DATA.projects.filter(
      (p) => !p.featured && projectMatchesFilter(p, state.activeFilter)
    );

    if (remaining.length === 0 && (!featured || !projectMatchesFilter(featured, state.activeFilter))) {
      grid.appendChild(el('p', 'about-lead', 'No projects match the selected filter.'));
      return;
    }

    remaining.forEach((project) => {
      const highlightState = getSkillHighlightState(project);
      const card = el('article', 'project-card');
      if (highlightState === 'highlighted') card.classList.add('is-highlighted');
      if (highlightState === 'dimmed') card.classList.add('is-dimmed');

      const mediaBox = el('div', 'project-media-box');
      const img = document.createElement('img');
      img.src = project.media.cover.src;
      img.alt = project.media.cover.alt;
      img.loading = 'lazy';
      mediaBox.appendChild(img);
      mediaBox.appendChild(el('span', 'media-corner-badge', project.media.cover.label));
      card.appendChild(mediaBox);

      const body = el('div', 'project-card-body');
      body.appendChild(el('p', 'project-kicker', project.badge));
      body.appendChild(el('h3', 'project-title', project.title));

      const metaRow = el('div', 'project-meta-row');
      [project.engine, project.genre, project.teamSize].forEach((m) => {
        metaRow.appendChild(el('span', 'meta-tag', m));
      });
      body.appendChild(metaRow);

      body.appendChild(el('p', 'project-desc', project.shortDescription));

      const roleLine = el('p', 'project-role-line');
      roleLine.appendChild(el('strong', '', 'Role: '));
      roleLine.appendChild(document.createTextNode(project.role));
      body.appendChild(roleLine);

      const contribList = el('ul', 'contrib-list');
      project.contributions.slice(0, 3).forEach((item) => {
        contribList.appendChild(el('li', '', item));
      });
      body.appendChild(contribList);

      const actions = el('div', 'project-card-actions');
      const openBtn = el('button', 'btn btn-primary btn-sm', 'Explore Project Details');
      openBtn.type = 'button';
      openBtn.dataset.openProject = project.id;
      actions.appendChild(openBtn);
      body.appendChild(actions);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     Minecraft Mod Development Modular Gallery
     -------------------------------------------------------------------------- */
  function renderMinecraftMods() {
    const grid = document.getElementById('mc-mods-grid');
    if (!grid) return;
    grid.innerHTML = '';

    DATA.minecraftMods.forEach((mod) => {
      const card = el('article', 'mc-mod-card reveal');

      const mediaBox = el('div', 'project-media-box');
      const img = document.createElement('img');
      img.src = mod.media.src;
      img.alt = mod.media.alt;
      img.loading = 'lazy';
      mediaBox.appendChild(img);
      mediaBox.appendChild(el('span', 'media-corner-badge', mod.media.label));
      card.appendChild(mediaBox);

      const body = el('div', 'mc-mod-body');
      body.appendChild(el('p', 'mc-mod-status', mod.status));
      body.appendChild(el('h3', '', mod.title));
      body.appendChild(el('p', '', mod.summary));

      const techRow = el('div', 'mc-mod-tech');
      mod.tech.forEach((t) => techRow.appendChild(el('span', '', t)));
      body.appendChild(techRow);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     Experience & Developer Timeline
     -------------------------------------------------------------------------- */
  function renderExperienceAndTimeline() {
    const expList = document.getElementById('experience-list');
    if (expList) {
      expList.innerHTML = '';

      DATA.experience.forEach((item) => {
        const card = el('article', 'exp-card reveal');
        const top = el('div', 'exp-card-top');

        const titleWrap = document.createElement('div');
        titleWrap.appendChild(el('p', 'exp-company', item.company));
        titleWrap.appendChild(el('h3', 'exp-role', item.position));
        top.appendChild(titleWrap);

        const durationText = item.isCurrent
          ? calculateDuration(item.startYear, item.startMonth)
          : item.statusLabel;
        top.appendChild(el('span', 'exp-duration-pill', durationText));
        card.appendChild(top);

        card.appendChild(el('p', 'exp-dates', `${item.startLabel} — ${item.statusLabel}`));

        const ul = el('ul', 'contrib-list');
        item.responsibilities.forEach((r) => ul.appendChild(el('li', '', r)));
        card.appendChild(ul);

        expList.appendChild(card);
      });

      if (DATA.optionalFreelance && DATA.optionalFreelance.enabled) {
        const freeCard = el('article', 'exp-card exp-card--editable reveal');
        freeCard.appendChild(el('p', 'exp-company', DATA.optionalFreelance.badge));
        freeCard.appendChild(el('h3', 'exp-role', DATA.optionalFreelance.title));
        freeCard.appendChild(el('p', 'exp-dates', DATA.optionalFreelance.datesPlaceholder));
        freeCard.appendChild(el('p', 'project-desc', DATA.optionalFreelance.summaryPlaceholder));
        expList.appendChild(freeCard);
      }
    }

    const timelineEl = document.getElementById('developer-timeline');
    if (timelineEl) {
      timelineEl.innerHTML = '';
      DATA.timeline.forEach((node) => {
        const li = el('li', 'timeline-node');
        li.appendChild(el('span', 'timeline-badge', `${node.category} · ${node.date}`));
        li.appendChild(el('h4', '', node.title));
        li.appendChild(el('p', '', node.description));
        timelineEl.appendChild(li);
      });
    }
  }

  /* --------------------------------------------------------------------------
     Interactive Technical Skills & Skill-to-Project Explorer
     -------------------------------------------------------------------------- */
  function updateInspector(skill, isLocked) {
    const titleEl = document.getElementById('inspector-title');
    const descEl = document.getElementById('inspector-desc');
    const projectsWrap = document.getElementById('inspector-projects');
    const jumpBtn = document.getElementById('inspector-jump-btn');
    if (!titleEl || !descEl || !projectsWrap) return;

    titleEl.textContent = skill.name + (isLocked ? ' (Active Filter)' : '');
    descEl.textContent = skill.description;

    projectsWrap.innerHTML = '';
    if (skill.projects.length === 0) {
      projectsWrap.appendChild(el('span', 'meta-tag', 'Foundational / Concept Knowledge'));
      if (jumpBtn) jumpBtn.hidden = true;
      return;
    }

    skill.projects.forEach((pid) => {
      const proj = DATA.projects.find((p) => p.id === pid);
      if (!proj) return;
      const chip = el('button', 'inspector-project-chip', proj.title);
      chip.type = 'button';
      chip.dataset.openProject = proj.id;
      projectsWrap.appendChild(chip);
    });

    if (jumpBtn) jumpBtn.hidden = !isLocked;
  }

  function setActiveSkill(skill) {
    const banner = document.getElementById('active-skill-banner');
    const bannerName = document.getElementById('active-skill-name');

    if (state.activeSkill && state.activeSkill.name === skill.name) {
      state.activeSkill = null;
      if (banner) banner.hidden = true;
    } else {
      state.activeSkill = skill;
      if (banner) banner.hidden = false;
      if (bannerName) bannerName.textContent = skill.name;
      // Ensure all projects are visible when filtering by skill
      state.activeFilter = 'all';
      document.querySelectorAll('.filter-pill').forEach((btn) => {
        const isAll = btn.dataset.filter === 'all';
        btn.classList.toggle('is-active', isAll);
        btn.setAttribute('aria-selected', String(isAll));
      });
    }

    document.querySelectorAll('.skill-btn').forEach((btn) => {
      const active = Boolean(state.activeSkill && btn.dataset.skillName === state.activeSkill.name);
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (state.activeSkill) {
      updateInspector(state.activeSkill, true);
    }
    renderProjectsGrid();
  }

  function renderSkills() {
    const container = document.getElementById('skills-categories');
    if (!container) return;
    container.innerHTML = '';

    DATA.skillCategories.forEach((cat) => {
      const group = el('div', 'skill-group-card reveal');
      group.appendChild(el('h3', 'skill-group-title', cat.name));

      const row = el('div', 'skill-buttons');
      cat.skills.forEach((skill) => {
        const btn = el('button', 'skill-btn', skill.name);
        btn.type = 'button';
        btn.dataset.skillName = skill.name;
        btn.setAttribute('aria-pressed', 'false');

        btn.addEventListener('mouseenter', () => {
          if (!state.activeSkill) updateInspector(skill, false);
        });
        btn.addEventListener('focus', () => {
          if (!state.activeSkill) updateInspector(skill, false);
        });
        btn.addEventListener('click', () => setActiveSkill(skill));

        row.appendChild(btn);
      });

      group.appendChild(row);
      container.appendChild(group);
    });

    const clearBtn = document.getElementById('clear-skill-filter');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (state.activeSkill) setActiveSkill(state.activeSkill);
      });
    }
  }

  /* --------------------------------------------------------------------------
     Education & Certifications
     -------------------------------------------------------------------------- */
  function renderCertifications() {
    const grid = document.getElementById('certs-grid');
    if (!grid) return;
    grid.innerHTML = '';

    DATA.certifications.forEach((cert) => {
      const card = el('article', 'cert-card reveal');

      const mediaBox = el('div', 'project-media-box');
      const img = document.createElement('img');
      img.src = cert.media.src;
      img.alt = cert.media.alt;
      img.loading = 'lazy';
      mediaBox.appendChild(img);
      mediaBox.appendChild(el('span', 'media-corner-badge', cert.media.label));
      card.appendChild(mediaBox);

      const body = el('div', 'cert-body');
      body.appendChild(el('p', 'cert-provider', cert.provider));
      body.appendChild(el('h3', '', cert.title));

      const btn = el('button', 'btn btn-ghost btn-sm', 'Preview Placeholder');
      btn.type = 'button';
      btn.style.marginTop = '12px';
      btn.addEventListener('click', () => openCertModal(cert));
      body.appendChild(btn);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     Contact Placeholders & Validated Form
     -------------------------------------------------------------------------- */
  function renderContact() {
    const wrap = document.getElementById('contact-placeholders');
    if (wrap) {
      wrap.innerHTML = '';
      const rows = [
        { label: 'Email', value: DATA.contact.emailPlaceholder, href: DATA.contact.emailHref },
        { label: 'LinkedIn', value: DATA.contact.linkedinPlaceholder, href: DATA.contact.linkedinUrl },
        { label: 'GitHub', value: DATA.contact.githubPlaceholder, href: DATA.contact.githubUrl },
        { label: 'Resume (PDF)', value: DATA.contact.resumePlaceholder, href: DATA.contact.resumeUrl }
      ];

      rows.forEach((r) => {
        const row = el('div', 'placeholder-link-row');
        const info = document.createElement('div');
        info.appendChild(el('span', 'placeholder-link-label', r.label));
        info.appendChild(el('span', 'placeholder-link-value', r.value));
        row.appendChild(info);

        if (r.href) {
          const link = el('a', 'btn btn-sm btn-secondary', 'Open');
          link.href = r.href;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          row.appendChild(link);
        } else {
          row.appendChild(el('span', 'meta-tag', 'Editable Slot'));
        }
        wrap.appendChild(row);
      });
    }

    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const message = form.elements.message.value.trim();
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        feedback.hidden = false;
        feedback.classList.remove('is-error', 'is-info');

        if (!name || !emailValid || message.length < 10) {
          feedback.classList.add('is-error');
          feedback.textContent =
            'Please enter your name, a valid email address, and a message of at least 10 characters.';
          return;
        }

        feedback.classList.add('is-info');
        feedback.textContent =
          `Validation passed for ${name} (${email}). Preview mode only — connect an email service or Formspree/EmailJS endpoint in js/modules/app.js before deploying live.`;
        form.reset();
      });
    }
  }

  /* --------------------------------------------------------------------------
     Modals (Project Explorer Detail & Certificate Preview)
     -------------------------------------------------------------------------- */
  function openProjectModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    const backdrop = document.getElementById('project-modal');
    const coverImg = document.getElementById('modal-cover-img');
    const body = document.getElementById('modal-project-body');
    const closeBtn = document.getElementById('project-modal-close');

    if (!project || !backdrop || !body || !coverImg) return;

    state.lastFocused = document.activeElement;
    coverImg.src = project.media.cover.src;
    coverImg.alt = project.media.cover.alt;

    body.innerHTML = '';
    body.appendChild(el('p', 'project-kicker', project.badge));
    const title = el('h2', 'project-title', project.title);
    title.id = 'modal-project-title';
    body.appendChild(title);

    // Meta Grid
    const metaGrid = el('dl', 'modal-meta-grid');
    [
      { label: 'Engine', value: project.engine },
      { label: 'Genre', value: project.genre },
      { label: 'Team Size', value: project.teamSize },
      { label: 'Role', value: project.role }
    ].forEach((m) => {
      const wrap = document.createElement('div');
      wrap.appendChild(el('dt', '', m.label));
      wrap.appendChild(el('dd', '', m.value));
      metaGrid.appendChild(wrap);
    });
    body.appendChild(metaGrid);

    // 1. Overview
    const overviewBlock = el('section', 'modal-block');
    overviewBlock.appendChild(el('h3', '', 'Game Overview'));
    overviewBlock.appendChild(el('p', 'project-desc', project.overview));
    body.appendChild(overviewBlock);

    // 2. Gameplay Mechanics
    if (project.mechanics && project.mechanics.length > 0) {
      const mechBlock = el('section', 'modal-block');
      mechBlock.appendChild(el('h3', '', 'Gameplay Mechanics'));
      const ul = el('ul', 'contrib-list');
      project.mechanics.forEach((m) => ul.appendChild(el('li', '', m)));
      mechBlock.appendChild(ul);
      body.appendChild(mechBlock);
    }

    // 3. Technical Contributions
    if (project.contributions && project.contributions.length > 0) {
      const contribBlock = el('section', 'modal-block');
      contribBlock.appendChild(el('h3', '', 'My Technical Contributions'));
      const ul = el('ul', 'contrib-list');
      project.contributions.forEach((c) => ul.appendChild(el('li', '', c)));
      contribBlock.appendChild(ul);
      body.appendChild(contribBlock);
    }

    // 4. Development Highlights
    if (project.highlights && project.highlights.length > 0) {
      const hiBlock = el('section', 'modal-block');
      hiBlock.appendChild(el('h3', '', 'Development Highlights'));
      const ul = el('ul', 'contrib-list');
      project.highlights.forEach((h) => ul.appendChild(el('li', '', h)));
      hiBlock.appendChild(ul);
      body.appendChild(hiBlock);
    }

    // 5. Screenshot Gallery Placeholders
    if (project.media.screenshots && project.media.screenshots.length > 0) {
      const galBlock = el('section', 'modal-block');
      galBlock.appendChild(el('h3', '', '[PROJECT GALLERY] & Screenshot Placeholders'));
      const gal = el('div', 'modal-gallery');
      project.media.screenshots.forEach((shot) => {
        const fig = el('figure', 'gallery-figure');
        const img = document.createElement('img');
        img.src = shot.src;
        img.alt = shot.alt;
        img.loading = 'lazy';
        fig.appendChild(img);
        fig.appendChild(el('figcaption', '', `${shot.label} — ${shot.caption}`));
        gal.appendChild(fig);
      });
      galBlock.appendChild(gal);
      body.appendChild(galBlock);
    }

    // 6. Gameplay Video Placeholder
    if (project.media.video) {
      const vidBlock = el('section', 'modal-block');
      vidBlock.appendChild(el('h3', '', `${project.media.video.label} Placeholder`));
      const vidBox = el('div', 'video-placeholder-box');
      if (project.media.video.videoSrc) {
        const video = document.createElement('video');
        video.controls = true;
        video.poster = project.media.video.poster;
        video.src = project.media.video.videoSrc;
        vidBox.appendChild(video);
      } else {
        const poster = document.createElement('img');
        poster.src = project.media.video.poster;
        poster.alt = project.media.video.caption;
        vidBox.appendChild(poster);
      }
      vidBlock.appendChild(vidBox);
      body.appendChild(vidBlock);
    }

    backdrop.hidden = false;
    document.body.classList.add('modal-open');
    if (closeBtn) closeBtn.focus();
  }

  function openCertModal(cert) {
    const backdrop = document.getElementById('cert-modal');
    const img = document.getElementById('cert-modal-img');
    const provider = document.getElementById('cert-modal-provider');
    const title = document.getElementById('cert-modal-title');
    const closeBtn = document.getElementById('cert-modal-close');
    if (!backdrop || !img || !provider || !title) return;

    state.lastFocused = document.activeElement;
    img.src = cert.media.src;
    img.alt = cert.media.alt;
    provider.textContent = cert.provider;
    title.textContent = cert.title;

    backdrop.hidden = false;
    document.body.classList.add('modal-open');
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    ['project-modal', 'cert-modal'].forEach((id) => {
      const m = document.getElementById(id);
      if (m) m.hidden = true;
    });
    document.body.classList.remove('modal-open');
    if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
      state.lastFocused.focus();
    }
  }

  // Expose helper for Developer Console Easter Egg
  global.openPortfolioProject = openProjectModal;

  /* --------------------------------------------------------------------------
     Navigation, Filters, Modals & Scroll Reveal Wiring
     -------------------------------------------------------------------------- */
  function initInteractions() {
    // Filter pills
    document.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeFilter = btn.dataset.filter || 'all';
        document.querySelectorAll('.filter-pill').forEach((b) => {
          const current = b === btn;
          b.classList.toggle('is-active', current);
          b.setAttribute('aria-selected', String(current));
        });
        renderProjectsGrid();
      });
    });

    // Global delegation for [data-open-project]
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-project]');
      if (trigger) {
        openProjectModal(trigger.dataset.openProject);
      }
    });

    // Modal close buttons & backdrop clicks
    ['project-modal', 'cert-modal'].forEach((id) => {
      const modal = document.getElementById(id);
      if (!modal) return;
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAllModals();
      });
    });

    const pClose = document.getElementById('project-modal-close');
    const cClose = document.getElementById('cert-modal-close');
    if (pClose) pClose.addEventListener('click', closeAllModals);
    if (cClose) cClose.addEventListener('click', closeAllModals);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });

    // Mobile nav toggle
    const navToggle = document.getElementById('nav-toggle');
    const primaryNav = document.getElementById('primary-nav');
    if (navToggle && primaryNav) {
      navToggle.addEventListener('click', () => {
        const open = primaryNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(open));
      });

      primaryNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          primaryNav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Sticky header scroll style
    const header = document.getElementById('site-header');
    if (header) {
      window.addEventListener(
        'scroll',
        () => {
          header.classList.toggle('is-scrolled', window.scrollY > 24);
        },
        { passive: true }
      );
    }

    // Active section indicator in navbar
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-nav]');
    if ('IntersectionObserver' in window && sections.length > 0) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.dataset.nav === id);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }

    // Scroll reveal observer
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length > 0) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((elNode) => revealObserver.observe(elNode));
    } else {
      reveals.forEach((elNode) => elNode.classList.add('is-visible'));
    }
  }

  // Boot
  hydrateHeroAndAbout();
  renderStats();
  renderProjectsGrid();
  renderMinecraftMods();
  renderExperienceAndTimeline();
  renderSkills();
  renderCertifications();
  renderContact();
  initInteractions();
})(window);

