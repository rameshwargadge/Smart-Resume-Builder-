/* 
  =========================================
  ResuCraft HTML Rendering Templates
  =========================================
*/

// Secure helper to escape HTML inputs
function escapeHTML(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Global templates namespace
window.ResuTemplates = {
  
  // Standard SVG icons (embedded inline for speed and high-fidelity vector rendering)
  icons: {
    mail: `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    phone: `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
    pin: `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    globe: `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    link: `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,
    briefcase: `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
    graduation: `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path></svg>`,
    code: `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    github: `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
    linkedin: `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`
  },

  // Switcher mapping resume layouts
  renderResume(data) {
    const template = data.theme.template;
    if (template === 'elegant') {
      return this.renderElegant(data);
    } else if (template === 'minimal') {
      return this.renderMinimal(data);
    } else {
      return this.renderTech(data);
    }
  },

  // 1. Sleek Tech template builder
  renderTech(data) {
    const personal = data.personal;
    
    // Contact listings
    let contactHTML = '';
    if (personal.email) contactHTML += `<a href="mailto:${escapeHTML(personal.email)}" class="contact-item">${this.icons.mail} ${escapeHTML(personal.email)}</a>`;
    if (personal.phone) contactHTML += `<div class="contact-item">${this.icons.phone} ${escapeHTML(personal.phone)}</div>`;
    if (personal.location) contactHTML += `<div class="contact-item">${this.icons.pin} ${escapeHTML(personal.location)}</div>`;
    if (personal.website) contactHTML += `<a href="https://${escapeHTML(personal.website)}" target="_blank" class="contact-item">${this.icons.globe} ${escapeHTML(personal.website)}</a>`;
    
    // Social profile badges
    if (data.socials && data.socials.length > 0) {
      data.socials.forEach(social => {
        if (social.url) {
          const icon = social.platform.toLowerCase() === 'github' ? this.icons.github : 
                       social.platform.toLowerCase() === 'linkedin' ? this.icons.linkedin : this.icons.link;
          contactHTML += `<a href="https://${escapeHTML(social.url)}" target="_blank" class="contact-item">${icon} ${escapeHTML(social.platform)}</a>`;
        }
      });
    }

    // Skills layout
    let skillsHTML = '';
    if (data.skills && data.skills.length > 0) {
      data.skills.forEach(skillCat => {
        if (skillCat.items.length > 0) {
          skillsHTML += `
            <div class="skills-block">
              <h4 class="skill-category-title">${escapeHTML(skillCat.category)}</h4>
              <div class="skills-grid">
                ${skillCat.items.map(item => `<span class="skill-badge">${escapeHTML(item)}</span>`).join('')}
              </div>
            </div>
          `;
        }
      });
    }

    // Work Experience list
    let expHTML = '';
    if (data.experience && data.experience.length > 0) {
      data.experience.forEach(exp => {
        const bullets = exp.highlights.map(h => h.trim() ? `<li>${escapeHTML(h)}</li>` : '').join('');
        expHTML += `
          <div class="cv-item">
            <div class="cv-item-header">
              <div>
                <h4 class="cv-item-title">${escapeHTML(exp.role)}</h4>
                <div class="cv-item-subtitle">${escapeHTML(exp.company)}</div>
              </div>
              <span class="cv-item-date">${escapeHTML(exp.start)} — ${escapeHTML(exp.end || 'Present')}</span>
            </div>
            ${bullets ? `<ul class="cv-item-highlights">${bullets}</ul>` : ''}
          </div>
        `;
      });
    }

    // Projects list
    let projHTML = '';
    if (data.projects && data.projects.length > 0) {
      data.projects.forEach(proj => {
        projHTML += `
          <div class="cv-item">
            <div class="cv-item-header">
              <div>
                <h4 class="cv-item-title">${escapeHTML(proj.title)}</h4>
                ${proj.link ? `<a href="https://${escapeHTML(proj.link)}" target="_blank" class="cv-item-subtitle">${escapeHTML(proj.link)}</a>` : ''}
              </div>
            </div>
            <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:6px;">${escapeHTML(proj.description)}</p>
            ${proj.tags.length > 0 ? `
              <div class="skills-grid" style="margin-top:4px;">
                ${proj.tags.map(tag => `<span class="skill-badge" style="font-size:0.68rem; padding:2px 6px;">${escapeHTML(tag)}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        `;
      });
    }

    // Education list
    let eduHTML = '';
    if (data.education && data.education.length > 0) {
      data.education.forEach(edu => {
        eduHTML += `
          <div class="cv-item" style="margin-bottom:12px;">
            <div class="cv-item-header" style="margin-bottom:2px;">
              <div>
                <h4 class="cv-item-title">${escapeHTML(edu.degree)}</h4>
                <div class="cv-item-subtitle">${escapeHTML(edu.institution)}</div>
              </div>
              <span class="cv-item-date">${escapeHTML(edu.start)} — ${escapeHTML(edu.end)}</span>
            </div>
            ${edu.details ? `<p style="font-size:0.8rem; color:var(--text-muted);">${escapeHTML(edu.details)}</p>` : ''}
          </div>
        `;
      });
    }

    // Main structural assembly
    return `
      <div class="tech-layout">
        <!-- Header -->
        <header class="cv-header">
          <div class="cv-title-area">
            <div>
              <h2 class="cv-name">${escapeHTML(personal.name)}</h2>
              <div class="cv-title">${escapeHTML(personal.title)}</div>
            </div>
          </div>
          ${personal.about ? `<p class="cv-about">${escapeHTML(personal.about)}</p>` : ''}
        </header>

        <!-- Dynamic Body columns grid -->
        <div class="cv-body-grid">
          
          <!-- Left Column -->
          <div class="cv-left-col">
            <!-- Contacts -->
            <div class="cv-section">
              <h3 class="cv-section-title">Contact</h3>
              <div class="contact-list">
                ${contactHTML}
              </div>
            </div>

            <!-- Skills -->
            ${skillsHTML ? `
              <div class="cv-section">
                <h3 class="cv-section-title">Technical Skills</h3>
                <div class="skills-section">
                  ${skillsHTML}
                </div>
              </div>
            ` : ''}
          </div>

          <!-- Right Column -->
          <div class="cv-right-col">
            <!-- Experience -->
            ${expHTML ? `
              <div class="cv-section">
                <h3 class="cv-section-title">Work Experience</h3>
                <div class="cv-experience-list">
                  ${expHTML}
                </div>
              </div>
            ` : ''}

            <!-- Projects -->
            ${projHTML ? `
              <div class="cv-section">
                <h3 class="cv-section-title">Key Projects</h3>
                <div class="cv-projects-list">
                  ${projHTML}
                </div>
              </div>
            ` : ''}

            <!-- Education -->
            ${eduHTML ? `
              <div class="cv-section">
                <h3 class="cv-section-title">Education</h3>
                <div class="cv-education-list">
                  ${eduHTML}
                </div>
              </div>
            ` : ''}
          </div>

        </div>
      </div>
    `;
  },

  // 2. Executive Elegant template builder
  renderElegant(data) {
    const personal = data.personal;

    // Contact lists centered
    let contactsList = [];
    if (personal.email) contactsList.push(`<a href="mailto:${escapeHTML(personal.email)}" class="contact-item">${this.icons.mail} ${escapeHTML(personal.email)}</a>`);
    if (personal.phone) contactsList.push(`<div class="contact-item">${this.icons.phone} ${escapeHTML(personal.phone)}</div>`);
    if (personal.location) contactsList.push(`<div class="contact-item">${this.icons.pin} ${escapeHTML(personal.location)}</div>`);
    if (personal.website) contactsList.push(`<a href="https://${escapeHTML(personal.website)}" target="_blank" class="contact-item">${this.icons.globe} ${escapeHTML(personal.website)}</a>`);
    
    if (data.socials && data.socials.length > 0) {
      data.socials.forEach(social => {
        if (social.url) {
          const icon = social.platform.toLowerCase() === 'github' ? this.icons.github : 
                       social.platform.toLowerCase() === 'linkedin' ? this.icons.linkedin : this.icons.link;
          contactsList.push(`<a href="https://${escapeHTML(social.url)}" target="_blank" class="contact-item">${icon} ${escapeHTML(social.platform)}</a>`);
        }
      });
    }

    // Work Experience
    let expHTML = '';
    if (data.experience && data.experience.length > 0) {
      data.experience.forEach(exp => {
        const bullets = exp.highlights.map(h => h.trim() ? `<li>${escapeHTML(h)}</li>` : '').join('');
        expHTML += `
          <div class="cv-item">
            <div class="cv-item-header">
              <div class="cv-item-title-group">
                <span class="cv-item-title">${escapeHTML(exp.role)}</span>
                <span class="cv-item-subtitle">— ${escapeHTML(exp.company)}</span>
              </div>
              <span class="cv-item-date">${escapeHTML(exp.start)} — ${escapeHTML(exp.end || 'Present')}</span>
            </div>
            ${bullets ? `<ul class="cv-item-highlights">${bullets}</ul>` : ''}
          </div>
        `;
      });
    }

    // Projects
    let projHTML = '';
    if (data.projects && data.projects.length > 0) {
      data.projects.forEach(proj => {
        projHTML += `
          <div class="cv-item">
            <div class="cv-item-header">
              <div class="cv-item-title-group">
                <span class="cv-item-title">${escapeHTML(proj.title)}</span>
                ${proj.link ? `<a href="https://${escapeHTML(proj.link)}" target="_blank" class="cv-item-subtitle">— ${escapeHTML(proj.link)}</a>` : ''}
              </div>
            </div>
            <p style="font-size:0.82rem; color:var(--text-muted); font-family:var(--font-sans); line-height:1.4; margin-top:4px;">${escapeHTML(proj.description)}</p>
            ${proj.tags.length > 0 ? `
              <p style="font-size:0.75rem; color:var(--primary); font-family:var(--font-sans); font-weight:600; margin-top:4px;">Technologies: ${proj.tags.map(tag => escapeHTML(tag)).join(', ')}</p>
            ` : ''}
          </div>
        `;
      });
    }

    // Education
    let eduHTML = '';
    if (data.education && data.education.length > 0) {
      data.education.forEach(edu => {
        eduHTML += `
          <div class="cv-item">
            <div class="cv-item-header">
              <div class="cv-item-title-group">
                <span class="cv-item-title">${escapeHTML(edu.degree)}</span>
                <span class="cv-item-subtitle">— ${escapeHTML(edu.institution)}</span>
              </div>
              <span class="cv-item-date">${escapeHTML(edu.start)} — ${escapeHTML(edu.end)}</span>
            </div>
            ${edu.details ? `<p style="font-size:0.8rem; color:var(--text-muted); font-family:var(--font-sans); margin-top:4px;">${escapeHTML(edu.details)}</p>` : ''}
          </div>
        `;
      });
    }

    // Skills lists comma separated style
    let skillsHTML = '';
    if (data.skills && data.skills.length > 0) {
      data.skills.forEach(skillCat => {
        if (skillCat.items.length > 0) {
          skillsHTML += `
            <div class="skills-row">
              <div class="skill-category-title">${escapeHTML(skillCat.category)}:</div>
              <div class="skills-list-text">${escapeHTML(skillCat.items.join(', '))}</div>
            </div>
          `;
        }
      });
    }

    return `
      <div class="elegant-layout">
        <!-- Header centered -->
        <header class="cv-header">
          <h2 class="cv-name">${escapeHTML(personal.name)}</h2>
          <div class="cv-title">${escapeHTML(personal.title)}</div>
          <div class="contact-list">
            ${contactsList.join('')}
          </div>
          ${personal.about ? `<p class="cv-about">${escapeHTML(personal.about)}</p>` : ''}
        </header>

        <!-- Body sections single column -->
        <div class="cv-body-grid">
          
          <!-- Experience -->
          ${expHTML ? `
            <div class="cv-section">
              <h3 class="cv-section-title">Professional Experience</h3>
              <div>${expHTML}</div>
            </div>
          ` : ''}

          <!-- Projects -->
          ${projHTML ? `
            <div class="cv-section">
              <h3 class="cv-section-title">Selected Projects</h3>
              <div>${projHTML}</div>
            </div>
          ` : ''}

          <!-- Education -->
          ${eduHTML ? `
            <div class="cv-section">
              <h3 class="cv-section-title">Education</h3>
              <div>${eduHTML}</div>
            </div>
          ` : ''}

          <!-- Skills -->
          ${skillsHTML ? `
            <div class="cv-section">
              <h3 class="cv-section-title">Technical Expertise</h3>
              <div class="skills-section">
                ${skillsHTML}
              </div>
            </div>
          ` : ''}

        </div>
      </div>
    `;
  },

  // 3. Modern Minimal template builder
  renderMinimal(data) {
    const personal = data.personal;

    // Contact lists asymmetrical
    let contactHTML = '';
    if (personal.email) contactHTML += `<a href="mailto:${escapeHTML(personal.email)}" class="contact-item">${this.icons.mail} ${escapeHTML(personal.email)}</a>`;
    if (personal.phone) contactHTML += `<div class="contact-item">${this.icons.phone} ${escapeHTML(personal.phone)}</div>`;
    if (personal.location) contactHTML += `<div class="contact-item">${this.icons.pin} ${escapeHTML(personal.location)}</div>`;
    if (personal.website) contactHTML += `<a href="https://${escapeHTML(personal.website)}" target="_blank" class="contact-item">${this.icons.globe} ${escapeHTML(personal.website)}</a>`;
    
    if (data.socials && data.socials.length > 0) {
      data.socials.forEach(social => {
        if (social.url) {
          const icon = social.platform.toLowerCase() === 'github' ? this.icons.github : 
                       social.platform.toLowerCase() === 'linkedin' ? this.icons.linkedin : this.icons.link;
          contactHTML += `<a href="https://${escapeHTML(social.url)}" target="_blank" class="contact-item">${icon} ${escapeHTML(social.platform)}</a>`;
        }
      });
    }

    // Work Experience
    let expHTML = '';
    if (data.experience && data.experience.length > 0) {
      data.experience.forEach(exp => {
        const bullets = exp.highlights.map(h => h.trim() ? `<li>${escapeHTML(h)}</li>` : '').join('');
        expHTML += `
          <div class="cv-item">
            <div class="cv-item-header">
              <div class="cv-item-title-row">
                <span class="cv-item-title">${escapeHTML(exp.role)}</span>
                <span class="cv-item-date">${escapeHTML(exp.start)} — ${escapeHTML(exp.end || 'Present')}</span>
              </div>
              <span class="cv-item-subtitle">${escapeHTML(exp.company)}</span>
            </div>
            ${bullets ? `<ul class="cv-item-highlights">${bullets}</ul>` : ''}
          </div>
        `;
      });
    }

    // Projects
    let projHTML = '';
    if (data.projects && data.projects.length > 0) {
      data.projects.forEach(proj => {
        projHTML += `
          <div class="cv-item">
            <div class="cv-item-header">
              <div class="cv-item-title-row">
                <span class="cv-item-title">${escapeHTML(proj.title)}</span>
                <span class="cv-item-date">${proj.link ? escapeHTML(proj.link) : ''}</span>
              </div>
            </div>
            <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:6px;">${escapeHTML(proj.description)}</p>
            ${proj.tags.length > 0 ? `
              <div class="skills-grid">
                ${proj.tags.map(tag => `<span class="skill-badge">${escapeHTML(tag)}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        `;
      });
    }

    // Education
    let eduHTML = '';
    if (data.education && data.education.length > 0) {
      data.education.forEach(edu => {
        eduHTML += `
          <div class="cv-item">
            <div class="cv-item-header">
              <div class="cv-item-title-row">
                <span class="cv-item-title">${escapeHTML(edu.degree)}</span>
                <span class="cv-item-date">${escapeHTML(edu.start)} — ${escapeHTML(edu.end)}</span>
              </div>
              <span class="cv-item-subtitle">${escapeHTML(edu.institution)}</span>
            </div>
            ${edu.details ? `<p style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">${escapeHTML(edu.details)}</p>` : ''}
          </div>
        `;
      });
    }

    // Skills
    let skillsHTML = '';
    if (data.skills && data.skills.length > 0) {
      data.skills.forEach(skillCat => {
        if (skillCat.items.length > 0) {
          skillsHTML += `
            <div class="skills-row">
              <span class="skill-category-title">${escapeHTML(skillCat.category)}</span>
              <div class="skills-grid">
                ${skillCat.items.map(item => `<span class="skill-badge">${escapeHTML(item)}</span>`).join('')}
              </div>
            </div>
          `;
        }
      });
    }

    return `
      <div class="minimal-layout">
        <!-- Header Grid -->
        <header class="cv-header">
          <div>
            <h2 class="cv-name">${escapeHTML(personal.name)}</h2>
            <div class="cv-title">${escapeHTML(personal.title)}</div>
          </div>
          <div class="contact-list">
            ${contactHTML}
          </div>
          ${personal.about ? `<p class="cv-about">${escapeHTML(personal.about)}</p>` : ''}
        </header>

        <!-- Sections as grid block structures -->
        <div class="cv-body-grid">
          
          <!-- Experience -->
          ${expHTML ? `
            <div class="cv-section">
              <h3 class="cv-section-title">Experience</h3>
              <div class="cv-section-content">${expHTML}</div>
            </div>
          ` : ''}

          <!-- Projects -->
          ${projHTML ? `
            <div class="cv-section">
              <h3 class="cv-section-title">Projects</h3>
              <div class="cv-section-content">${projHTML}</div>
            </div>
          ` : ''}

          <!-- Education -->
          ${eduHTML ? `
            <div class="cv-section">
              <h3 class="cv-section-title">Education</h3>
              <div class="cv-section-content">${eduHTML}</div>
            </div>
          ` : ''}

          <!-- Skills -->
          ${skillsHTML ? `
            <div class="cv-section">
              <h3 class="cv-section-title">Skills</h3>
              <div class="cv-section-content skills-section">${skillsHTML}</div>
            </div>
          ` : ''}

        </div>
      </div>
    `;
  },

  // 4. Interactive Portfolio View Mode Builder
  renderPortfolio(data) {
    const personal = data.personal;

    // Social icons list
    let socialIconsHTML = '';
    if (data.socials && data.socials.length > 0) {
      data.socials.forEach(social => {
        if (social.url) {
          const icon = social.platform.toLowerCase() === 'github' ? this.icons.github : 
                       social.platform.toLowerCase() === 'linkedin' ? this.icons.linkedin : this.icons.link;
          socialIconsHTML += `
            <a href="https://${escapeHTML(social.url)}" target="_blank" class="port-social-icon" title="${escapeHTML(social.platform)}">
              ${icon}
            </a>
          `;
        }
      });
    }

    // Skills grid cards
    let skillsCardsHTML = '';
    if (data.skills && data.skills.length > 0) {
      data.skills.forEach(skillCat => {
        if (skillCat.items.length > 0) {
          skillsCardsHTML += `
            <div class="port-skill-category-card">
              <h3>${escapeHTML(skillCat.category)}</h3>
              <div class="port-skills-cloud">
                ${skillCat.items.map(item => `<span class="port-skill-tag">${escapeHTML(item)}</span>`).join('')}
              </div>
            </div>
          `;
        }
      });
    }

    // Work timeline items
    let timelineHTML = '';
    if (data.experience && data.experience.length > 0) {
      data.experience.forEach(exp => {
        const highlights = exp.highlights.map(h => h.trim() ? `<li>${escapeHTML(h)}</li>` : '').join('');
        timelineHTML += `
          <div class="port-timeline-item">
            <div class="port-timeline-node"></div>
            <div class="port-timeline-header">
              <div class="port-timeline-title">
                <h3>${escapeHTML(exp.role)}</h3>
                <p>${escapeHTML(exp.company)}</p>
              </div>
              <span class="port-timeline-date">${escapeHTML(exp.start)} — ${escapeHTML(exp.end || 'Present')}</span>
            </div>
            ${highlights ? `<ul class="port-timeline-highlights">${highlights}</ul>` : ''}
          </div>
        `;
      });
    }

    // Project grid cards
    let projectsGridHTML = '';
    if (data.projects && data.projects.length > 0) {
      data.projects.forEach(proj => {
        projectsGridHTML += `
          <div class="port-project-card">
            <div class="port-project-body">
              <div class="port-project-header">
                <h3>${escapeHTML(proj.title)}</h3>
                ${proj.link ? `
                  <div class="port-project-links">
                    <a href="https://${escapeHTML(proj.link)}" target="_blank" class="port-project-link" title="Open Project Link">
                      ${this.icons.globe}
                    </a>
                  </div>
                ` : ''}
              </div>
              <p class="port-project-desc">${escapeHTML(proj.description)}</p>
              ${proj.tags.length > 0 ? `
                <div class="port-project-tags">
                  ${proj.tags.map(tag => `<span class="port-project-tag">${escapeHTML(tag)}</span>`).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        `;
      });
    }

    // Education cards (injected next to contact form / side by side)
    let eduCardsHTML = '';
    if (data.education && data.education.length > 0) {
      data.education.forEach(edu => {
        eduCardsHTML += `
          <div class="port-contact-card" style="align-items:flex-start;">
            <div class="port-contact-card-icon" style="margin-top:2px;">
              ${this.icons.graduation}
            </div>
            <div class="port-contact-card-text">
              <span>${escapeHTML(edu.start)} — ${escapeHTML(edu.end)}</span>
              <p>${escapeHTML(edu.degree)}</p>
              <p style="font-size:0.78rem; font-weight:400; color:var(--text-muted); margin-top:2px;">${escapeHTML(edu.institution)}</p>
            </div>
          </div>
        `;
      });
    }

    return `
      <!-- 1. Hero Landing Block -->
      <section class="port-hero">
        <div class="port-hero-badge">
          <span></span> Available for Internships & Roles
        </div>
        <h1>Hey, I'm ${escapeHTML(personal.name)}</h1>
        <h2>${escapeHTML(personal.title)}</h2>
        <p>${escapeHTML(personal.about)}</p>
        
        <div class="port-cta-group">
          <button onclick="document.getElementById('sectionContact').scrollIntoView({behavior:'smooth'})" class="btn btn-primary">
            Get In Touch
          </button>
          <button id="btnPortDownloadResume" class="btn btn-outline">
            View Resume PDF
          </button>
        </div>
        
        ${socialIconsHTML ? `<div class="port-socials-bar">${socialIconsHTML}</div>` : ''}
      </section>

      <!-- 2. Technical Expertise Card -->
      ${skillsCardsHTML ? `
        <section class="port-section">
          <h2 class="port-section-title">
            ${this.icons.code} Technical Skills Cloud
          </h2>
          <div class="port-skills-layout">
            ${skillsCardsHTML}
          </div>
        </section>
      ` : ''}

      <!-- 3. Work timeline -->
      ${timelineHTML ? `
        <section class="port-section">
          <h2 class="port-section-title">
            ${this.icons.briefcase} Career Journey
          </h2>
          <div class="port-timeline">
            ${timelineHTML}
          </div>
        </section>
      ` : ''}

      <!-- 4. Projects Gallery grid -->
      ${projectsGridHTML ? `
        <section class="port-section">
          <h2 class="port-section-title">
            ${this.icons.code} Featured Project Portfolio
          </h2>
          <div class="port-projects-grid">
            ${projectsGridHTML}
          </div>
        </section>
      ` : ''}

      <!-- 5. Get in Touch & Education -->
      <section class="port-section" id="sectionContact">
        <h2 class="port-section-title">
          ${this.icons.mail} Connect / Education
        </h2>
        <div class="port-contact-row">
          <!-- Information sidebar column -->
          <div class="port-contact-info">
            <p>I am looking for internship opportunities where I can apply front-end technologies to solve customer problems. Let's build something exceptional!</p>
            
            <div class="port-contact-card-list">
              <!-- Academic degrees -->
              ${eduCardsHTML}

              <!-- Simple Contact Details -->
              ${personal.email ? `
                <div class="port-contact-card">
                  <div class="port-contact-card-icon">${this.icons.mail}</div>
                  <div class="port-contact-card-text">
                    <span>Email Me Directly</span>
                    <a href="mailto:${escapeHTML(personal.email)}">${escapeHTML(personal.email)}</a>
                  </div>
                </div>
              ` : ''}
              
              ${personal.location ? `
                <div class="port-contact-card">
                  <div class="port-contact-card-icon">${this.icons.pin}</div>
                  <div class="port-contact-card-text">
                    <span>Base Location</span>
                    <p>${escapeHTML(personal.location)}</p>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>

          <!-- Contact Form Block -->
          <form class="port-contact-form" onsubmit="event.preventDefault(); alert('Awesome! In a live hosting environment, this form would send an email directly using API endpoints like EmailJS, Formspree, or a lightweight serverless handler.');">
            <div class="control-group">
              <label for="formContactName">Your Name</label>
              <input type="text" id="formContactName" required class="form-control" placeholder="Jane Doe">
            </div>
            
            <div class="control-group">
              <label for="formContactEmail">Your Email Address</label>
              <input type="email" id="formContactEmail" required class="form-control" placeholder="jane@example.com">
            </div>

            <div class="control-group">
              <label for="formContactMessage">Message</label>
              <textarea id="formContactMessage" required rows="4" class="form-control" placeholder="Hi Alex, I saw your portfolio and would love to interview you for our Frontend Internship..."></textarea>
            </div>
            
            <button type="submit" class="btn btn-primary">Send Message</button>
          </form>
        </div>
      </section>
    `;
  }
};
