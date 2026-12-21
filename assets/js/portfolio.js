/* ==========================================================
   PRINCE JAYEM J. CABANELA — PORTFOLIO
   Every word, project, image and link on the site lives in the
   CONTENT block below. Edit it here; the layout updates itself.

   - Page structure lives in index.html.
   - Styling lives in assets/css/portfolio.css.
   - Screenshots and videos are stored in their matching assets folders.
   - Update project text and media paths in the CONTENT section below.
   ========================================================== */

/* ---------------- CONTENT ---------------- */

const SITE = {
  allowUploads: false,   // false hides the "Add screenshots" buttons
  name: "Prince Jayem J. Cabanela",
  role: "Aspiring CRM Specialist | Computer Science Student",
  headline: "Building Digital Skills. Exploring CRM. Committed to Growth.",
  description: "I am an aspiring CRM Specialist with a technical foundation in web development, data analytics, and digital content creation. I enjoy exploring new technologies and continuously improving my skills through hands-on practice.",
  heroLine: "Curious about technology. Passionate about learning. Committed to mastering CRM.",
  focusNote: "Currently focused on developing practical CRM skills and understanding business automation.",
  heroBadges: ["powerbi", "laravel", "capcut"],
  profileImage: "assets/images/profile.jpg",
  contact: {
    email: "cabanelaprince18@gmail.com",
    phone: "+63 966 844 4755",
    github: "https://github.com/PrinceMj18",
    resume: "assets/files/Cabanela-Resume.pdf"
  }
};

const ABOUT = {
  lead: "I am a fourth-year BS Computer Science student at City College of Angeles, building a career in CRM, business operations and digital growth.",
  body: [
    "My interests sit where technology meets how a business actually runs: customer relationship management, business operations, data analytics, web development, and digital content creation.",
    "I also bring hands-on customer service experience from my time as a Service Crew member at McDonald's. It taught me to communicate clearly under pressure, work as part of a team, and keep customers informed and well served."
  ],
  interests: ["CRM", "Business Operations", "Data Analytics", "Web Development", "Digital Content Creation"],
  experience: {
    title: "Service Crew",
    org: "McDonald's",
    skills: ["Communication", "Teamwork", "Customer coordination", "Service excellence"]
  },
  traits: [
    { icon: "repeat", title: "Adaptable", text: "I pick up new tools and workflows quickly and adjust when priorities change." },
    { icon: "book", title: "Self-driven learner", text: "I learn independently through practice projects, tutorials and hands-on experiments." },
    { icon: "users", title: "Open to mentorship", text: "I actively welcome feedback and learning from experienced professionals." }
  ]
};

/* CRM practice projects. `shot` is a screenshot path, or "" for a placeholder. */
const CRM = {
  intro: "A hands-on CRM practice project for PrimeNest Realty, a fictional real estate agency. I used EngageBay to organise sample contacts, segment leads, build a sales pipeline and configure appointment booking. I also used Make to connect Google Sheets with Gmail for an internal new-lead notification.",
  projects: [
    { icon: "users", title: "Contact and Lead Management", desc: "Building clear contact records with useful fields, tags and lead details.", learned: ["Creating consistent contact profiles", "Using custom fields and tags to organise lead information", "Segmenting records by source, interest and status"], media: [
      ["assets/crm/five-contact-database.png","Sample contact database"],
      ["assets/crm/01-contact-management-demo.png","Contact management example"],
      ["assets/crm/maria-completed-crm-profile.png","Completed sample contact profile"],
      ["assets/crm/property-interest-configuration.png","Property interest field configuration"],
      ["assets/crm/budget-range-created.png","Budget range custom field"],
      ["assets/crm/custom-fields-list.png","Custom fields overview"],
      ["assets/crm/facebook-lead-segmentation.png","Facebook lead segment"],
      ["assets/crm/website-lead-segmentation.png","Website lead segment"],
      ["assets/crm/qualified-leads.png","Qualified lead segment"],
      ["assets/crm/budget-segmentation.png","Budget range segment"]
    ] },
    { icon: "funnel", title: "Sales Pipeline Setup", desc: "Mapping the stages a property lead moves through, from first inquiry to a closed deal.", learned: ["Designing stages around a practical sales process", "Associating deals with the correct sample contacts", "Moving opportunities as their status changes"], media: [
      ["assets/crm/property-sales-pipeline-configuration.png","Property sales pipeline configuration"],
      ["assets/crm/complete-property-sales-pipeline.png","Completed property sales pipeline"],
      ["assets/crm/maria-deal-in-new-inquiry.png","Deal in the new inquiry stage"],
      ["assets/crm/maria-deal-moved-to-contacted.png","Deal moved to contacted"],
      ["assets/crm/anna-deal-stage-update.png","Deal stage update"],
      ["assets/crm/james-deal-stage-update.png","Another deal stage update"]
    ] },
    { icon: "repeat", title: "Workflow Automation", desc: "Connecting a lead tracker in Google Sheets to Gmail using Make, so a new row can trigger an internal notification.", learned: ["Connecting Google Sheets and Gmail using Make.", "Mapping spreadsheet columns into an email", "Testing the scenario with sample lead data", "Adding a filter to check that a lead email field is not empty"], media: [
      ["assets/crm/make-google-sheets-trigger-configuration.png","Google Sheets trigger configuration in Make"],
      ["assets/crm/make-google-sheets-trigger-created.png","Google Sheets watch-new-rows module"],
      ["assets/crm/PrimeNest Realty — Automated Lead Notification.png","Lead notification scenario"],
      ["assets/crm/gmail-lead-notification.png","Example internal lead notification"]
    ] },
    { icon: "mail", title: "Customer Follow-Up Sequences", desc: "Preparing a structured follow-up sequence for prospective property buyers.", learned: ["Planning follow-up timing and message steps", "Keeping communication relevant to the lead journey", "Reviewing sequence settings before use"], media: [
      ["assets/crm/follow-up-sequence-settings.png","Follow-up sequence settings"],
      ["assets/crm/primeNest-customer-follow-up-sequence.png","PrimeNest follow-up sequence"],
      ["assets/crm/primeNest-customer-follow-up-sequence2.png","Additional sequence configuration"],
      ["assets/crm/maria-follow-up-task-created.png","Follow-up task created"]
    ] },
    { icon: "calendar", title: "Appointment Booking", desc: "Creating a property consultation booking page and checking the appointment process from a visitor's perspective.", learned: ["Setting appointment availability", "Collecting basic booking details", "Testing a booking through to confirmation"], media: [
      ["assets/crm/anna-property-viewing-calendar.png","Property viewing calendar"],
      ["assets/crm/anna-property-viewing-calendar-created.png","Created calendar"],
      ["assets/crm/property-consultation-booking-form.png","Consultation booking form"],
      ["assets/crm/public-property-consultation-booking-page.png","Public booking page"],
      ["assets/crm/appointment successful.png","Booking confirmation page"],
      ["assets/crm/crm-appointments-dashboard.png","Appointments dashboard"]
    ] },
    { icon: "folder", title: "CRM Organization", desc: "Keeping the practice account structured with consistent field names, pipeline labels and project assets.", learned: ["Keeping fields and naming consistent", "Making records easier to navigate and filter", "Organising screenshots by project topic for clear documentation"], media: [
      ["assets/crm/custom-fields-list.png","Custom fields overview"],
      ["assets/crm/complete-property-sales-pipeline.png","Named sales pipeline"],
      ["assets/crm/35-property-consultation-meeting-link.png","Property consultation meeting link"]
    ] }
  ],
  gallery: {
    title: "PrimeNest Realty project evidence",
    text: "A selection of screenshots from the CRM and automation practice work.",
    items: [
      { src: "assets/crm/five-contact-database.png", caption: "Sample contact database" },
      { src: "assets/crm/complete-property-sales-pipeline.png", caption: "Property sales pipeline" },
      { src: "assets/crm/PrimeNest Realty — Automated Lead Notification.png", caption: "Lead notification automation" },
      { src: "assets/crm/public-property-consultation-booking-page.png", caption: "Consultation booking page" }
    ]
  }
};

const ANALYTICS = {
  note: "These data analytics exercises were completed in December 2025. As some time has passed, I may not recall every step immediately. With a brief review or guidance through the workflow, I can refresh my understanding and confidently revisit the methods, explain the process, and discuss the key takeaways.",
  intro: "These academic and practice exercises demonstrate foundational work with spreadsheets, SQL, data preparation, and reporting. They reflect my learning at the time and my interest in using structured data to support clearer decisions.",
  capabilities: [
    { icon: "layers", title: "Data cleaning and preparation", text: "Removing duplicates, fixing formats and preparing records for analysis." },
    { icon: "repeat", title: "Data transformation", text: "Reshaping tables so they answer a specific business question." },
    { icon: "database", title: "SQL fundamentals", text: "Querying and joining relational tables to pull the right records." },
    { icon: "chart", title: "Data visualization", text: "Choosing charts that make a trend or comparison obvious at a glance." },
    { icon: "target", title: "Dashboard creation", text: "Building interactive dashboards that track the numbers that matter." },
    { icon: "briefcase", title: "Reporting and business insights", text: "Turning findings into short, practical recommendations." }
  ],
  crmSupport: {
    title: "How analytics supports CRM",
    items: [
      { icon: "users", title: "Customer insights", text: "Segments and behaviour patterns show who is engaging and why." },
      { icon: "funnel", title: "Lead tracking", text: "Conversion rates by source and stage show which leads are worth the effort." },
      { icon: "chart", title: "Business performance monitoring", text: "Dashboards make pipeline health and follow-up results visible to the whole team." }
    ]
  },
  gallery: {
    title: "Dashboards and sample reports",
    text: "Dashboards, screenshots and sample reports from my practice work.",
    items: [
      { src: "assets/data_analytics/EXCEL-LAB-EXAMPLE.png", caption: "Excel lab exercise" },
      { src: "assets/data_analytics/query1.png", caption: "SQL query exercise 1" },
      { src: "assets/data_analytics/query2.png", caption: "SQL query exercise 2" },
      { src: "assets/data_analytics/query3.png", caption: "SQL query exercise 3" },
      { src: "assets/data_analytics/query4.png", caption: "SQL query exercise 4" },
      { src: "assets/data_analytics/SCHOOL-LAB.png", caption: "School lab exercise" }
    ]
  }
};

/* Video projects. `url` = YouTube / Vimeo / Google Drive link or a direct .mp4 link.
   `thumb` = optional thumbnail image path. Category: "UGC" | "AI" | "Edited". */
const VIDEOS = [
  {
    category: "UGC",
    title: "Lint Roller Product Video",
    description: "An AI-generated, creator-style product advertisement featuring a realistic virtual presenter promoting a lint roller. Designed to resemble authentic TikTok UGC content, the video combines human-like product presentation, lifestyle visuals, and product-focused storytelling to demonstrate the product's everyday usefulness.",
    tools: ["CapCut", "Google Flow", "ChatGPT", "Gemini"],
    learned: "Developing a product-focused storyboard, organizing scenes around a simple message, and pacing visuals for a social-media audience.",
    url: "assets/video/UGC-LINT-ROLLER.mp4",
    thumb: "assets/video/thumbnails/UGC-LINT-ROLLER.jpg"
  },
  {
    category: "UGC",
    title: "Cutting Board Product Video",
    description: "An AI-generated, creator-style product advertisement featuring a realistic virtual presenter showcasing a cutting board. Inspired by TikTok product promotions, the video uses human-like presentation, product demonstrations, and everyday kitchen scenarios to create an approachable and engaging advertisement.",
    tools: ["CapCut", "Google Flow", "ChatGPT", "Gemini"],
    learned: "Planning a simple product-focused sequence and keeping the visuals aligned with the main message.",
    url: "assets/video/UGC-CUTTING-BOARD.mp4",
    thumb: "assets/video/thumbnails/UGC-CUTTING-BOARD.jpg"
  },
  {
    category: "AI",
    title: "AI Recipe Content— S’mores",
    description: "An AI-generated food-content concept featuring a s’mores-inspired recipe. The project explores how generated scenes can be arranged into a short, visually cohesive food video.",
    tools: ["CapCut", "Meta AI", "ChatGPT", "Gemini"],
    learned: "Exploring prompt-led visual creation and shaping generated scenes around a consistent food-content idea.",
    url: "assets/video/AI-RECIPE-CONTENT-SMORES.mp4",
    thumb: "assets/video/thumbnails/AI-RECIPE-CONTENT-SMORES.jpg"
  },
  {
    category: "AI",
    title: "AI Recipe Content— Chips",
    description: "An AI-generated food-content concept centred on a chips recipe. The video explores prompt-guided scene creation and the presentation of a simple food idea in short-form content.",
    tools: ["CapCut", "Meta AI", "ChatGPT", "Gemini"],
    learned: "Using a clear creative direction to develop AI-generated visuals for a short-form recipe concept.",
    url: "assets/video/AI-RECIPE-CONTENT-CHIPS.mp4",
    thumb: "assets/video/thumbnails/AI-RECIPE-CONTENT-CHIPS.jpg"
  }
];

const WEBDEV = {
  title: "Web-Based CDSO Maintenance Reporting & Inventory Management with Data Analytics",
  label: "Academic capstone | City College of Angeles",
  overview: "An academic web application developed to support the recording and monitoring of maintenance requests and inventory. It brings reporting workflows and material records into one system, with summary views intended to make operational information easier to review.",
  stack: ["laravel", "php", "mysql", "html5", "css3", "javascript"],
  functions: [
    "Record, review, and track maintenance requests",
    "Create, view, update, and archive inventory and material records",
    "Present maintenance and inventory information in reporting and analytics views",
    "Maintain structured records through a relational database"
  ],
  learning: [
    { icon: "code", title: "Backend development", text: "Building server-side logic and routes with Laravel and PHP." },
    { icon: "database", title: "Database management", text: "Designing MySQL tables and relationships for real records." },
    { icon: "repeat", title: "CRUD operations", text: "Implementing create, read, update and delete (CRUD) operations." },
    { icon: "target", title: "Web app deployment", text: "Preparing an application to run live beyond my local machine." }
  ],
  github: "https://github.com/PrinceMj18/CCA-CDSO-Maintenance-Reporting",
  live: "",   // paste the live application URL here; the button enables automatically
  gallery: {
    title: "Capstone screenshots",
    text: "Explore the system screens by user role.",
    sections: [
      { title: "Administrator", text: "System management, inventory and maintenance administration.", items: [
        { src: "assets/website/cdso-administrator-dashboard.png", caption: "Administrator dashboard" },
        { src: "assets/website/cdso-administrator-inventory.png", caption: "Administrator inventory" },
        { src: "assets/website/cdso-administrator-maintenance.png", caption: "Administrator maintenance" },
        { src: "assets/website/cdso-administrator-backupandrestore.png", caption: "Backup and restore" }
      ]},
      { title: "Personnel", text: "Personnel views for monitoring and processing maintenance work.", items: [
        { src: "assets/website/personnel-dashboard.png", caption: "Personnel dashboard" },
        { src: "assets/website/personnel-maintenance.png", caption: "Personnel maintenance" }
      ]},
      { title: "End User", text: "User-facing request submission, tracking and dashboard screens.", items: [
        { src: "assets/website/user-dashboard.png", caption: "User dashboard" },
        { src: "assets/website/user-request.png", caption: "Submit a maintenance request" },
        { src: "assets/website/user-track.png", caption: "Track a maintenance request" }
      ]}
    ]
  }
};

const COMMITMENT = {
  headline: "I may be new to CRM, but I am ready to put in the work.",
  paragraphs: [
    "I understand that mastering CRM requires consistency, patience, and practical experience. I am committed to continuous learning, hands-on practice, exploring new features, and improving my understanding of CRM systems.",
    "I welcome constructive feedback, unfamiliar challenges, and opportunities to learn from experienced professionals."
  ],
  stat: { value: "Growth", unit: "", text: "Committed to developing practical CRM skills through consistent learning, hands-on practice and continuous improvement." },
  goal: "My goal is not simply to complete my internship. I want to develop practical expertise, become a valuable team member, and build a long-term career in CRM."
};

/* ---------------- ICONS & LOGOS ---------------- */

const ICONS = {
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  funnel: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4V8z"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  at: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>'
};

function icon(name, cls = "") {
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}

/* Official logos. `img` = a logo image URL; otherwise `slug` + `color` draws the
   brand's monochrome mark from the Simple Icons set (free CDN). */
const LOGOS = {
  gohighlevel: { name: "GoHighLevel", img: "https://directory.gohighlevel.com/images/HighLevel-Logo_Full-Color_Dark-Blue_Artwork.png" },
  powerbi:     { name: "Power BI", img: "https://upload.wikimedia.org/wikipedia/commons/6/61/Power-BI-logo-300x79.png" },
  capcut:      { name: "CapCut", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Capcut-icon.svg/1280px-Capcut-icon.svg.png" },
  googleflow: {
  name: "Google Flow",
  img: "assets/images/google-flow.png",
  color: "#4285F4"
},
gemini: {
  name: "Gemini",
  img: "assets/images/gemini.png",
  color: "#4285F4"
},

chatgpt: {
  name: "ChatGPT",
  img: "assets/images/chatgpt.png",
  color: "#10A37F"
},
  excel:       { name: "Microsoft Excel", slug: "microsoftexcel", color: "#217346" },
  mysql:       { name: "MySQL", slug: "mysql", color: "#4479A1" },
  laravel:     { name: "Laravel", slug: "laravel", color: "#FF2D20" },
  php:         { name: "PHP", slug: "php", color: "#777BB4" },
  html5:       { name: "HTML5", slug: "html5", color: "#E34F26" },
  css3:        { name: "CSS3", slug: "css3", color: "#1572B6" },
  javascript:  { name: "JavaScript", slug: "javascript", color: "#D9A400" }
};

function logo(key, size = "md") {
  const l = LOGOS[key];
  const inner = l.img
    ? `<img src="${l.img}" alt="${l.name} logo" loading="lazy" decoding="async">`
    : `<span class="logo-mask" role="img" aria-label="${l.name} logo" style="--mask:url(https://cdn.jsdelivr.net/npm/simple-icons@11/icons/${l.slug}.svg);--c:${l.color}"></span>`;
  return `<span class="logo logo-${size}">${inner}</span>`;
}

function logoTile(key, label = LOGOS[key].name) {
  return `<div class="logo-tile">${logo(key, "md")}<span>${label}</span></div>`;
}

/* ---------------- HELPERS ---------------- */

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function sectionHead(eyebrow, title, text) {
  return `<header class="section-head reveal">
    <span class="eyebrow">${eyebrow}</span>
    <h2>${title}</h2>
    ${text ? `<p>${text}</p>` : ""}
  </header>`;
}

/* ---------------- RENDERERS ---------------- */

function renderHero() {
  const badges = SITE.heroBadges.map(k => `<span class="badge">${logo(k, "sm")}${LOGOS[k].name}</span>`).join("");
  $("#hero-root").innerHTML = `
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="eyebrow reveal">${esc(SITE.role)}</span>
        <h1 class="reveal">${esc(SITE.name)}</h1>
        <p class="hero-role reveal">Aspiring CRM Specialist</p>
        <p class="hero-headline reveal">${esc(SITE.headline)}</p>
        <p class="hero-line reveal">${esc(SITE.heroLine)}</p>
        <p class="focus-note reveal"><span class="dot" aria-hidden="true"></span><span>${esc(SITE.focusNote)}</span></p>
        <div class="hero-actions reveal">
          <a class="btn btn-primary" href="#crm">View My Projects ${icon("arrow")}</a>
          <a class="btn btn-ghost" href="#contact">Contact Me</a>
        </div>
        <div class="badges reveal" aria-label="Key tools">${badges}</div>
      </div>
      <div class="hero-visual reveal">
  <div class="profile-card">

    <div class="profile-placeholder" aria-hidden="true">
      <img src="assets/images/welcome.png"
     alt="Welcome to Prince Cabanela's portfolio"
     class="hero-favicon">
    </div>

    <div class="profile-tag">
      <strong>Computer Science Student</strong>
      <span>City College of Angeles</span>
    </div>

  </div>
</div>
    </div>`;
}

function renderAbout() {
  const interests = ABOUT.interests.map(i => `<span class="chip">${i}</span>`).join("");
  const skills = ABOUT.experience.skills.map(s => `<li>${s}</li>`).join("");
  const traits = ABOUT.traits.map(t => `
    <div class="trait"><h4>${t.title}</h4><p>${t.text}</p></div>`).join("");
  $("#about-root").innerHTML = `
    ${sectionHead("About me", "A computer science student building toward CRM.")}
    <div class="about-grid">
      <div class="reveal">
        <p class="about-lead">${ABOUT.lead}</p>
        <div class="about-body">${ABOUT.body.map(p => `<p>${p}</p>`).join("")}</div>
        <div class="chips" aria-label="Interests">${interests}</div>
      </div>
      <aside class="mini-card reveal">
        <div class="card-icon">${icon("briefcase")}</div>
        <h3>${ABOUT.experience.title}, ${ABOUT.experience.org}</h3>
        <p class="meta">Customer service experience</p>
        <ul class="skill-list">${skills}</ul>
        <p>Working in a fast-paced service environment taught me how to listen to customers, coordinate with my team, and keep service consistent.</p>
      </aside>
    </div>
    <div class="traits reveal">${traits}</div>`;
}

function renderCRM() {
  const cards = CRM.projects.map((p, i) => {
    const cover = p.media && p.media.length ? p.media[0][0] : "";
    return `
    <article class="project-card reveal" style="transition-delay:${i * 60}ms">
      <div class="project-top">
        <span class="project-icon">${icon(p.icon)}</span>
        <span class="label-practice">Practice Project</span>
      </div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <button class="shot project-cover" type="button" data-case-study="${i}" aria-label="Open ${esc(p.title)} case study">
        ${cover ? `<img src="${cover}" alt="${esc(p.title)} screenshot preview" loading="lazy"><span class="cover-action">View case study <span aria-hidden="true">→</span></span>` : `<span class="shot-empty-inner">${icon("image")}<span>Case study</span></span>`}
      </button>
      <div class="learned">
        <h4>What I learned</h4>
        <ul>${p.learned.slice(0,2).map(l => `<li>${esc(l)}</li>`).join("")}</ul>
      </div>
      <button class="case-link" type="button" data-case-study="${i}">Explore project <span aria-hidden="true">→</span></button>
    </article>`;
  }).join("");

  
$("#crm-root").innerHTML = `
    <div class="crm-intro reveal">
      <div class="gh-logo-card crm-tools-mark">
        <strong>CRM PRACTICE</strong>
        <span>EngageBay</span>
        <i>+</i>
        <span>Make</span>
      </div>
      <div>
        <span class="eyebrow">CRM and operations practice</span>
        <h2>My CRM Learning Journey</h2>
        <p>${CRM.intro}</p>
      </div>
    </div>

    <div class="crm-learning-note reveal">
      <strong>Learning and Development Note</strong>
      <p>
    I used ChatGPT as a learning and guidance tool throughout this
    practice project. It helped me understand CRM concepts, explore
    platform features, troubleshoot workflows, and improve my
    understanding of CRM processes. The hands-on exercises allowed
    me to apply these concepts and develop my practical skills.
  </p>

  <p>
    I also explored GoHighLevel through introductory YouTube tutorials, including walkthroughs of its interface, CRM features, and sub-account setup. Because I did not have access to a paid account, my exposure was limited to educational videos rather than extensive hands-on practice.
  </p>
    </div>

    <div class="sub-title reveal">
      <h3>Practice projects</h3>
      <p>Six focused case studies · Select a project to explore</p>
    </div>

    <div class="project-grid">${cards}</div>
    <div class="gallery reveal">${galleryShell("crm", CRM.gallery)}</div>`;
}


function renderAnalytics() {
  const caps = ANALYTICS.capabilities.map(c => `
    <article class="cap-card reveal"><div class="card-icon">${icon(c.icon)}</div><h3>${c.title}</h3><p>${c.text}</p></article>`).join("");
  const support = ANALYTICS.crmSupport.items.map(i => `
    <div class="insight"><span class="card-icon">${icon(i.icon)}</span><div><h4>${i.title}</h4><p>${i.text}</p></div></div>`).join("");
  $("#analytics-root").innerHTML = `
    ${sectionHead("Data analytics", "Turning records into decisions.", ANALYTICS.intro)}
    <div class="logo-row reveal">${logoTile("powerbi")}${logoTile("excel")}${logoTile("mysql")}</div>
    <div class="cap-grid">${caps}</div>
    <div class="crm-link">
      <div class="reveal">
        <h3>${ANALYTICS.crmSupport.title}</h3>
        <p>Good CRM decisions depend on good data. Analytics shows which leads, campaigns and follow-ups actually move the business forward.</p>
      </div>
      <div class="insight-list reveal">${support}</div>
    </div>
    <aside class="project-note reveal" aria-label="Project note">
      <strong>Project note</strong>
      <p>${esc(ANALYTICS.note)}</p>
    </aside>
    <div class="gallery reveal">${galleryShell("analytics", ANALYTICS.gallery)}</div>`;
}

function renderVideos() {
  const cats = [["all", "All work"], ["UGC", "UGC-style"], ["AI", "AI Recipe Content"]];
  const filters = cats.map(([k, label], i) =>
    `<button class="filter-btn" type="button" data-filter="${k}" aria-pressed="${i === 0}">${label}</button>`).join("");
  const catLabel = { UGC: "AI-Generated UGC", AI: "AI-generated", Edited: "Edited content" };
  const cards = VIDEOS.map((v, i) => {
    const thumb = v.thumb
      ? `<img src="${v.thumb}" alt="" loading="lazy">`
      : "";
    return `
    <article class="video-card reveal" data-cat="${v.category}" style="transition-delay:${(i % 3) * 60}ms">
      <button class="video-thumb" type="button" data-open="video" data-index="${i}" aria-label="Play ${esc(v.title)}">
        ${thumb}
        <span class="play" aria-hidden="true">${icon("play")}</span>
        <span class="thumb-label">${v.url ? "Video" : "Video placeholder"}</span>
      </button>
      <div class="video-body">
        <div class="video-meta"><span class="cat-tag">${catLabel[v.category]}</span><span class="status-tag">${v.url ? "MP4 · Audio available" : "Link to be added"}</span></div>
        <h3>${v.title}</h3>
        <p>${v.description}</p>
        <div class="tools" aria-label="Tools used">${v.tools.map(t => `<span>${t}</span>`).join("")}</div>
        <p class="learned-inline"><strong>What I learned:</strong> ${v.learned}</p>
      </div>
    </article>`;
  }).join("");

  
$("#videos-root").innerHTML = `
    ${sectionHead(
      "Video & AI content",
      "Edited, generated and UGC-style video.",
      "A selection of short-form video work, made with editing and AI tools. Select a project to play it with sound; use the player controls to adjust volume or pause."
    )}

    <div class="logo-row reveal video-tools">
      ${logoTile("capcut")}
      ${logoTile("googleflow")}
      ${logoTile("gemini")}
      ${logoTile("chatgpt")}
    </div>

    <div class="filters reveal" role="group" aria-label="Filter videos">
      ${filters}
    </div>

    <div class="video-grid">
      ${cards}
    </div>

        <div class="ugc-note reveal" style="padding: 24px 32px; min-height: 0; height: auto;">
      <div>
        <h3>More creative projects coming soon</h3>
        <p>
          I am continuously developing my skills in video editing,
          AI-generated content, visual storytelling and digital content creation.
          More projects will be added as I continue learning and creating.
        </p>
      </div>
    </div>
`;
}


function renderWebDev() {
  const W = WEBDEV;
  const stack = W.stack.map(k => `<div class="logo-tile">${logo(k, "md")}<span>${LOGOS[k].name}</span></div>`).join("");
  const funcs = W.functions.map(f => `<li><span class="tick">${icon("check")}</span><span>${f}</span></li>`).join("");
  const learning = W.learning.map(l => `
    <div class="learn-card reveal"><div class="card-icon">${icon(l.icon)}</div><h4>${l.title}</h4><p>${l.text}</p></div>`).join("");
  const liveBtn = `
  <a
    class="btn btn-primary"
    href="https://cca-cdso-maintenance-reporting.onrender.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Live Application ${icon("external")}
  </a>
`;
  $("#webdev-root").innerHTML = `
    ${sectionHead("Web development", "Developing backend systems and database-driven applications.")}
    <article class="capstone reveal">
      <div class="capstone-top">
        <div>
          <p class="kicker">${W.label}</p>
          <h3>${W.title}</h3>
          <p class="overview">${W.overview}</p>
          <div class="capstone-actions">
            <a class="btn btn-outline" href="${esc(W.github)}" target="_blank" rel="noopener">${icon("external")} GitHub repository</a>
            ${liveBtn}
          </div>
        </div>
        <div class="stack-panel">
          <h4>Technologies used</h4>
          <div class="stack-grid">${stack}</div>
        </div>
      </div>
      <div class="func-list">
        <div style="grid-column:1/-1"><h4 style="font-family:var(--font-display);font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)">Key functionalities</h4></div>
        ${funcs}
      </div>
      <div class="capstone-gallery thesis-galleries">
        <div class="gallery-head"><div><h3>${W.gallery.title}</h3><p>${W.gallery.text}</p></div></div>
        ${W.gallery.sections.map((section, index) => `
          <section class="thesis-gallery-section reveal" aria-label="${esc(section.title)} screenshots">
            <div class="thesis-gallery-heading"><div><h4>${esc(section.title)}</h4><p>${esc(section.text)}</p></div>
              <span class="thesis-gallery-count" data-thesis-count="${index}">1 / ${section.items.length}</span>
            </div>
            <div class="thesis-carousel" data-thesis-carousel="${index}">
              <button class="thesis-arrow thesis-prev" type="button" data-thesis-prev="${index}" aria-label="Previous ${esc(section.title)} screenshot">${icon("chevron-left")}</button>
              <button class="thesis-image-button" type="button" data-thesis-open="${index}" aria-label="View ${esc(section.title)} screenshot">
                <img src="${section.items[0].src}" alt="${esc(section.items[0].caption)}" loading="lazy" data-thesis-image="${index}">
                <span class="thesis-image-caption" data-thesis-caption="${index}">${esc(section.items[0].caption)}</span>
              </button>
              <button class="thesis-arrow thesis-next" type="button" data-thesis-next="${index}" aria-label="Next ${esc(section.title)} screenshot">${icon("chevron-right")}</button>
            </div>
            <div class="thesis-dots" data-thesis-dots="${index}" aria-label="${esc(section.title)} screenshot navigation">
              ${section.items.map((item, i) => `<button type="button" class="thesis-dot ${i === 0 ? "active" : ""}" data-thesis-dot="${index}" data-thesis-index="${i}" aria-label="Show ${esc(item.caption)}" aria-pressed="${i === 0}"></button>`).join("")}
            </div>
          </section>`).join("")}
      </div>
    </article>
    <div class="capstone-learning">${learning}</div>
    <p class="section-note" style="margin-top:28px;color:var(--muted);font-size:14.5px">Also built with HTML5, CSS3 and JavaScript on the front end.</p>`;
}

function renderCommitment() {
  const C = COMMITMENT;
  $("#commitment-root").innerHTML = `
    <div class="reveal">
      <span class="eyebrow">My commitment</span>
      <h2 class="commit-head">${C.headline}</h2>
    </div>
    <div class="commit-grid">
      <div class="reveal">
        ${C.paragraphs.map(p => `<p>${p}</p>`).join("")}
        <p class="commit-goal">${C.goal}</p>
      </div>
      <div class="commit-stat reveal">
        <div class="big">${C.stat.value}<span>${C.stat.unit}</span></div>
        <p>${C.stat.text}</p>
      </div>
    </div>`;
}


function renderContact() {
  const c = SITE.contact;

  const infoCard = (ic, label, value) => `
    <div class="contact-card reveal">
      <span class="card-icon">${icon(ic)}</span>
      <small>${label}</small>
      <strong>${value}</strong>
    </div>`;

  const linkCard = (ic, label, value, href, extraClass = "") => `
    <a class="contact-card reveal ${extraClass}"
       href="${href}"
       ${href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
      <span class="card-icon">${icon(ic)}</span>
      <small>${label}</small>
      <strong>${value}</strong>
    </a>`;

  $("#contact-root").innerHTML = `
    ${sectionHead("Contact", "Let's Connect and Grow Together.")}

    <div class="contact-grid">
      ${linkCard("at", "Email", c.email, `mailto:${c.email}`, "email-card")}
      ${linkCard("phone", "Phone", c.phone, `tel:${c.phone}`)}
      ${linkCard("code", "GitHub", "PrinceMj18", c.github)}
    </div>
  `;
}


/* Galleries: items with a `src` open in the lightbox; empty ones show a placeholder slot. */
const GALLERIES = {};

function galleryShell(name, g) {
  GALLERIES[name] = g.items.slice();
  return `
    <div class="gallery-head">
      <div><h3>${g.title}</h3><p>${g.text}</p></div>
      ${SITE.allowUploads ? `<label class="upload-btn">${icon("upload")}<span>Add screenshots</span><input type="file" accept="image/*" multiple data-upload="${name}"></label>` : ""}
    </div>
    <div class="gallery-grid" data-grid="${name}"></div>`;
}

function paintGallery(name) {
  const grid = document.querySelector(`[data-grid="${name}"]`);
  if (!grid) return;
  grid.innerHTML = GALLERIES[name].map((item, i) => item.src
    ? `<button class="tile" type="button" data-open="gallery" data-group="${name}" data-index="${i}" aria-label="Open ${esc(item.caption)}">
         <img src="${item.src}" alt="${esc(item.caption)}" loading="lazy"><span class="tile-cap">${esc(item.caption)}</span>
       </button>`
    : `<div class="tile placeholder">${icon("image")}<span>${item.caption}<br><small>Add a screenshot</small></span></div>`
  ).join("");
}

/* ---------------- LIGHTBOX ---------------- */

const lb = { el: $("#lightbox"), stage: $("#lbStage"), caption: $("#lbCaption"), prev: $("#lbPrev"), next: $("#lbNext"), items: [], index: 0, lastFocus: null };

function embedFor(url) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([\w-]{6,})/);
  if (yt) return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { type: "iframe", src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1` };
  const gd = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (gd) return { type: "iframe", src: `https://drive.google.com/file/d/${gd[1]}/preview` };
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return { type: "video", src: url };
  return { type: "iframe", src: url };
}

function renderLightboxItem() {
  const item = lb.items[lb.index];
  lb.stage.innerHTML = "";
  if (item.kind === "image") {
    const img = document.createElement("img");
    img.src = item.src; img.alt = item.caption || "";
    lb.stage.appendChild(img);
  } else if (item.kind === "video") {
    const e = embedFor(item.url);   // the player is created only now, on play
    const el = document.createElement(e.type === "video" ? "video" : "iframe");
    if (e.type === "video") {
      // Keep audio enabled. Playback starts from the visitor click on a video card.
      el.controls = true;
      el.autoplay = true;
      el.muted = false;
      el.defaultMuted = false;
      el.volume = 1;
      el.playsInline = true;
      el.preload = "metadata";
      el.setAttribute("aria-label", item.caption || "Portfolio video");
      el.src = e.src;
      el.addEventListener("ended", resumeMusicAfterVideo, { once: true });
      el.load();
      const playAttempt = el.play();
      if (playAttempt && typeof playAttempt.catch === "function") {
        playAttempt.catch(() => {
          // If autoplay is blocked, the visible controls let the visitor start playback.
        });
      }
    }
    else { el.src = e.src; el.allow = "autoplay; fullscreen; picture-in-picture"; el.allowFullscreen = true; el.title = item.caption || "Video"; }
    lb.stage.appendChild(el);
  } else {
    lb.stage.innerHTML = `<div class="lb-message">${item.message}</div>`;
  }
  lb.caption.textContent = item.caption || "";
  const multi = lb.items.length > 1;
  lb.prev.hidden = !multi; lb.next.hidden = !multi;
}

function openLightbox(items, index = 0) {
  if (items[index] && items[index].kind === "video") pauseMusicForVideo();
  lb.items = items; lb.index = index; lb.lastFocus = document.activeElement;
  lb.el.hidden = false; document.body.style.overflow = "hidden";
  renderLightboxItem();
  $("#lbClose").focus();
}

function closeLightbox() {
  lb.el.hidden = true; lb.stage.innerHTML = ""; document.body.style.overflow = "";
  resumeMusicAfterVideo();
  if (lb.lastFocus) lb.lastFocus.focus({ preventScroll: true });
}

function step(dir) {
  const wasVideo = lb.items[lb.index] && lb.items[lb.index].kind === "video";
  lb.index = (lb.index + dir + lb.items.length) % lb.items.length;
  const isVideo = lb.items[lb.index] && lb.items[lb.index].kind === "video";
  if (!wasVideo && isVideo) pauseMusicForVideo();
  if (wasVideo && !isVideo) resumeMusicAfterVideo();
  renderLightboxItem();
}

function initLightbox() {
  $("#lbClose").addEventListener("click", closeLightbox);
  lb.prev.addEventListener("click", () => step(-1));
  lb.next.addEventListener("click", () => step(1));
  lb.el.addEventListener("click", e => { if (e.target === lb.el || e.target === lb.stage) closeLightbox(); });
  document.addEventListener("keydown", e => {
    if (lb.el.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
}

function videoItems() {
  return VIDEOS.map(v => v.url
    ? { kind: "video", url: v.url, caption: v.title }
    : { kind: "placeholder", caption: v.title, message: "This video is still being prepared. Add its link in the content file to show it here." });
}


/* ---------------- CRM CASE STUDIES ---------------- */
let activeCase = 0;
let activeCaseImage = 0;

function renderCaseStudyImage() {
  const project = CRM.projects[activeCase];
  const media = project.media || [];
  if (!media.length) return;
  const [src, caption] = media[activeCaseImage];
  $("#caseImage").src = src;
  $("#caseImage").alt = `${project.title}: ${caption}`;
  $("#caseCaption").textContent = caption;
  $("#caseCounter").textContent = `${activeCaseImage + 1} of ${media.length}`;
  $("#casePrev").disabled = media.length < 2;
  $("#caseNext").disabled = media.length < 2;
  $("#caseThumbnails").innerHTML = media.map(([path, label], i) =>
    `<button type="button" class="case-thumb ${i === activeCaseImage ? "active" : ""}" data-case-image="${i}" aria-label="Show screenshot ${i + 1}: ${esc(label)}" aria-pressed="${i === activeCaseImage}">
      <img src="${path}" alt="" loading="lazy"><span>${esc(label)}</span></button>`
  ).join("");
}

function openCaseStudy(index) {
  activeCase = index;
  activeCaseImage = 0;
  const project = CRM.projects[index];
  $("#caseTitle").textContent = project.title;
  $("#caseDescription").textContent = project.desc;
  $("#caseLearned").innerHTML = project.learned.map(item => `<li>${esc(item)}</li>`).join("");
  renderCaseStudyImage();
  $("#caseModal").hidden = false;
  document.body.style.overflow = "hidden";
  $("#caseClose").focus();
}

function closeCaseStudy() {
  $("#caseModal").hidden = true;
  document.body.style.overflow = "";
}

function initCaseStudies() {
  const modal = $("#caseModal");
  document.addEventListener("click", e => {
    const trigger = e.target.closest("[data-case-study]");
    if (trigger) openCaseStudy(Number(trigger.dataset.caseStudy));
    const thumb = e.target.closest("[data-case-image]");
    if (thumb && !modal.hidden) {
      activeCaseImage = Number(thumb.dataset.caseImage);
      renderCaseStudyImage();
    }
  });
  $("#caseClose").addEventListener("click", closeCaseStudy);
  $("#casePrev").addEventListener("click", () => {
    const count = CRM.projects[activeCase].media.length;
    activeCaseImage = (activeCaseImage - 1 + count) % count;
    renderCaseStudyImage();
  });
  $("#caseNext").addEventListener("click", () => {
    const count = CRM.projects[activeCase].media.length;
    activeCaseImage = (activeCaseImage + 1) % count;
    renderCaseStudyImage();
  });
  $("#caseImageButton").addEventListener("click", () => {
    const media = CRM.projects[activeCase].media.map(([src, caption]) => ({kind:"image",src,caption}));
    openLightbox(media, activeCaseImage);
  });
  modal.addEventListener("click", e => { if (e.target === modal) closeCaseStudy(); });
  document.addEventListener("keydown", e => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeCaseStudy();
    if (e.key === "ArrowLeft") $("#casePrev").click();
    if (e.key === "ArrowRight") $("#caseNext").click();
  });
}

/* ---------------- THESIS CAROUSELS ---------------- */
const thesisIndexes = [0, 0, 0];

function paintThesisCarousel(sectionIndex) {
  const section = WEBDEV.gallery.sections[sectionIndex];
  const index = thesisIndexes[sectionIndex];
  const item = section.items[index];
  const image = document.querySelector(`[data-thesis-image="${sectionIndex}"]`);
  const caption = document.querySelector(`[data-thesis-caption="${sectionIndex}"]`);
  const count = document.querySelector(`[data-thesis-count="${sectionIndex}"]`);
  if (image) { image.classList.add("is-changing"); image.src = item.src; image.alt = item.caption;
    image.onload = () => image.classList.remove("is-changing"); }
  if (caption) caption.textContent = item.caption;
  if (count) count.textContent = `${index + 1} / ${section.items.length}`;
  document.querySelectorAll(`[data-thesis-dot="${sectionIndex}"]`).forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
    dot.setAttribute("aria-pressed", String(i === index));
  });
}

function initThesisCarousels() {
  document.addEventListener("click", e => {
    const prev = e.target.closest("[data-thesis-prev]");
    const next = e.target.closest("[data-thesis-next]");
    const dot = e.target.closest("[data-thesis-dot]");
    const open = e.target.closest("[data-thesis-open]");
    if (prev || next || dot) {
      const section = Number((prev || next || dot).dataset.thesisPrev ?? (prev || next || dot).dataset.thesisNext ?? (prev || next || dot).dataset.thesisDot);
      const items = WEBDEV.gallery.sections[section].items;
      if (dot) thesisIndexes[section] = Number(dot.dataset.thesisIndex);
      else thesisIndexes[section] = (thesisIndexes[section] + (next ? 1 : -1) + items.length) % items.length;
      paintThesisCarousel(section);
    }
    if (open) {
      const section = Number(open.dataset.thesisOpen);
      const items = WEBDEV.gallery.sections[section].items.map(item => ({kind:"image",src:item.src,caption:item.caption}));
      openLightbox(items, thesisIndexes[section]);
    }
  });
}

/* ---------------- BACKGROUND MUSIC ---------------- */
let backgroundMusic;
let musicWasPlayingBeforeVideo = false;

function initBackgroundMusic() {
  backgroundMusic = new Audio("assets/audio/jazz-background.mp3");
  backgroundMusic.loop = true;
  backgroundMusic.preload = "auto";
  backgroundMusic.volume = 0.45;

  const player = document.createElement("div");
  player.className = "music-player";
  player.innerHTML = `
    <div class="music-volume-panel">
      <label class="music-volume-label" for="portfolio-music-volume">Volume</label>
      <input id="portfolio-music-volume" class="music-volume" type="range"
        min="0" max="1" step="0.01" value="0.45"
        aria-label="Background music volume">
      <span class="music-volume-value">45%</span>
    </div>
    <button type="button" class="music-toggle" aria-label="Play background jazz music" aria-pressed="false">
      ${icon("volume-2")}<span>Music</span>
    </button>`;
  document.body.appendChild(player);

  const control = player.querySelector(".music-toggle");
  const volumeSlider = player.querySelector(".music-volume");
  const volumeValue = player.querySelector(".music-volume-value");

  const update = playing => {
    control.innerHTML = `${icon(playing ? "volume-2" : "volume-x")}<span>${playing ? "Music on" : "Music"}</span>`;
    control.setAttribute("aria-label", playing ? "Pause background jazz music" : "Play background jazz music");
    control.setAttribute("aria-pressed", String(playing));
    control.classList.toggle("is-playing", playing);
  };

  const attemptPlayback = async () => {
    try {
      await backgroundMusic.play();
      update(true);
    } catch (error) {
      // Browsers may block audible autoplay until the visitor interacts.
      update(false);
      control.title = "Click to start the background jazz music.";
    }
  };

  control.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
      try {
        await backgroundMusic.play();
        update(true);
      } catch (error) {
        update(false);
        control.title = "Check that assets/audio/jazz-background.mp3 exists.";
      }
    } else {
      backgroundMusic.pause();
      update(false);
    }
  });

  volumeSlider.addEventListener("input", () => {
    backgroundMusic.volume = Number(volumeSlider.value);
    volumeValue.textContent = `${Math.round(backgroundMusic.volume * 100)}%`;
  });

  backgroundMusic.addEventListener("pause", () => update(false));
  backgroundMusic.addEventListener("play", () => update(true));

  // Attempt autoplay immediately when the player initializes.

function initBackgroundMusic() {
  backgroundMusic = new Audio("assets/audio/jazz-background.mp3");
  backgroundMusic.loop = true;
  backgroundMusic.preload = "auto";
  backgroundMusic.volume = 0.45;

  const player = document.createElement("div");
  player.className = "music-player";

  player.innerHTML = `
    <div class="music-volume-panel">
      <label class="music-volume-label" for="portfolio-music-volume">Volume</label>
      <input id="portfolio-music-volume" class="music-volume"
        type="range" min="0" max="1" step="0.01"
        value="0.45" aria-label="Background music volume">
      <span class="music-volume-value">45%</span>
    </div>

    <button type="button" class="music-toggle"
      aria-label="Play background jazz music" aria-pressed="false">
      ${icon("volume-2")}<span>Music</span>
    </button>
  `;

  document.body.appendChild(player);

  const control = player.querySelector(".music-toggle");
  const volumeSlider = player.querySelector(".music-volume");
  const volumeValue = player.querySelector(".music-volume-value");

  let soundUnlocked = false;

  const update = playing => {
    control.innerHTML = `
      ${icon(playing ? "volume-2" : "volume-x")}
      <span>${playing ? "Music on" : "Music"}</span>
    `;

    control.setAttribute(
      "aria-label",
      playing ? "Pause background jazz music" : "Play background jazz music"
    );

    control.setAttribute("aria-pressed", String(playing));
    control.classList.toggle("is-playing", playing);
  };

  const startMusic = async () => {
    try {
      backgroundMusic.muted = false;
      await backgroundMusic.play();
      update(true);
      return true;
    } catch (error) {
      update(false);
      return false;
    }
  };

  // Attempt muted autoplay on page load.
  backgroundMusic.muted = true;

  backgroundMusic.play().then(() => {
    update(true);
  }).catch(() => {
    backgroundMusic.muted = false;
    update(false);
  });

  // Enable audible playback after the visitor's first interaction.
  const unlockMusic = async () => {
    if (soundUnlocked) return;

    soundUnlocked = true;
    backgroundMusic.muted = false;

    if (backgroundMusic.paused) {
      await startMusic();
    } else {
      update(true);
    }

    document.removeEventListener("pointerdown", unlockMusic);
    document.removeEventListener("keydown", unlockMusic);
  };

  document.addEventListener("pointerdown", unlockMusic);
  document.addEventListener("keydown", unlockMusic);

  // Manual music toggle.
  control.addEventListener("click", async () => {
    soundUnlocked = true;

    if (backgroundMusic.paused) {
      await startMusic();
    } else {
      backgroundMusic.pause();
      update(false);
    }
  });

  // Volume control.
  volumeSlider.addEventListener("input", () => {
    backgroundMusic.volume = Number(volumeSlider.value);
    volumeValue.textContent =
      `${Math.round(backgroundMusic.volume * 100)}%`;
  });

  backgroundMusic.addEventListener("pause", () => update(false));
  backgroundMusic.addEventListener("play", () => update(true));
}

}

function pauseMusicForVideo() {
  musicWasPlayingBeforeVideo = !!backgroundMusic && !backgroundMusic.paused;
  if (musicWasPlayingBeforeVideo) backgroundMusic.pause();
}
function resumeMusicAfterVideo() {
  if (musicWasPlayingBeforeVideo && backgroundMusic) {
    backgroundMusic.play().catch(() => {});
  }
  musicWasPlayingBeforeVideo = false;
}

/* ---------------- EVENTS ---------------- */

document.addEventListener("click", e => {
  const btn = e.target.closest("[data-open]");
  if (!btn) return;
  const kind = btn.dataset.open;
  const index = Number(btn.dataset.index);
  if (kind === "crm") {
    const p = CRM.projects[index];
    openLightbox([{ kind: "image", src: p.shot, caption: p.title }], 0);
  } else if (kind === "gallery") {
    const name = btn.dataset.group;
    const items = GALLERIES[name].filter(g => g.src).map(g => ({ kind: "image", src: g.src, caption: g.caption }));
    const current = GALLERIES[name][index];
    openLightbox(items, Math.max(0, items.findIndex(i => i.src === current.src)));
  } else if (kind === "video") {
    openLightbox(videoItems(), index);
  }
});

document.addEventListener("change", e => {
  const input = e.target.closest("input[data-upload]");
  if (!input || !input.files.length) return;
  const name = input.dataset.upload;
  [...input.files].forEach(file => {
    GALLERIES[name].push({ src: URL.createObjectURL(file), caption: file.name.replace(/\.[^.]+$/, "") });
  });
  input.value = "";
  paintGallery(name);
});

function initFilters() {
  const root = $("#videos-root");
  root.addEventListener("click", e => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    const f = b.dataset.filter;
    root.querySelectorAll("[data-filter]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    root.querySelectorAll(".video-card").forEach(card => {
      card.hidden = !(f === "all" || card.dataset.cat === f);
    });
  });
}

function initNav() {
  const nav = $("#nav");
  const toggle = $("#menuToggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  document.querySelectorAll("#navLinks a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  const links = [...document.querySelectorAll("#navLinks a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main > section").forEach(s => spy.observe(s));
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach(el => io.observe(el));
}

/* ---------------- BOOT ---------------- */

function boot() {
  renderHero();
  renderAbout();
  renderCRM();
  renderAnalytics();
  renderVideos();
  renderWebDev();
  renderCommitment();
  renderContact();
  ["crm", "analytics"].forEach(paintGallery);
  initLightbox();
  initCaseStudies();
  initThesisCarousels();
  initBackgroundMusic();
  initNav();
  initFilters();
  initReveal();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
