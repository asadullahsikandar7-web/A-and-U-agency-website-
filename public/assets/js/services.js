/* =========================================================
   SERVICES CATALOGUE — edit this file to manage all services.

   Structure:  Group  →  Category  →  Items (individual services)

   • Group     = a top-level heading (Development, Designing & Creative, …).
                 Shown as a column in the menu and a section on /services.
   • Category  = one service page (/service?id=<id>).
       id        unique, lowercase-with-dashes. Used in links: do not change once live.
       icon      icon name from ICONS in main.js (falls back to a sparkle).
       title     short name used in menus, cards, forms and the calculator.
       price     starting price (service page + pricing calculator). 0 = "Request a Quote".
                 All prices are 0 until the founders approve real rates (PENDING).
       featured  true = shown in the home page carousel and footer.
       short     one-line summary for cards.
       description, features   used on the service page.
       items     every individual service in this category.

   To ADD a service:      add a line to the right category's `items`.
   To ADD a category:     copy a category block into a group and give it a new id.
   To HIDE a category:    add `hidden: true` (it disappears everywhere). Works on a whole group too.
   To MOVE / REORDER:     move the block — menus and pages follow the order here.

   ========================================================= */
SITE.serviceGroups = [
  /* =====================================================
     1. DEVELOPMENT
     ===================================================== */
  {
    id: "development",
    title: "Development",
    eyebrow: "Build",
    intro: "Websites, web apps, mobile apps, software, AI and automation — engineered to be fast, secure and built to scale.",
    services: [
      {
        id: "website-development", icon: "code", title: "Website Development", price: 0, featured: true,
        short: "Fast, responsive and SEO-ready websites for every type of business.",
        description: "From one-page sites to large corporate and university portals, we build websites that look great on every device, load fast and turn visitors into customers. We also look after them once they are live: speed, security, backups and maintenance.",
        features: ["WordPress, Shopify & custom code", "Mobile-first & responsive", "Speed & SEO optimisation", "Domain, hosting & deployment", "Security, backups & maintenance", "Ongoing maintenance options"],
        items: [
          "Business Website Development", "Corporate Website Development", "Personal Portfolio Website Development",
          "Professional Portfolio Website Development", "E-commerce Website Development", "Educational Website Development",
          "School & College Website Development", "University Website Development", "Academy Website Development",
          "Restaurant Website Development", "Real Estate Website Development", "Agency Website Development",
          "Blog Website Development", "News & Magazine Website Development", "Landing Page Development",
          "One-Page Website Development", "Booking & Appointment Website Development", "Membership Website Development",
          "Non-Profit Organization Website Development", "Custom Website Development", "Website Redesign & Revamp",
          "Website Maintenance & Management", "Website Bug Fixing", "Website Speed Optimization",
          "Website Security & Protection", "Website Migration", "Domain & Hosting Setup", "Website Deployment",
          "Website Backup & Recovery", "Responsive Website Development"
        ]
      },
      {
        id: "web-application-development", icon: "window", title: "Web Application Development", price: 0, featured: true,
        short: "Custom web apps, SaaS platforms, portals and business systems.",
        description: "We design and build secure, scalable web applications that run your business — from SaaS products and customer portals to CRMs, ERPs, LMS platforms and POS systems.",
        features: ["SaaS & custom platforms", "Admin & customer dashboards", "Portals for students, staff & clients", "CRM, ERP, LMS & POS systems", "Progressive Web Apps (PWA)", "Role-based access & secure payments"],
        items: [
          "Custom Web Application Development", "SaaS Application Development", "Progressive Web Application (PWA)",
          "Admin Dashboard Development", "Customer Dashboard Development", "Business Management Applications",
          "Student Portal Development", "Employee Portal Development", "Customer Portal Development",
          "Online Examination Systems", "Learning Management Systems (LMS)", "Appointment Management Systems",
          "Booking Management Systems", "Inventory Management Systems", "Point of Sale (POS) Systems",
          "Customer Relationship Management (CRM)", "Enterprise Resource Planning (ERP)", "Document Management Systems",
          "Payment Management Systems", "Custom Web-Based Platforms"
        ]
      },
      {
        id: "mobile-app-development", icon: "phone", title: "Mobile App Development", price: 0, featured: true,
        short: "Native and cross-platform apps for iOS and Android.",
        description: "From idea to App Store and Google Play, we build mobile apps users love. We work native or cross-platform with Flutter and React Native, and handle the backend, testing, publishing and updates.",
        features: ["iOS & Android apps", "Flutter / React Native", "Backend & API integration", "Testing & debugging", "App Store & Play Store publishing", "Maintenance & updates"],
        items: [
          "Android Application Development", "iOS Application Development", "Cross-Platform App Development",
          "Flutter App Development", "React Native App Development", "Business Application Development",
          "E-commerce App Development", "Educational App Development", "Food Delivery App Development",
          "Ride Booking App Development", "Healthcare App Development", "Finance App Development",
          "Social Networking App Development", "Service Booking App Development", "Chat & Messaging App Development",
          "Utility Application Development", "Mobile App Backend Development", "Mobile API Integration",
          "App Testing & Debugging", "App Maintenance & Updates", "App Deployment & Publishing"
        ]
      },
      {
        id: "software-development", icon: "monitor", title: "Software Development", price: 0,
        short: "Desktop and management software tailored to how you work.",
        description: "Custom desktop and management software for schools, hospitals, restaurants, hotels, pharmacies and businesses of every size: billing, payroll, inventory, attendance and more, all in one place.",
        features: ["Custom desktop & Windows apps", "School, hospital & hotel systems", "Billing, payroll & inventory", "CRM & ERP software", "Automation & databases", "Ongoing maintenance & support"],
        items: [
          "Custom Software Development", "Desktop Application Development", "Windows Application Development",
          "Business Management Software", "School Management Software", "College Management Software",
          "University Management Software", "Hospital Management Software", "Restaurant Management Software",
          "Hotel Management Software", "Inventory Management Software", "Employee Management Software",
          "Attendance Management Software", "Payroll Management Software", "Billing & Invoicing Software",
          "Library Management Software", "Pharmacy Management Software", "CRM Software", "ERP Software",
          "Automation Software", "Database Management Systems", "Software Maintenance & Support"
        ]
      },
      {
        id: "ecommerce-development", icon: "cart", title: "E-commerce Development", price: 0, featured: true,
        short: "Shopify, WooCommerce and custom online stores that sell.",
        description: "We set up and build online stores that are easy to manage and built to convert, with payments, shipping, inventory and order management connected and working from day one.",
        features: ["Shopify & WooCommerce", "Custom e-commerce builds", "Payment gateway integration", "Shipping & inventory integration", "Multi-vendor marketplaces", "Store maintenance"],
        items: [
          "Shopify Store Development", "WooCommerce Development", "Custom E-commerce Development",
          "Online Shopping Website Development", "Online Store Setup", "Product Catalog Integration",
          "Shopping Cart Development", "Checkout System Development", "Payment Gateway Integration",
          "Order Management Systems", "Inventory Integration", "Shipping & Delivery Integration",
          "Multi-Vendor Marketplace Development", "E-commerce Dashboard Development", "E-commerce Store Maintenance"
        ]
      },
      {
        id: "backend-api-database", icon: "database", title: "Backend, API & Database", price: 0,
        short: "Robust backends, APIs and databases that power your products.",
        description: "Secure, well-documented backends and APIs, plus database design, optimisation and migration. We also build authentication, payments and real-time features.",
        features: ["REST & GraphQL APIs", "Third-party & payment APIs", "Database design & optimisation", "Authentication & roles", "Cloud databases", "Real-time & WebSockets"],
        items: [
          "Backend Development", "REST API Development", "GraphQL API Development", "API Integration",
          "Third-Party API Integration", "Database Design", "Database Development", "Database Optimization",
          "Database Migration", "Authentication Systems", "Authorization & Role Management", "Payment API Integration",
          "Cloud Database Integration", "Real-Time Application Development", "WebSocket Integration"
        ]
      },
      {
        id: "ai-machine-learning", icon: "brain", title: "AI & Machine Learning", price: 0, featured: true,
        short: "AI chatbots, assistants and machine learning that work for your business.",
        description: "We put AI to practical use: chatbots and virtual assistants for websites and WhatsApp, document processing, recommendations, computer vision, speech and custom models connected to your systems.",
        features: ["Website & WhatsApp chatbots", "AI virtual & voice assistants", "NLP & computer vision", "Predictive analytics", "AI document processing", "Custom AI integrations"],
        items: [
          "AI Chatbot Development", "Website AI Chatbot Integration", "WhatsApp Chatbot Development",
          "AI Virtual Assistant Development", "AI Voice Assistant Development", "AI Customer Support Systems",
          "Machine Learning Model Development", "Predictive Analytics Solutions", "Recommendation Systems",
          "Natural Language Processing (NLP)", "Computer Vision Solutions", "Image Recognition Systems",
          "Speech Recognition Systems", "Text-to-Speech Integration", "Speech-to-Text Integration",
          "AI Content Generation Systems", "AI Document Processing", "AI API Integration",
          "Custom AI Model Integration", "AI Business Automation"
        ]
      },
      {
        id: "automation-robotics", icon: "robot", title: "Automation & Robotics", price: 0,
        short: "Automate repetitive work and connect software with hardware.",
        description: "Save hours every week with business, email, WhatsApp and social media automation. We also build IoT, robotics and Arduino or Raspberry Pi solutions that connect software to the physical world.",
        features: ["Business & workflow automation", "RPA & data entry automation", "Email, WhatsApp & social automation", "IoT & smart devices", "Robotics programming", "Arduino & Raspberry Pi"],
        items: [
          "Business Process Automation", "Workflow Automation", "Robotic Process Automation (RPA)", "Email Automation",
          "WhatsApp Automation", "Social Media Automation", "Data Entry Automation", "Report Generation Automation",
          "AI Workflow Integration", "IoT Application Development", "Smart Device Integration", "Robotics Programming",
          "Robot Control Systems", "Autonomous Robot Solutions", "Sensor Integration", "Raspberry Pi Projects",
          "Arduino-Based Solutions", "Hardware & Software Integration"
        ]
      },
      {
        id: "cloud-deployment", icon: "cloud", title: "Cloud & Deployment", price: 0,
        short: "Hosting, servers, domains and deployment, set up and managed.",
        description: "We set up and manage your domains, hosting, VPS and cloud servers, with SSL, backups, CI/CD pipelines and performance monitoring, so your apps stay fast and online.",
        features: ["Domain & hosting setup", "VPS & cloud servers", "Free SSL installation", "CI/CD pipelines", "Backups & monitoring", "Linux server management"],
        items: [
          "Cloud Application Deployment", "Server Configuration", "Web Hosting Setup", "Domain Configuration",
          "VPS Setup", "Cloud Database Setup", "SSL Certificate Installation", "Website Deployment",
          "Application Deployment", "CI/CD Pipeline Setup", "Server Maintenance", "Cloud Backup Solutions",
          "Website Performance Monitoring", "Linux Server Management"
        ]
      },
      {
        id: "testing-maintenance", icon: "shield", title: "Testing & Maintenance", price: 0,
        short: "QA, security audits and ongoing support for peace of mind.",
        description: "Thorough testing of websites, apps and software, plus security audits, bug fixing and regular maintenance so your product stays reliable and safe.",
        features: ["Manual & functional testing", "UI, API & performance testing", "Quality assurance (QA)", "Security audits & vulnerability checks", "Bug fixing", "Maintenance & technical support"],
        items: [
          "Website Testing", "Web Application Testing", "Mobile Application Testing", "Software Testing",
          "Manual Testing", "Functional Testing", "UI Testing", "API Testing", "Compatibility Testing",
          "Performance Testing", "Quality Assurance (QA)", "Website Security Audits", "Vulnerability Assessment",
          "Software Bug Fixing", "Security Configuration", "Regular Maintenance", "Backup & Recovery", "Technical Support"
        ]
      }
    ]
  },

  /* =====================================================
     2. DESIGNING & CREATIVE
     ===================================================== */
  {
    id: "design",
    title: "Designing & Creative",
    eyebrow: "Create",
    intro: "Branding, UI/UX, print, social media, video and motion: creative work that makes your brand stand out.",
    services: [
      {
        id: "graphic-design-branding", icon: "pen", title: "Graphic Design & Branding", price: 0, featured: true,
        short: "Logos and brand identities that make you unforgettable.",
        description: "Your brand is the first impression. We create logos, brand identities, colour palettes, typography and brand guidelines that show who you are, and we refresh existing brands too.",
        features: ["Logo design (all styles)", "Brand identity & guidelines", "Colour palette & typography", "Stationery & icons", "Logo redesign & modernisation", "Brand refresh & redesign"],
        items: [
          "Business Logo Design", "Company Logo Design", "Startup Logo Design", "Personal Logo Design",
          "Minimalist Logo Design", "3D Logo Design", "Typography Logo Design", "Mascot Logo Design",
          "Brand Identity Design", "Brand Guidelines Design", "Brand Color Palette Design", "Brand Typography Design",
          "Corporate Identity Design", "Brand Style Guide Design", "Business Stationery Design", "Brand Icon Design",
          "Visual Identity Design", "Logo Redesign", "Logo Modernization", "Brand Refresh Design"
        ]
      },
      {
        id: "website-designing", icon: "layout", title: "Website Designing", price: 0,
        short: "Beautiful, conversion-focused website designs for any industry.",
        description: "Modern website designs for any industry, from wireframes and prototypes to final responsive layouts, ready for development.",
        features: ["Homepage & full-site design", "Wireframes & prototypes", "Responsive layouts", "Landing & one-page designs", "Website banners", "Redesign of existing sites"],
        items: [
          "Business Website UI Design", "Corporate Website Design", "Portfolio Website Design", "Personal Website Design",
          "E-commerce Website Design", "Educational Website Design", "School Website Design", "University Website Design",
          "Restaurant Website Design", "Real Estate Website Design", "Agency Website Design", "Landing Page Design",
          "One-Page Website Design", "Blog Website Design", "News Website Design", "Website Homepage Design",
          "Website Redesign", "Website Responsive Layout Design", "Website Banner Design", "Website Wireframe Design",
          "Website Prototype Design"
        ]
      },
      {
        id: "mobile-app-designing", icon: "phoneDesign", title: "Mobile App Designing", price: 0,
        short: "Intuitive Android and iOS app designs users love.",
        description: "Complete mobile app design, from UX flows and wireframes to pixel-perfect screens, app icons and full design systems, for Android and iOS.",
        features: ["Android & iOS UI", "UX, wireframes & prototypes", "Onboarding, login & dashboards", "Industry-specific app UI", "App icon design", "Mobile design systems"],
        items: [
          "Android App UI Design", "iOS App UI Design", "Mobile App UX Design", "Mobile App Wireframing",
          "Mobile App Prototyping", "App Splash Screen Design", "App Onboarding Screen Design",
          "Login & Signup Screen Design", "Dashboard Screen Design", "Home Screen Design", "Profile Screen Design",
          "E-commerce App UI Design", "Food Delivery App UI Design", "Educational App UI Design",
          "Healthcare App UI Design", "Finance App UI Design", "Social Media App UI Design", "Booking App UI Design",
          "App Icon Design", "App Redesign", "Mobile Design System Creation"
        ]
      },
      {
        id: "ui-ux-design", icon: "layers", title: "UI/UX Design", price: 0, featured: true,
        short: "Research-led interfaces for web apps, SaaS and dashboards.",
        description: "We design interfaces that are easy to use and good to look at. Our process covers UX research, user journeys and prototypes, and ends in polished Figma designs and design systems for web apps, dashboards and software.",
        features: ["UX research & usability testing", "User journeys & flows", "SaaS, CRM & ERP dashboards", "Interactive Figma prototypes", "Design systems", "Interface redesign"],
        items: [
          "User Interface Design", "User Experience Design", "Web Application UI Design", "Desktop Application UI Design",
          "SaaS Dashboard Design", "Admin Panel Design", "CRM Dashboard Design", "ERP Dashboard Design",
          "Data Visualization Interface Design", "Wireframe Creation", "Interactive Prototype Design",
          "User Journey Mapping", "User Flow Design", "Design System Development", "Figma UI Design", "UX Research",
          "Usability Testing", "Interface Redesign", "Responsive Interface Design"
        ]
      },
      {
        id: "business-corporate-design", icon: "briefcase", title: "Business & Corporate Design", price: 0,
        short: "Business cards, company profiles, decks and stationery.",
        description: "Professional business materials that build trust: business cards, company profiles, proposals, pitch decks, letterheads, invoices and annual reports.",
        features: ["Business & digital cards", "Company profiles", "Proposals & pitch decks", "Letterheads & invoices", "ID & membership cards", "Annual reports"],
        items: [
          "Business Card Design", "Visiting Card Design", "Digital Business Card Design", "Company Profile Design",
          "Corporate Profile Design", "Business Proposal Design", "Letterhead Design", "Invoice Design",
          "Quotation Template Design", "Email Signature Design", "Employee ID Card Design", "Membership Card Design",
          "Presentation Design", "Corporate Presentation Design", "Business Pitch Deck Design", "Annual Report Design",
          "Company Portfolio Design", "Office Stationery Design"
        ]
      },
      {
        id: "brochure-print-design", icon: "print", title: "Brochure, Pamphlet & Print", price: 0,
        short: "Brochures, flyers, posters, menus, invitations and more.",
        description: "Print-ready designs for every occasion: brochures, flyers, catalogues, menus, invitations, certificates, magazines and book covers, all delivered in print-ready files.",
        features: ["Bi-fold, tri-fold & multi-page brochures", "Flyers, leaflets & posters", "Catalogues & booklets", "Menus & invitations", "Certificates & calendars", "Print-ready files"],
        items: [
          "Brochure Design", "Bi-Fold Brochure Design", "Tri-Fold Brochure Design", "Multi-Page Brochure Design",
          "Corporate Brochure Design", "Product Brochure Design", "Service Brochure Design", "Pamphlet Design",
          "Promotional Pamphlet Design", "Flyer Design", "Leaflet Design", "Poster Design", "Catalogue Design",
          "Product Catalogue Design", "Booklet Design", "Magazine Design", "Newsletter Design", "Menu Card Design",
          "Invitation Card Design", "Wedding Card Design", "Event Invitation Design", "Certificate Design",
          "Calendar Design", "Greeting Card Design", "Book Cover Design", "Report Design", "PDF Document Design"
        ]
      },
      {
        id: "social-media-designing", icon: "grid", title: "Social Media Designing", price: 0,
        short: "Scroll-stopping posts, stories, covers and thumbnails.",
        description: "On-brand creatives for every platform: Facebook, Instagram, LinkedIn, X, YouTube, TikTok and Pinterest. Choose single posts, carousels, templates or a complete feed design.",
        features: ["Posts, stories & carousels", "Covers, banners & thumbnails", "Reusable templates", "Festival & promotional posts", "Infographics", "Grid & highlight covers"],
        items: [
          "Facebook Post Design", "Instagram Post Design", "Instagram Story Design", "Instagram Carousel Design",
          "Facebook Cover Design", "Facebook Profile Branding", "LinkedIn Post Design", "LinkedIn Banner Design",
          "Twitter/X Post Design", "YouTube Thumbnail Design", "YouTube Channel Banner Design", "TikTok Cover Design",
          "Pinterest Pin Design", "Social Media Template Design", "Promotional Post Design", "Festival Post Design",
          "Educational Post Design", "Informational Post Design", "Motivational Quote Design",
          "Social Media Infographic Design", "Social Media Grid Design", "Social Media Highlight Cover Design"
        ]
      },
      {
        id: "advertising-creative-design", icon: "megaphone", title: "Advertising Creative Design", price: 0,
        short: "High-converting ad creatives for Meta, Google, TikTok and more.",
        description: "Ad creatives designed to perform: built for each platform's specs, tested for clicks and matched to your campaign goal, whether that is awareness, leads or sales.",
        features: ["Meta, Google & YouTube ads", "TikTok & LinkedIn ads", "Display & website banners", "Sale & promotional campaigns", "Lead gen & retargeting creatives", "E-commerce ads"],
        items: [
          "Meta Ads Creative Design", "Facebook Ads Design", "Instagram Ads Design", "Google Ads Banner Design",
          "YouTube Ads Creative Design", "TikTok Ads Creative Design", "LinkedIn Ads Creative Design", "Display Ad Design",
          "Website Advertising Banner Design", "Promotional Campaign Design", "Discount & Sale Poster Design",
          "Product Advertisement Design", "Lead Generation Ad Design", "Brand Awareness Ad Design",
          "Retargeting Ad Creative Design", "Marketing Campaign Graphics", "E-commerce Advertisement Design",
          "Digital Marketing Banner Design"
        ]
      },
      {
        id: "packaging-product-design", icon: "box", title: "Packaging & Product Design", price: 0,
        short: "Packaging, labels and product graphics that sell on the shelf.",
        description: "Packaging and product graphics that stand out on shelves and online marketplaces: boxes, labels, mockups and Amazon-ready product images.",
        features: ["Box & food packaging", "Labels, stickers & tags", "Cosmetic packaging", "Product mockups", "Amazon product images", "Product infographics"],
        items: [
          "Product Packaging Design", "Food Packaging Design", "Box Packaging Design", "Bottle Label Design",
          "Product Label Design", "Cosmetic Packaging Design", "Shopping Bag Design", "Product Sticker Design",
          "Product Tag Design", "Product Mockup Design", "Product Presentation Design", "Amazon Product Image Design",
          "E-commerce Product Graphics", "Product Infographic Design", "Packaging Branding Design"
        ]
      },
      {
        id: "video-editing-creation", icon: "video", title: "Video Editing & Creation", price: 0, featured: true,
        short: "Reels, YouTube videos, ads and brand films: edited to perform.",
        description: "Professional editing and video production for social media, YouTube, businesses and events. We handle short reels, long-form content, explainers and AI-generated videos.",
        features: ["Reels, TikTok & Shorts", "YouTube & podcast editing", "Corporate & promo videos", "Wedding & event highlights", "Explainer & tutorial videos", "AI & faceless videos"],
        items: [
          "Professional Video Editing", "YouTube Video Editing", "Instagram Reels Editing", "TikTok Video Editing",
          "Facebook Video Editing", "Short-Form Video Editing", "Long-Form Video Editing", "Podcast Video Editing",
          "Interview Video Editing", "Documentary Video Editing", "Cinematic Video Editing", "Wedding Video Editing",
          "Event Highlight Video Editing", "Travel Video Editing", "Educational Video Editing", "Corporate Video Editing",
          "Promotional Video Editing", "Product Advertisement Video Creation", "Business Introduction Video Creation",
          "Brand Story Video Creation", "Explainer Video Creation", "Tutorial Video Creation", "AI Video Creation",
          "Faceless YouTube Video Creation", "Social Media Video Creation"
        ]
      },
      {
        id: "motion-graphics-animation", icon: "motion", title: "Motion Graphics & Animation", price: 0,
        short: "2D/3D animation, logo reveals and motion graphics.",
        description: "Motion graphics and animation that bring your brand to life: logo animations, explainer videos, kinetic typography, character animation and visual effects.",
        features: ["2D & 3D animation", "Logo animation & intros", "Animated explainers", "Kinetic typography", "Character & product animation", "Visual effects"],
        items: [
          "2D Animation", "3D Animation", "Logo Animation", "Animated Logo Intro", "Animated Explainer Videos",
          "Motion Graphics Design", "Typography Animation", "Kinetic Typography", "Animated Social Media Posts",
          "Animated Advertisements", "Intro & Outro Animation", "Lower Third Animation", "Video Transitions",
          "Visual Effects", "Animated Presentations", "Character Animation", "Infographic Animation",
          "Product Animation", "App Promotional Animation", "Website Animation"
        ]
      },
      {
        id: "photo-editing", icon: "image", title: "Photo Editing", price: 0,
        short: "Retouching, background removal and AI-powered image editing.",
        description: "Professional photo editing for products, portraits and social media. We offer retouching, colour grading, background removal, restoration and AI image generation.",
        features: ["Retouching & enhancement", "Background removal & replacement", "Colour correction & grading", "Product photo editing", "Photo restoration", "AI image generation"],
        items: [
          "Professional Photo Editing", "Photo Retouching", "Background Removal", "Background Replacement",
          "Image Enhancement", "Color Correction", "Color Grading", "Portrait Editing", "Product Photo Editing",
          "Image Manipulation", "Photo Restoration", "Photo Collage Design", "Social Media Photo Editing",
          "Creative Image Composition", "AI Image Generation", "AI Photo Enhancement"
        ]
      },
      {
        id: "presentation-document-design", icon: "presentation", title: "Presentation & Document Design", price: 0,
        short: "Pitch decks, presentations, resumes and e-books.",
        description: "Presentations and documents that communicate clearly and look professional: pitch decks, training slides, resumes, e-books and study material.",
        features: ["PowerPoint & Google Slides", "Pitch & investor decks", "Training & educational slides", "Resume, CV & cover letter", "E-books & PDF guides", "Study material design"],
        items: [
          "PowerPoint Presentation Design", "Google Slides Presentation Design", "Business Presentation Design",
          "Educational Presentation Design", "University Presentation Design", "Pitch Deck Design",
          "Investor Presentation Design", "Project Presentation Design", "Training Presentation Design",
          "Infographic Presentation Design", "Resume Design", "CV Design", "Cover Letter Design",
          "Professional Portfolio Design", "E-book Design", "PDF Guide Design", "Digital Workbook Design",
          "Assignment Cover Page Design", "Notes & Study Material Design"
        ]
      },
      {
        id: "outdoor-large-format-design", icon: "billboard", title: "Outdoor & Large-Format Design", price: 0,
        short: "Billboards, signboards, standees and event branding.",
        description: "Large-format designs that are seen from a distance: billboards, shop signs, standees, exhibition stands, event backdrops and vehicle branding.",
        features: ["Billboards & hoardings", "Shop signboards", "Roll-up standees", "Exhibition & trade show graphics", "Event & stage backdrops", "Vehicle & wall branding"],
        items: [
          "Flex Banner Design", "Billboard Design", "Shop Signboard Design", "Roll-Up Standee Design",
          "Exhibition Stand Design", "Event Backdrop Design", "Stage Banner Design", "Wall Branding Design",
          "Vehicle Branding Design", "Promotional Display Design", "Hoarding Design", "Trade Show Graphics"
        ]
      }
    ]
  },

  /* =====================================================
     3. MARKETING & GROWTH  (your original marketing services)
     ===================================================== */
  {
    id: "marketing",
    hidden: true,   // PENDING: founders to confirm delivery capability before showing this group
    title: "Marketing & Growth",
    eyebrow: "Grow",
    intro: "SEO, social media, paid ads and content that bring traffic, leads and sales.",
    services: [
      {
        id: "digital-marketing", icon: "target", title: "Digital Marketing", price: 0, featured: true,
        short: "Data-driven campaigns that turn attention into revenue.",
        description: "We plan and run full-funnel marketing strategies that grow traffic, leads and sales, with clear monthly reporting so you always know your ROI.",
        features: ["Marketing strategy", "Funnel & landing pages", "Email marketing", "Influencer marketing", "Analytics & reporting", "Conversion optimisation"],
        items: ["Marketing Strategy", "Funnel & Landing Pages", "Email Marketing", "Influencer Marketing", "Analytics & Reporting", "Conversion Rate Optimisation"]
      },
      {
        id: "seo", icon: "search", title: "Search Engine Optimization", price: 0, featured: true,
        short: "Rank higher on Google and get found by customers who are ready to buy.",
        description: "Technical, on-page and off-page SEO that improves your rankings sustainably. We focus on keywords that bring real business, not just traffic.",
        features: ["Keyword research", "Technical SEO audit", "On-page optimisation", "Link building", "Local SEO & Google Business", "Monthly ranking reports"],
        items: ["Keyword Research", "Technical SEO Audit", "On-Page SEO", "Off-Page SEO & Link Building", "Local SEO & Google Business Profile", "E-commerce SEO", "Monthly Ranking Reports"]
      },
      {
        id: "social-media-marketing", icon: "share", title: "Social Media Marketing", price: 0,
        short: "Grow and engage your audience on Facebook, Instagram, TikTok and LinkedIn.",
        description: "We manage your social presence end to end, covering content calendars, posting, community management and paid ads that build loyal audiences.",
        features: ["Content calendar", "Post & reel creation", "Community management", "Paid social ads", "Influencer collaborations", "Performance reports"],
        items: ["Social Media Management", "Content Calendar Planning", "Community Management", "Paid Social Ads", "Influencer Collaborations", "Social Media Performance Reports"]
      },
      {
        id: "ppc-advertising", icon: "click", title: "PPC Advertising", price: 0,
        short: "Google & Meta ads that generate leads from day one.",
        description: "Certified ad specialists set up, manage and optimise your paid campaigns to lower cost-per-lead and maximise return on ad spend.",
        features: ["Google Search & Display", "Meta (Facebook/Instagram) ads", "Retargeting campaigns", "A/B testing", "Conversion tracking", "Budget optimisation"],
        items: ["Google Search Ads", "Google Display Ads", "Meta (Facebook & Instagram) Ads", "Retargeting Campaigns", "A/B Testing", "Conversion Tracking Setup", "Ad Budget Optimisation"]
      },
      {
        id: "content-creation", icon: "camera", title: "Content & Photography", price: 0,
        short: "Product photography, UGC videos and copy that sells.",
        description: "High-quality visual and written content for your website, store and socials: product shoots, UGC-style videos and conversion-focused copywriting.",
        features: ["Product photography", "UGC & CGI videos", "Copywriting", "Blog articles", "Corporate shoots", "Content strategy"],
        items: ["Product Photography", "Corporate Photo Shoots", "UGC Video Creation", "CGI Product Videos", "Website Copywriting", "Blog Article Writing"]
      },
      {
        id: "youtube-automation", icon: "play", title: "YouTube Automation", price: 0,
        short: "Done-for-you YouTube channels, from research to upload.",
        description: "We research niches, write scripts, produce voice-overs and edit videos so your channel grows consistently while you focus on your business.",
        features: ["Niche research", "Script writing", "Voice-over & editing", "Thumbnails & SEO", "Upload scheduling", "Channel growth strategy"],
        items: ["Niche Research", "Script Writing", "Voice-Over Production", "Video Editing for YouTube", "Thumbnails & YouTube SEO", "Upload Scheduling", "Channel Growth Strategy"]
      }
    ]
  }
];

/* Old service links that now point to a new category (keeps existing links working). */
SITE.serviceAliases = {
  "app-development": "mobile-app-development",
  "graphic-design": "graphic-design-branding",
  "domain-hosting": "cloud-deployment"
};
