/* 
  =========================================
  ResuCraft State Management Engine
  =========================================
*/

const STORAGE_KEY = 'resucraft_workspace_state';

window.ResuState = {
  data: null,

  // Load state from localStorage or initialize with mock data
  init() {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        this.data = JSON.parse(savedState);
      } catch (e) {
        console.error("Failed to parse saved state, loading mock data.", e);
        this.loadMockData();
      }
    } else {
      this.loadMockData();
    }
  },

  // Save central state to localStorage
  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    // Trigger dynamic render event
    if (window.dispatchEvent) {
      window.dispatchEvent(new Event('resucraft-state-change'));
    }
  },

  // Load detailed recruiter-optimized developer profile
  loadMockData() {
    this.data = {
      personal: {
        name: "Alex Mercer",
        title: "Senior Frontend Engineer",
        email: "alex@mercer.dev",
        phone: "+1 (555) 019-2834",
        location: "San Francisco, CA",
        website: "mercer.dev",
        about: "Passionate, performance-focused frontend architect with 6+ years of experience engineering high-speed web dashboards. Specialized in reactive architectures, modern CSS layout engines, client-side caching systems, and fluid UI micro-animations."
      },
      experience: [
        {
          company: "Vertex Analytics",
          role: "Senior Software Engineer (Frontend)",
          start: "2024",
          end: "Present",
          highlights: [
            "Architected a custom high-performance canvas dashboards UI, increasing data processing throughput by 42%.",
            "Refactored legacy build configurations to utilize Vite and Rollup, reducing average production bundle size by 140KB.",
            "Led a cross-functional squad of 5 engineers to implement an interactive chart rendering library using SVGs, slashing page latency by 300ms."
          ]
        },
        {
          company: "CloudScale Systems",
          role: "Frontend Engineer II",
          start: "2021",
          end: "2024",
          highlights: [
            "Engineered responsive SaaS administrative dashboards using custom utility CSS grid models, saving 18% styling size overhead.",
            "Spearheaded internationalization (i18n) integrations across 4 cloud properties, supporting over 1.2M active monthly global visitors.",
            "Built a reusable UI library featuring glassmorphic components, improving customer retention rate indices by 12.5%."
          ]
        }
      ],
      education: [
        {
          institution: "University of California, Berkeley",
          degree: "B.S. in Computer Science",
          start: "2017",
          end: "2021",
          details: "GPA 3.82/4.00. Specialization in Human-Computer Interaction (HCI) and Web Application Architecture."
        }
      ],
      projects: [
        {
          title: "Velo Design Studio",
          description: "An advanced, high-fidelity browser editor supporting vector layouts, SVG layering, and smooth drag-and-drop workspace triggers.",
          link: "github.com/alex/velo",
          tags: ["JavaScript", "HTML5 Canvas", "CSS Grid", "localStorage"]
        },
        {
          title: "Hyperion Core",
          description: "A client-side reactive state orchestrator featuring structural bindings, dynamic local caching, and lightweight pub-sub events.",
          link: "github.com/alex/hyperion",
          tags: ["ES6 JS", "JSON", "Custom Events", "Karma Test Runner"]
        }
      ],
      skills: [
        {
          category: "Languages",
          items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3 / Sass", "SQL"]
        },
        {
          category: "Frameworks & Libs",
          items: ["React", "VueJS", "Tailwind CSS", "Node.js", "Express.js", "Chart.js"]
        },
        {
          category: "Tools & DevOps",
          items: ["Git / GitHub", "Vite / Webpack", "Docker", "AWS S3", "Lighthouse Audit"]
        }
      ],
      socials: [
        {
          platform: "GitHub",
          url: "github.com/alexmercer"
        },
        {
          platform: "LinkedIn",
          url: "linkedin.com/in/alexmercer"
        }
      ],
      theme: {
        primary: "indigo",
        font: "Outfit",
        template: "tech"
      }
    };
    this.save();
  },

  // State modification helpers
  updatePersonal(field, value) {
    this.data.personal[field] = value;
    this.save();
  },

  updateExperience(index, field, value) {
    this.data.experience[index][field] = value;
    this.save();
  },

  updateExperienceHighlight(expIndex, highIndex, value) {
    this.data.experience[expIndex].highlights[highIndex] = value;
    this.save();
  },

  addExperienceHighlight(expIndex) {
    this.data.experience[expIndex].highlights.push("");
    this.save();
  },

  removeExperienceHighlight(expIndex, highIndex) {
    this.data.experience[expIndex].highlights.splice(highIndex, 1);
    this.save();
  },

  addExperience() {
    this.data.experience.push({
      company: "",
      role: "",
      start: "",
      end: "",
      highlights: [""]
    });
    this.save();
  },

  removeExperience(index) {
    this.data.experience.splice(index, 1);
    this.save();
  },

  updateEducation(index, field, value) {
    this.data.education[index][field] = value;
    this.save();
  },

  addEducation() {
    this.data.education.push({
      institution: "",
      degree: "",
      start: "",
      end: "",
      details: ""
    });
    this.save();
  },

  removeEducation(index) {
    this.data.education.splice(index, 1);
    this.save();
  },

  updateProject(index, field, value) {
    this.data.projects[index][field] = value;
    this.save();
  },

  addProject() {
    this.data.projects.push({
      title: "",
      description: "",
      link: "",
      tags: []
    });
    this.save();
  },

  removeProject(index) {
    this.data.projects.splice(index, 1);
    this.save();
  },

  addProjectTag(projIndex, tag) {
    if (tag && !this.data.projects[projIndex].tags.includes(tag)) {
      this.data.projects[projIndex].tags.push(tag);
      this.save();
    }
  },

  removeProjectTag(projIndex, tagIndex) {
    this.data.projects[projIndex].tags.splice(tagIndex, 1);
    this.save();
  },

  updateSkillCategory(catIndex, categoryName) {
    this.data.skills[catIndex].category = categoryName;
    this.save();
  },

  addSkillCategory() {
    this.data.skills.push({
      category: "New Category",
      items: []
    });
    this.save();
  },

  removeSkillCategory(catIndex) {
    this.data.skills.splice(catIndex, 1);
    this.save();
  },

  addSkillTag(catIndex, item) {
    if (item && !this.data.skills[catIndex].items.includes(item)) {
      this.data.skills[catIndex].items.push(item);
      this.save();
    }
  },

  removeSkillTag(catIndex, itemIndex) {
    this.data.skills[catIndex].items.splice(itemIndex, 1);
    this.save();
  },

  updateSocial(index, field, value) {
    this.data.socials[index][field] = value;
    this.save();
  },

  addSocial() {
    this.data.socials.push({
      platform: "GitHub",
      url: ""
    });
    this.save();
  },

  removeSocial(index) {
    this.data.socials.splice(index, 1);
    this.save();
  },

  updateTheme(field, value) {
    this.data.theme[field] = value;
    this.save();
  }
};
// Initialize on script load
window.ResuState.init();
