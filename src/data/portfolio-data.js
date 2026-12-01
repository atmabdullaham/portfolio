/**
 * Portfolio Data
 *
 * Centralized data structure for the portfolio website.
 * All content is managed here for easy updates without touching component code.
 */

export const portfolioData = {
  // Personal Information & Branding
  name: "A.T.M. Abdullah Al Mamun",
  shortName: "ATM Abdullah",
  monogram: "ATM",
  designation: "Frontend & Full-Stack Web Developer",
  tagline: "Designing calm, resilient interfaces with editorial clarity and full-stack depth.",
  location: "Dhaka, Bangladesh",
  availability: "Open to select opportunities",
  photo: "/images/profile-photo.jpg",
  resumeUrl: "https://drive.google.com/file/d/13OHO4a57bee0_Oxrij1MOTvwiGHralu-/view",

  // Social Media Links
  socialLinks: [
    {
      platform: "github",
      url: "https://github.com/atmabdullaham",
      icon: "Github",
    },
    {
      platform: "linkedin",
      url: "https://www.linkedin.com/in/atm-abdullah",
      icon: "Linkedin",
    },
    {
      platform: "facebook",
      url: "https://www.facebook.com/atmabdullaham",
      icon: "Facebook",
    },
  ],

  // Editorial About Me Content
  about: {
    pullQuote:
      "Clean code, thoughtful architecture, and quiet attention to detail turn complex workflows into effortless experiences.",
    highlights: [
      { label: "Years Building", value: "05+" },
      { label: "Shipped Products", value: "10+" },
      { label: "Core Focus", value: "MERN & UI" },
    ],
    journey:
      "I started my programming journey 5 years ago when I built my first website for a local business. What began as a curiosity quickly turned into a passion. I've since worked with various technologies, from frontend frameworks to backend systems, always eager to learn and grow. My journey has taken me through freelance projects, startup environments, and collaborative team settings, each experience shaping my approach to problem-solving and software development.",
    workPreferences:
      "I thrive on building user-centric applications that solve real-world problems. I particularly enjoy working on projects that challenge me to think creatively about both the technical implementation and the user experience. I love collaborating with cross-functional teams, where I can contribute my technical expertise while learning from designers, product managers, and other developers. Clean code, thoughtful architecture, and attention to detail are values I bring to every project.",
    hobbies:
      "When I'm not coding, you'll find me exploring the outdoors through hiking and photography. I'm an avid reader of science fiction and technology blogs, always staying curious about emerging trends. I also enjoy contributing to open-source projects and mentoring aspiring developers in my local tech community. On weekends, I experiment with new recipes in the kitchen – I find that cooking and coding share a surprising amount of creative problem-solving!",
  },

  // Skills
  skills: [
    // Frontend Skills
    {
      name: "React",
      category: "frontend",
      icon: "react",
    },
    {
      name: "JavaScript",
      category: "frontend",
      icon: "javascript",
    },
    {
      name: "HTML5",
      category: "frontend",
      icon: "html5",
    },
    {
      name: "CSS3",
      category: "frontend",
      icon: "css3",
    },
    {
      name: "Tailwind CSS",
      category: "frontend",
      icon: "tailwind",
    },
    {
      name: "Next.js",
      category: "frontend",
      icon: "nextjs",
    },

    // Backend Skills
    {
      name: "Node.js",
      category: "backend",
      icon: "nodejs",
    },
    {
      name: "Express",
      category: "backend",
      icon: "express",
    },
    {
      name: "MongoDB",
      category: "backend",
      icon: "mongodb",
    },
    {
      name: "REST APIs",
      category: "backend",
      icon: "api",
    },

    // Tools
    {
      name: "Git",
      category: "tools",
      icon: "git",
    },
    {
      name: "Docker",
      category: "tools",
      icon: "docker",
    },
    {
      name: "VS Code",
      category: "tools",
      icon: "vscode",
    },
    {
      name: "Figma",
      category: "tools",
      icon: "figma",
    },
    {
      name: "Vercel",
      category: "tools",
      icon: "vercel",
    },
  ],

  // Education (optional)
  education: [
    {
      institution: "State University",
      degree: "Bachelor of Science in Computer Science",
      field: "Computer Science",
      startYear: 2015,
      endYear: 2019,
    },
    {
      institution: "Tech Academy",
      degree: "Full Stack Web Development Bootcamp",
      field: "Web Development",
      startYear: 2019,
      endYear: 2020,
    },
  ],

  // Professional Journey Timeline
  experience: [
    {
      company: "Plateia Airosa Lda",
      role: "Full Stack Developer",
      startDate: "2025-11",
      endDate: "2026-01",
      location: "Remote",
      technologies: ["React", "Node.js", "REST APIs", "Modern UI"],
      description:
        "Developing and maintaining scalable full-stack web applications using React, Node.js, and modern UI frameworks. Responsible for implementing clean architecture, reusable components, and optimized API integrations. Collaborate closely with stakeholders to translate business requirements into production-ready solutions while ensuring performance, accessibility, and maintainable code standards.",
    },
    {
      company: "Aunkur Scholarship Project",
      role: "Web Developer",
      startDate: "2025-05",
      endDate: "2025-10",
      location: "Bangladesh",
      technologies: ["React", "Node.js", "MongoDB", "Payment & SMS"],
      description:
        "Designed and developed a complete scholarship management platform including student registration, online payment workflow, automated SMS confirmation, notice publishing, exam result display, and role-based admin dashboards. Implemented secure authentication, status-based application handling, and content management features to support annual scholarship programs and large-scale student participation.",
    },
  ],

  // Projects (minimum 3 required)
  projects: [
    {
      id: "project-1",
      name: "Scholar Stream",
      image: "/images/projects/scholar-stream.jpg",
      shortDescription:
        "A full-stack scholarship management platform with online applications, secure payments, and role-based dashboards.",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Firebase",
        "Tailwind CSS",
        "DaisyUI",
        "TanStack Query",
      ],
      description:
        "ScholarStream is a full-stack MERN-based web application designed to centralize scholarship discovery, application, and management. Students can browse and apply for scholarships, complete secure application fee payments, and track application status in real time. Moderators review applications and provide feedback, while administrators manage users, scholarships, and analytics through a dedicated dashboard. The platform improves transparency, efficiency, and scalability for scholarship programs.",
      liveUrl: "https://scholar-stream-26.web.app",
      githubUrl: "https://github.com/atmabdullaham/scholar-stream-client",
      challenges: [
        "Designing a scalable role-based access control system for Students, Moderators, and Admins.",
        "Implementing a secure online payment workflow while ensuring proper validation and error handling.",
        "Managing real-time application status updates with moderator feedback.",
        "Optimizing API calls and state management using React Query for better performance.",
      ],
      futureImprovements: [
        "Introduce AI-assisted scholarship recommendations based on user profiles.",
        "Add email and SMS notification system for application updates.",
        "Implement multi-language support for international students.",
        "Enhance admin analytics with advanced data visualization.",
        "Develop a mobile-optimized PWA version for better accessibility.",
      ],
    },
    {
      id: "project-2",
      name: "Fluentro",
      image: "/images/projects/fluentro.jpg",
      shortDescription:
        "An online tutoring platform connecting learners with tutors through secure bookings, reviews, and role-based access.",
      technologies: [
        "React",
        "Express",
        "MongoDB",
        "JWT",
        "Firebase",
        "Tailwind CSS",
        "DaisyUI",
      ],
      description:
        "Fluentro is an online tutoring platform that connects learners with tutors across various languages and subjects. Users can browse tutors, view detailed profiles with reviews, and securely book sessions. Tutors can create and manage tutorials, while the platform ensures protected access using JWT-based authentication. The application focuses on accessibility, usability, and a friendly learning experience across all devices.",
      liveUrl: "https://fluentor-185f0.web.app",
      githubUrl: "https://github.com/atmabdullaham/Fluentro-client",
      challenges: [
        "Implementing secure JWT-based authentication with protected routes.",
        "Designing tutor and learner role separation with different permissions.",
        "Building a review and rating system with proper moderation logic.",
        "Ensuring smooth user experience across mobile and desktop devices.",
      ],
      futureImprovements: [
        "Add real-time chat and video session integration.",
        "Implement tutor availability scheduling and calendar sync.",
        "Introduce subscription-based learning plans.",
        "Add admin moderation panel for reviews and content.",
        "Develop native mobile apps using React Native.",
      ],
    },
    {
      id: "project-3",
      name: "Home Hero",
      image: "/images/projects/home-hero.jpg",
      shortDescription:
        "A service marketplace platform where users can book services and providers manage offerings through dashboards.",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Firebase",
        "Tailwind CSS",
        "DaisyUI",
      ],
      description:
        "Home Hero is a service marketplace platform that allows service providers to register and list their services while users can browse, book, and review services at reasonable prices. Providers can update service pricing based on demand, manage bookings, and view summaries through a dashboard. Users can cancel bookings, leave reviews, and manage profiles, making the platform efficient for both customers and service providers.",
      liveUrl: "https://home-hero-5e249.web.app",
      githubUrl: "https://github.com/atmabdullaham/home-hero-client",
      challenges: [
        "Designing dual dashboards for service providers and customers.",
        "Handling booking lifecycle management including cancellations.",
        "Implementing dynamic pricing updates for service providers.",
        "Ensuring data consistency between bookings, services, and reviews.",
      ],
      futureImprovements: [
        "Add real-time booking notifications.",
        "Implement service availability calendars.",
        "Introduce location-based service discovery.",
        "Add payment gateway integration for advance bookings.",
        "Enhance analytics for providers to track performance.",
      ],
    },
  ],

  // Visual Storytelling: Travel & Personal Life
  // Replace image paths with your personal photography in public/images/life/ anytime.
  lifeStories: [
    {
      id: "story-hiking",
      chapter: "01",
      category: "Travel & Trails",
      title: "Chasing Ridges & Morning Mist",
      location: "Bandarban & Sylhet Hills",
      date: "Outdoor Notes",
      image: "/images/life/hiking-trails.svg",
      aspect: "wide",
      caption: "Early ascents, quiet valleys, and perspective away from screens.",
      story:
        "Hiking teaches patience and pacing—step by step, reading the terrain ahead before choosing the next foothold. Those quiet hours on the trail often reset how I untangle tricky architecture back at my desk.",
    },
    {
      id: "story-photography",
      chapter: "02",
      category: "Photography",
      title: "Framing Light, Shadow & Street Rhythm",
      location: "Dhaka & On the Road",
      date: "35mm Journal",
      image: "/images/life/street-photography.svg",
      aspect: "tall",
      caption: "Composition exercises in natural contrast and candid stillness.",
      story:
        "Looking through a viewfinder sharpened my eye for hierarchy, whitespace, and visual balance—the exact instincts I rely on when shaping an editorial interface.",
    },
    {
      id: "story-culinary",
      chapter: "03",
      category: "Personal Life",
      title: "Weekend Kitchen Experiments",
      location: "Home Kitchen",
      date: "Slow Craft",
      image: "/images/life/culinary-notes.svg",
      aspect: "standard",
      caption: "Iterating on spices, timing, and texture without a strict recipe.",
      story:
        "Cooking and software share the same creative loop: prep your ingredients, taste along the way, adapt when something surprises you, and plate it with care.",
    },
    {
      id: "story-community",
      chapter: "04",
      category: "Community & Reading",
      title: "Sci-Fi, Open Source & Mentoring",
      location: "Local Tech Circle",
      date: "Ongoing",
      image: "/images/life/community-notes.svg",
      aspect: "standard",
      caption: "Sharing notes with aspiring developers and exploring emerging ideas.",
      story:
        "Between science-fiction chapters and technology essays, I love helping newcomers ship their first real projects and contributing back to open tools.",
    },
  ],

  // Contact Information
  contact: {
    email: "atm.abdullah.dev@gmail.com",
    phone: "01881849412",
    whatsapp: "01881849412",
  },
};
