/* 
  =========================================
  ResuCraft Main Orchestrator & Event Controller
  =========================================
*/

document.addEventListener('DOMContentLoaded', () => {
  const State = window.ResuState;
  const Templates = window.ResuTemplates;

  // DOM Elements - Navigation & Modes
  const appShell = document.getElementById('appShell');
  const btnModeResume = document.getElementById('btnModeResume');
  const btnModePortfolio = document.getElementById('btnModePortfolio');
  const paperCanvas = document.getElementById('paperCanvas');
  const portfolioCanvas = document.getElementById('portfolioCanvas');
  const previewStatusText = document.getElementById('previewStatusText');
  
  // DOM Elements - Theme controls
  const templateCards = document.querySelectorAll('.template-card');
  const colorDots = document.querySelectorAll('.color-dot');
  const selectFont = document.getElementById('selectFont');

  // DOM Elements - Forms Inputs
  const inputName = document.getElementById('inputName');
  const inputTitle = document.getElementById('inputTitle');
  const inputEmail = document.getElementById('inputEmail');
  const inputPhone = document.getElementById('inputPhone');
  const inputLocation = document.getElementById('inputLocation');
  const inputWebsite = document.getElementById('inputWebsite');
  const textareaAbout = document.getElementById('textareaAbout');

  // Dynamic containers
  const experienceContainer = document.getElementById('experienceContainer');
  const educationContainer = document.getElementById('educationContainer');
  const projectsContainer = document.getElementById('projectsContainer');
  const skillsCategoriesContainer = document.getElementById('skillsCategoriesContainer');
  const socialsContainer = document.getElementById('socialsContainer');

  // Addition buttons
  const btnAddExperience = document.getElementById('btnAddExperience');
  const btnAddEducation = document.getElementById('btnAddEducation');
  const btnAddProject = document.getElementById('btnAddProject');
  const btnAddSkillCategory = document.getElementById('btnAddSkillCategory');
  const btnAddSocial = document.getElementById('btnAddSocial');

  // Portability & Toolbar Buttons
  const btnExportJson = document.getElementById('btnExportJson');
  const importFile = document.getElementById('importFile');
  const btnResetData = document.getElementById('btnResetData');
  const btnDownloadPdf = document.getElementById('btnDownloadPdf');
  
  // Zoom Controls
  const btnZoomIn = document.getElementById('btnZoomIn');
  const btnZoomOut = document.getElementById('btnZoomOut');
  const zoomPercent = document.getElementById('zoomPercent');

  // Global Workspace Properties
  let currentZoom = 1.0;
  let activeViewMode = 'resume'; // resume | portfolio

  /* ========================================================
     1. DUAL-PATH RENDERING ENGINE
     ======================================================== */

  // PATH A: Rebuilds Canvas view only. High performance, triggered on keystrokes.
  function renderPreview() {
    if (activeViewMode === 'resume') {
      paperCanvas.innerHTML = Templates.renderResume(State.data);
      paperCanvas.style.display = 'block';
      portfolioCanvas.style.display = 'none';
      previewStatusText.textContent = "Live Rendering Resume";
    } else {
      portfolioCanvas.innerHTML = Templates.renderPortfolio(State.data);
      paperCanvas.style.display = 'none';
      portfolioCanvas.style.display = 'block';
      previewStatusText.textContent = "Live Rendering Portfolio Site";

      // Hook the PDF button inside portfolio hero
      const btnPortCta = document.getElementById('btnPortDownloadResume');
      if (btnPortCta) {
        btnPortCta.addEventListener('click', () => {
          triggerPdfPrint();
        });
      }
    }
  }

  // PATH B: Rebuilds the editor input fields. Run once on load or when adding/deleting structures.
  function renderEditor() {
    const data = State.data;

    // A. Personal Information inputs
    inputName.value = data.personal.name || '';
    inputTitle.value = data.personal.title || '';
    inputEmail.value = data.personal.email || '';
    inputPhone.value = data.personal.phone || '';
    inputLocation.value = data.personal.location || '';
    inputWebsite.value = data.personal.website || '';
    textareaAbout.value = data.personal.about || '';

    // B. Re-render dynamic list forms
    renderExperienceFields();
    renderEducationFields();
    renderProjectFields();
    renderSkillsCategoriesFields();
    renderSocialsFields();

    // C. Theme UI activation sync
    document.body.className = `theme-${data.theme.primary}`;
    colorDots.forEach(dot => {
      dot.classList.toggle('active', dot.dataset.theme === data.theme.primary);
    });

    templateCards.forEach(card => {
      card.classList.toggle('active', card.dataset.template === data.theme.template);
    });

    selectFont.value = data.theme.font || 'Outfit';
    document.documentElement.style.setProperty('--font-current', `var(--font-${data.theme.font.toLowerCase().replace(' ', '-')})`);
  }

  /* ========================================================
     2. DYNAMIC FIELD COMPONENT GENERATORS
     ======================================================== */

  // Work Experience Editor items
  function renderExperienceFields() {
    experienceContainer.innerHTML = '';
    State.data.experience.forEach((exp, idx) => {
      const card = document.createElement('div');
      card.className = 'entry-card';
      
      let highlightsInputs = '';
      exp.highlights.forEach((high, hIdx) => {
        highlightsInputs += `
          <div class="form-row m-t-1" style="align-items:center; gap:8px;">
            <input type="text" class="form-control exp-highlight-input" data-exp="${idx}" data-high="${hIdx}" value="${escapeHTML(high)}" placeholder="Achined X using Y resulting in a Z% improvement">
            <button class="btn-delete exp-highlight-delete" data-exp="${idx}" data-high="${hIdx}" title="Delete Highlight">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        `;
      });

      card.innerHTML = `
        <div class="entry-card-header">
          <span class="entry-card-title">Experience #${idx + 1}</span>
          <button class="btn-delete exp-delete" data-index="${idx}" title="Delete Experience">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
        
        <div class="form-row">
          <div class="control-group">
            <label>Company</label>
            <input type="text" class="form-control exp-company" data-index="${idx}" value="${escapeHTML(exp.company)}">
          </div>
          <div class="control-group">
            <label>Role</label>
            <input type="text" class="form-control exp-role" data-index="${idx}" value="${escapeHTML(exp.role)}">
          </div>
        </div>

        <div class="form-row">
          <div class="control-group">
            <label>Start Year</label>
            <input type="text" class="form-control exp-start" data-index="${idx}" value="${escapeHTML(exp.start)}">
          </div>
          <div class="control-group">
            <label>End Year</label>
            <input type="text" class="form-control exp-end" data-index="${idx}" value="${escapeHTML(exp.end || '')}" placeholder="Present">
          </div>
        </div>

        <div class="control-group m-t-1">
          <label>Bullet Highlights</label>
          ${highlightsInputs}
          <button class="btn btn-outline btn-full m-t-1 exp-add-highlight" data-index="${idx}" style="padding: 6px; font-size:0.75rem;">
            + Add Achievement Highlight
          </button>
        </div>
      `;
      experienceContainer.appendChild(card);
    });
  }

  // Education items builder
  function renderEducationFields() {
    educationContainer.innerHTML = '';
    State.data.education.forEach((edu, idx) => {
      const card = document.createElement('div');
      card.className = 'entry-card';
      card.innerHTML = `
        <div class="entry-card-header">
          <span class="entry-card-title">Education #${idx + 1}</span>
          <button class="btn-delete edu-delete" data-index="${idx}" title="Delete Degree">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>

        <div class="control-group">
          <label>Institution</label>
          <input type="text" class="form-control edu-inst" data-index="${idx}" value="${escapeHTML(edu.institution)}">
        </div>

        <div class="control-group">
          <label>Degree & Major</label>
          <input type="text" class="form-control edu-degree" data-index="${idx}" value="${escapeHTML(edu.degree)}">
        </div>

        <div class="form-row">
          <div class="control-group">
            <label>Start Year</label>
            <input type="text" class="form-control edu-start" data-index="${idx}" value="${escapeHTML(edu.start)}">
          </div>
          <div class="control-group">
            <label>Graduation Year</label>
            <input type="text" class="form-control edu-end" data-index="${idx}" value="${escapeHTML(edu.end)}">
          </div>
        </div>

        <div class="control-group">
          <label>Additional details</label>
          <input type="text" class="form-control edu-details" data-index="${idx}" value="${escapeHTML(edu.details)}" placeholder="GPA 3.9, Honors, course specialization">
        </div>
      `;
      educationContainer.appendChild(card);
    });
  }

  // Projects list builder
  function renderProjectFields() {
    projectsContainer.innerHTML = '';
    State.data.projects.forEach((proj, idx) => {
      const card = document.createElement('div');
      card.className = 'entry-card';

      // Project tags
      let tagsHTML = '';
      proj.tags.forEach((tag, tIdx) => {
        tagsHTML += `
          <span class="tag-badge">
            ${escapeHTML(tag)}
            <button class="tag-remove proj-tag-delete" data-proj="${idx}" data-tag="${tIdx}">×</button>
          </span>
        `;
      });

      card.innerHTML = `
        <div class="entry-card-header">
          <span class="entry-card-title">Project #${idx + 1}</span>
          <button class="btn-delete proj-delete" data-index="${idx}" title="Delete Project">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>

        <div class="form-row">
          <div class="control-group">
            <label>Title</label>
            <input type="text" class="form-control proj-title" data-index="${idx}" value="${escapeHTML(proj.title)}">
          </div>
          <div class="control-group">
            <label>Repository / Live URL</label>
            <input type="text" class="form-control proj-link" data-index="${idx}" value="${escapeHTML(proj.link)}" placeholder="github.com/alex/velo">
          </div>
        </div>

        <div class="control-group">
          <label>Short Description</label>
          <input type="text" class="form-control proj-desc" data-index="${idx}" value="${escapeHTML(proj.description)}">
        </div>

        <div class="control-group tag-input-wrapper">
          <label>Technologies Used</label>
          <div class="form-row" style="align-items:center; gap:8px;">
            <input type="text" class="form-control proj-tag-input" data-proj="${idx}" placeholder="Type React, Vite etc. and press Enter" onkeydown="if(event.key==='Enter') { event.preventDefault(); window.handleAddProjectTag(event); }">
          </div>
          <div class="tags-container">
            ${tagsHTML}
          </div>
        </div>
      `;
      projectsContainer.appendChild(card);
    });
  }

  // Helper attached to window for handling inline onkeydown
  window.handleAddProjectTag = (event) => {
    const input = event.target;
    const projIdx = parseInt(input.dataset.proj, 10);
    const value = input.value.trim();
    if (value) {
      State.addProjectTag(projIdx, value);
      input.value = '';
      renderProjectFields();
      renderPreview();
    }
  };

  // Skills Categories editor builder
  function renderSkillsCategoriesFields() {
    skillsCategoriesContainer.innerHTML = '';
    State.data.skills.forEach((skillCat, idx) => {
      const card = document.createElement('div');
      card.className = 'entry-card';

      // Items clouds
      let badgesHTML = '';
      skillCat.items.forEach((item, itemIdx) => {
        badgesHTML += `
          <span class="tag-badge">
            ${escapeHTML(item)}
            <button class="tag-remove skill-tag-delete" data-cat="${idx}" data-item="${itemIdx}">×</button>
          </span>
        `;
      });

      card.innerHTML = `
        <div class="entry-card-header">
          <span class="entry-card-title">Skills Category #${idx + 1}</span>
          <button class="btn-delete skill-cat-delete" data-index="${idx}" title="Delete Category">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>

        <div class="control-group">
          <label>Category Title</label>
          <input type="text" class="form-control skill-cat-name" data-index="${idx}" value="${escapeHTML(skillCat.category)}">
        </div>

        <div class="control-group tag-input-wrapper">
          <label>Skills Cloud List</label>
          <input type="text" class="form-control skill-tag-input" data-cat="${idx}" placeholder="Type Javascript and press Enter" onkeydown="if(event.key==='Enter') { event.preventDefault(); window.handleAddSkillTag(event); }">
          <div class="tags-container m-t-1">
            ${badgesHTML}
          </div>
        </div>
      `;
      skillsCategoriesContainer.appendChild(card);
    });
  }

  // Helper attached to window for handling inline skill tags additions
  window.handleAddSkillTag = (event) => {
    const input = event.target;
    const catIdx = parseInt(input.dataset.cat, 10);
    const value = input.value.trim();
    if (value) {
      State.addSkillTag(catIdx, value);
      input.value = '';
      renderSkillsCategoriesFields();
      renderPreview();
    }
  };

  // Social online profiles list
  function renderSocialsFields() {
    socialsContainer.innerHTML = '';
    State.data.socials.forEach((social, idx) => {
      const card = document.createElement('div');
      card.className = 'entry-card';
      card.innerHTML = `
        <div class="entry-card-header">
          <span class="entry-card-title">Online Profile #${idx + 1}</span>
          <button class="btn-delete social-delete" data-index="${idx}" title="Delete Profile">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>

        <div class="form-row">
          <div class="control-group">
            <label>Platform Name</label>
            <div class="custom-select-wrapper">
              <select class="form-control social-platform" data-index="${idx}">
                <option value="GitHub" ${social.platform === 'GitHub' ? 'selected' : ''}>GitHub</option>
                <option value="LinkedIn" ${social.platform === 'LinkedIn' ? 'selected' : ''}>LinkedIn</option>
                <option value="Twitter / X" ${social.platform === 'Twitter / X' ? 'selected' : ''}>Twitter / X</option>
                <option value="Portfolio link" ${social.platform === 'Portfolio link' ? 'selected' : ''}>Custom website</option>
              </select>
            </div>
          </div>
          <div class="control-group">
            <label>URL Path</label>
            <input type="text" class="form-control social-url" data-index="${idx}" value="${escapeHTML(social.url)}" placeholder="linkedin.com/in/alex">
          </div>
        </div>
      `;
      socialsContainer.appendChild(card);
    });
  }

  /* ========================================================
     3. EVENT INTERACTION BINDINGS
     ======================================================== */

  // A. Mode Toggling
  btnModeResume.addEventListener('click', () => {
    activeViewMode = 'resume';
    btnModeResume.classList.add('active');
    btnModePortfolio.classList.remove('active');
    renderPreview();
  });

  btnModePortfolio.addEventListener('click', () => {
    activeViewMode = 'portfolio';
    btnModePortfolio.classList.add('active');
    btnModeResume.classList.remove('active');
    renderPreview();
  });

  // B. Collapsible accordions controls
  const sectionTriggers = document.querySelectorAll('.section-trigger');
  sectionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const section = trigger.closest('.editor-section');
      const isAlreadyActive = section.classList.contains('active');
      
      // Close other active sections
      document.querySelectorAll('.editor-section').forEach(s => s.classList.remove('active'));
      
      if (!isAlreadyActive) {
        section.classList.add('active');
      }
    });
  });

  // C. Theme Template Cards selections
  templateCards.forEach(card => {
    card.addEventListener('click', () => {
      const template = card.dataset.template;
      State.updateTheme('template', template);
      templateCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      renderPreview();
    });
  });

  // D. Colors themes selections
  colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const theme = dot.dataset.theme;
      State.updateTheme('primary', theme);
      
      // Update page styles
      document.body.className = `theme-${theme}`;
      colorDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      renderPreview();
    });
  });

  // E. Typography font select updater
  selectFont.addEventListener('change', (e) => {
    const font = e.target.value;
    State.updateTheme('font', font);
    document.documentElement.style.setProperty('--font-current', `var(--font-${font.toLowerCase().replace(' ', '-')})`);
    renderPreview();
  });

  // F. Real-time personal inputs keystroke sync
  const personalBinds = [
    { el: inputName, key: 'name' },
    { el: inputTitle, key: 'title' },
    { el: inputEmail, key: 'email' },
    { el: inputPhone, key: 'phone' },
    { el: inputLocation, key: 'location' },
    { el: inputWebsite, key: 'website' },
    { el: textareaAbout, key: 'about' }
  ];

  personalBinds.forEach(bind => {
    bind.el.addEventListener('input', (e) => {
      State.updatePersonal(bind.key, e.target.value);
      renderPreview();
    });
  });

  /* ========================================================
     4. DELEGATED BINDINGS FOR DYNAMIC ARRAYS IN EDITOR
     ======================================================== */

  // A. Listening to keystrokes on experience items
  experienceContainer.addEventListener('input', (e) => {
    const target = e.target;
    const index = parseInt(target.dataset.index, 10);
    
    if (target.classList.contains('exp-company')) {
      State.updateExperience(index, 'company', target.value);
    } else if (target.classList.contains('exp-role')) {
      State.updateExperience(index, 'role', target.value);
    } else if (target.classList.contains('exp-start')) {
      State.updateExperience(index, 'start', target.value);
    } else if (target.classList.contains('exp-end')) {
      State.updateExperience(index, 'end', target.value);
    } else if (target.classList.contains('exp-highlight-input')) {
      const expIdx = parseInt(target.dataset.exp, 10);
      const highIdx = parseInt(target.dataset.high, 10);
      State.updateExperienceHighlight(expIdx, highIdx, target.value);
    }
    renderPreview();
  });

  // Adding work exp items
  btnAddExperience.addEventListener('click', () => {
    State.addExperience();
    renderExperienceFields();
    renderPreview();
    // Scroll to bottom of experience
    experienceContainer.lastElementChild.scrollIntoView({ behavior: 'smooth' });
  });

  // Deletions experience & highlights
  experienceContainer.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target) return;

    if (target.classList.contains('exp-delete')) {
      const idx = parseInt(target.dataset.index, 10);
      State.removeExperience(idx);
      renderExperienceFields();
      renderPreview();
    } else if (target.classList.contains('exp-highlight-delete')) {
      const expIdx = parseInt(target.dataset.exp, 10);
      const highIdx = parseInt(target.dataset.high, 10);
      State.removeExperienceHighlight(expIdx, highIdx);
      renderExperienceFields();
      renderPreview();
    } else if (target.classList.contains('exp-add-highlight')) {
      const expIdx = parseInt(target.dataset.index, 10);
      State.addExperienceHighlight(expIdx);
      renderExperienceFields();
      renderPreview();
    }
  });

  // B. Education inputs sync
  educationContainer.addEventListener('input', (e) => {
    const target = e.target;
    const index = parseInt(target.dataset.index, 10);

    if (target.classList.contains('edu-inst')) {
      State.updateEducation(index, 'institution', target.value);
    } else if (target.classList.contains('edu-degree')) {
      State.updateEducation(index, 'degree', target.value);
    } else if (target.classList.contains('edu-start')) {
      State.updateEducation(index, 'start', target.value);
    } else if (target.classList.contains('edu-end')) {
      State.updateEducation(index, 'end', target.value);
    } else if (target.classList.contains('edu-details')) {
      State.updateEducation(index, 'details', target.value);
    }
    renderPreview();
  });

  btnAddEducation.addEventListener('click', () => {
    State.addEducation();
    renderEducationFields();
    renderPreview();
  });

  educationContainer.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (target && target.classList.contains('edu-delete')) {
      const idx = parseInt(target.dataset.index, 10);
      State.removeEducation(idx);
      renderEducationFields();
      renderPreview();
    }
  });

  // C. Projects inputs sync
  projectsContainer.addEventListener('input', (e) => {
    const target = e.target;
    const index = parseInt(target.dataset.index, 10);

    if (target.classList.contains('proj-title')) {
      State.updateProject(index, 'title', target.value);
    } else if (target.classList.contains('proj-link')) {
      State.updateProject(index, 'link', target.value);
    } else if (target.classList.contains('proj-desc')) {
      State.updateProject(index, 'description', target.value);
    }
    renderPreview();
  });

  btnAddProject.addEventListener('click', () => {
    State.addProject();
    renderProjectFields();
    renderPreview();
  });

  projectsContainer.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target) return;

    if (target.classList.contains('proj-delete')) {
      const idx = parseInt(target.dataset.index, 10);
      State.removeProject(idx);
      renderProjectFields();
      renderPreview();
    } else if (target.classList.contains('proj-tag-delete')) {
      const projIdx = parseInt(target.dataset.proj, 10);
      const tagIdx = parseInt(target.dataset.tag, 10);
      State.removeProjectTag(projIdx, tagIdx);
      renderProjectFields();
      renderPreview();
    }
  });

  // D. Skills Categories inputs sync
  skillsCategoriesContainer.addEventListener('input', (e) => {
    const target = e.target;
    if (target.classList.contains('skill-cat-name')) {
      const idx = parseInt(target.dataset.index, 10);
      State.updateSkillCategory(idx, target.value);
      renderPreview();
    }
  });

  btnAddSkillCategory.addEventListener('click', () => {
    State.addSkillCategory();
    renderSkillsCategoriesFields();
    renderPreview();
  });

  skillsCategoriesContainer.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target) return;

    if (target.classList.contains('skill-cat-delete')) {
      const idx = parseInt(target.dataset.index, 10);
      State.removeSkillCategory(idx);
      renderSkillsCategoriesFields();
      renderPreview();
    } else if (target.classList.contains('skill-tag-delete')) {
      const catIdx = parseInt(target.dataset.cat, 10);
      const itemIdx = parseInt(target.dataset.item, 10);
      State.removeSkillTag(catIdx, itemIdx);
      renderSkillsCategoriesFields();
      renderPreview();
    }
  });

  // E. Socials online profiles sync
  socialsContainer.addEventListener('change', (e) => {
    const target = e.target;
    if (target.classList.contains('social-platform')) {
      const idx = parseInt(target.dataset.index, 10);
      State.updateSocial(idx, 'platform', target.value);
      renderPreview();
    }
  });

  socialsContainer.addEventListener('input', (e) => {
    const target = e.target;
    if (target.classList.contains('social-url')) {
      const idx = parseInt(target.dataset.index, 10);
      State.updateSocial(idx, 'url', target.value);
      renderPreview();
    }
  });

  btnAddSocial.addEventListener('click', () => {
    State.addSocial();
    renderSocialsFields();
    renderPreview();
  });

  socialsContainer.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (target && target.classList.contains('social-delete')) {
      const idx = parseInt(target.dataset.index, 10);
      State.removeSocial(idx);
      renderSocialsFields();
      renderPreview();
    }
  });

  /* ========================================================
     5. ZOOM VIEWPORT CONTROLLER
     ======================================================== */

  function applyZoom() {
    document.documentElement.style.setProperty('--zoom-scale', currentZoom);
    zoomPercent.textContent = `${Math.round(currentZoom * 100)}%`;
  }

  btnZoomIn.addEventListener('click', () => {
    if (currentZoom < 1.6) {
      currentZoom += 0.1;
      applyZoom();
    }
  });

  btnZoomOut.addEventListener('click', () => {
    if (currentZoom > 0.5) {
      currentZoom -= 0.1;
      applyZoom();
    }
  });

  // Optional: Auto zoom scale based on viewport size on startup
  function fitViewportWidth() {
    const viewportWidth = document.getElementById('canvasViewport').clientWidth;
    // Base standard paper width of 820px, apply margins
    const targetScale = Math.min(1.0, (viewportWidth - 80) / 820);
    currentZoom = Math.max(0.6, Math.floor(targetScale * 10) / 10);
    applyZoom();
  }
  
  // Fit once after page is stable
  setTimeout(fitViewportWidth, 300);
  window.addEventListener('resize', () => {
    if (activeViewMode === 'resume') {
      fitViewportWidth();
    }
  });

  /* ========================================================
     6. PORTABILITY (EXPORT / IMPORT JSON)
     ======================================================== */

  // JSON Export as download Blob
  btnExportJson.addEventListener('click', () => {
    const dataStr = JSON.stringify(State.data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `resucraft_${State.data.personal.name.toLowerCase().replace(' ', '_')}_cv.json`;
    document.body.appendChild(a);
    a.click();
    
    // cleanup
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 0);
  });

  // JSON Import reader
  importFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);
        
        // Basic schema verification
        if (importedData && importedData.personal && importedData.experience) {
          // Update State
          State.data = importedData;
          State.save();

          // Full UI rendering
          renderEditor();
          renderPreview();
          alert("ResuCraft state restored successfully!");
        } else {
          alert("Error: The selected file does not match a valid ResuCraft backup schema.");
        }
      } catch (err) {
        alert("Failed to parse JSON backup. Check if the file is corrupted.");
        console.error(err);
      }
    };
    reader.readAsText(file);
    // Reset file input value so same file can be imported again
    importFile.value = '';
  });

  // Reset to original mock data
  btnResetData.addEventListener('click', () => {
    if (confirm("Are you sure you want to reset the current resume? This will overwrite your current progress with default mock developer data.")) {
      State.loadMockData();
      renderEditor();
      renderPreview();
    }
  });

  /* ========================================================
     7. PRINT PDF COMPONENT WRAPPER
     ======================================================== */

  function triggerPdfPrint() {
    const originalMode = activeViewMode;
    
    // If in portfolio mode, switch back to resume to make sure PDF matches a real resume sheet!
    if (originalMode === 'portfolio') {
      activeViewMode = 'resume';
      renderPreview();
    }

    // Set scale to 1 temporarily to ensure print pixel layout matches exactly
    const oldZoom = currentZoom;
    currentZoom = 1.0;
    applyZoom();

    // Small delay to let browser re-flow styling sheets
    setTimeout(() => {
      window.print();
      
      // Restore previous zoom scale
      currentZoom = oldZoom;
      applyZoom();
      
      // Restore previous view mode
      if (originalMode === 'portfolio') {
        activeViewMode = 'portfolio';
        renderPreview();
      }
    }, 250);
  }

  btnDownloadPdf.addEventListener('click', triggerPdfPrint);

  /* ========================================================
     8. APP BOOTSTRAP INITIALIZATION
     ======================================================== */
  renderEditor();
  renderPreview();
});
