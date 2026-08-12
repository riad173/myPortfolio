const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 2,
    name: "Contact",
    type: "contact",
  },
  {
    id: 3,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio", // was "Finder"
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery", // was "Photos"
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive", // was "Trash"
    icon: "trash.png",
    canOpen: false,
  },
];

const blogPosts = [
  {
    id: 1,
    date: "Aug 10, 2026",
    title:
      "Free Gaming Tournament Website PHP Script — Complete Tournament Management System",
    image: "/images/blog1.png",
    link: "https://medium.com/@riadmahamud173/free-gaming-tournament-website-php-script-complete-tournament-management-system-d4ba9d30c9cf?sharedUserId=riadmahamud173",
  },
  {
    id: 2,
    date: "Aug 11, 2026",
    title: "Build a Free Daraz-Style E-commerce Website & Android App Using AI — No Coding Required",
    image: "/images/blog2.png",
    link: "https://medium.com/@riadmahamud173/build-a-free-daraz-style-e-commerce-website-android-app-using-ai-no-coding-required-36525fe213ca",
  },
  {
    id: 3,
    date: "Aug 15, 2025",
    title: "The Ultimate Guide to Mastering GSAP Animations",
    image: "/images/blog3.png",
    link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-gsap-animations",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["HTML","CSS", "Javascript(ES6+)"],
  },
  {
    category: "Frameworks",
    items: ["React.js", "Next.js", "Tailwind Css", "Bootstrap"],
  },
  {
    category: "Backend",
    items: ["SQL", "PHP", "MongoDB", "Express.js", "Node.js"],
  },
  {
    category: "Operating System",
    items: ["Windows", "Linux"],
  },
  {
    category: "Design Tools",
    items: ["Figma", "Canva"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "NPM", "Mailchimp", "Dev Tool", "Linux Commands"],
  },

  {
    category: "Marketing",
    items: ["Digital Marketing for Freelancing"],
  },

  {
    category: "No Code Tools",
    items: ["Webflow", "Framer", "CMS"],
  },

  {
    category: "Programing Language",
    items: ["C/C++", "Java"],
  },

  {
    category: "Other Skills",
    items: ["Responsive Design", "API Integration", "Debugging", "Client Handling", "Teaching", "Teamwork", "Quick Learning", "Adaptability", "Proficient in Design patterns", "AI prompting", "Architectural principles"],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/riad173",
  },
  {
    id: 2,
    text: "Dribbble",
    icon: "/icons/dribbble.svg",
    bg: "#4bcb63",
    link: "https://dribbble.com/riadmahamud173",
  },
  {
    id: 3,
    text: "Twitter/X",
    icon: "/icons/twitter.svg",
    bg: "#ff866b",
    link: "https://x.com/Riad089",
  },
  {
    id: 4,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/riad-mahamud-99a447341/",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/gal1.png",
  },
  {
    id: 2,
    img: "/images/gal2.png",
  },
  {
    id: 3,
    img: "/images/gal3.png",
  },
  {
    id: 4,
    img: "/images/gal4.png",
  },
  {
    id: 5,
    img: "/images/gal5.png",
  },
  {
    id: 6,
    img: "/images/gal6.png",
  },
  {
    id: 7,
    img: "/images/gal7.png",
  },
  {
    id: 8,
    img: "/images/gal8.png",
  },
  {
    id: 9,
    img: "/images/gal9.png",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: "Dev-Events-Nextjs",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5", // icon position inside Finder
      windowPosition: "top-[5vh] left-5", // optional: Finder window position
      children: [
        {
          id: 1,
          name: "Dev Event.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "A modern developer event website built with Next.js, featuring a responsive design, fast performance, event schedules, speaker profiles, and seamless navigation for an engaging user experience.",
          ],
        },
        {
          id: 2,
          name: "github.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/riad173/dev-events-nextjs.git",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "DevEvent.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/gal1.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/riad173/dev-events-nextjs.git",
          position: "top-60 right-20",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "Student-Helping-Website",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 right-60",
      windowPosition: "top-[20vh] left-7",
      children: [
        {
          id: 1,
          name: "student-helping-website.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-10 right-10",
          description: [
            "A student helping web application built with HTML, CSS, JavaScript, PHP, and MySQL, providing an intuitive platform for managing academic resources, student information, and essential educational services.",
          ],
        },
        {
          id: 2,
          name: "github.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/riad173/student-helping-website.git",
          position: "top-20 left-20",
        },
        {
          id: 4,
          name: "student-helping-website.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "/images/gal2.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/riad173/student-helping-website.git",
          position: "top-60 left-5",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "ThreeJS_IPhone_website_clone",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-40 left-10",
      windowPosition: "top-[33vh] left-7",
      children: [
        {
          id: 1,
          name: "ThreeJS_IPhone_website_clone.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "A premium iPhone clone built with React.js, Three.js, and Tailwind CSS, featuring interactive 3D product visualization, smooth animations, and a fully responsive modern interface.",
          ],
        },
        {
          id: 2,
          name: "github.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/riad173/ThreeJS_IPhone_website_clone.git",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "ThreeJS_IPhone_website_clone.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/gal3.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/riad173/ThreeJS_IPhone_website_clone.git",
          position: "top-60 right-20",
        },
      ],
    },

    // ▶ Project 4
    {
      id: 8,
      name: "Super_shop_Ecommerce_website",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-40 left-70",
      windowPosition: "top-[44vh] left-7",
      children: [
        {
          id: 1,
          name: "Super_shop_Ecommerce_website.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "A full-featured e-commerce website built with PHP, MySQL, HTML, CSS, and JavaScript, featuring product browsing, categories, search, cart, wishlist, checkout, user authentication, order management, and an admin dashboard for managing products and users.",
          ],
        },
        {
          id: 2,
          name: "github.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/riad173/Super_shop_Ecommerce_website.git",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "Super_shop_Ecommerce_website.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/gal4.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/riad173/Super_shop_Ecommerce_website.git",
          position: "top-60 right-20",
        },
      ],
    },

    // ▶ Project 5
    {
      id: 9,
      name: "AI-Quick-Blog",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-70 left-10",
      windowPosition: "top-[55vh] left-7",
      children: [
        {
          id: 1,
          name: "AI-Quick-Blog.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "An AI-powered blog platform built with React.js, Node.js, and Express.js, designed to quickly generate, manage, and publish blog content through a clean and responsive interface.",
          ],
        },
        {
          id: 2,
          name: "github.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/riad173/AI-Quick-Blog.git",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "AI-Quick-Blog.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/gal5.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/riad173/AI-Quick-Blog.git",
          position: "top-60 right-20",
        },
      ],
    },

    // ▶ Project 6
    {
      id: 10,
      name: "Netflix_clone",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-70 left-80",
      windowPosition: "top-[66vh] left-7",
      children: [
        {
          id: 1,
          name: "Netflix_clone.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "A responsive **Netflix-inspired streaming platform** built with a modern frontend, featuring movie and TV show browsing, categories, search functionality, detailed content pages, and an immersive streaming-style user interface.",
          ],
        },
        {
          id: 2,
          name: "github.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/riad173/Netflix_clone.git",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "Netflix_clone.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/gal6.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/riad173/Netflix_clone.git",
          position: "top-60 right-20",
        },
      ],
    },

    // ▶ Project 7
    {
      id: 11,
      name: "student-portal",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-100 left-10",
      windowPosition: "top-[77vh] left-7",
      children: [
        {
          id: 1,
          name: "student-portal.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "A Java-based **Student Portal** designed to manage student information, academic records, courses, and essential student services through a simple and user-friendly interface.",
          ],
        },
        {
          id: 2,
          name: "github.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/riad173/student-portal.git",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "student-portal.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/gal7.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/riad173/student-portal.git",
          position: "top-60 right-20",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/riad2.jpeg",
    },
    {
      id: 2,
      name: "casual-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-72",
      imageUrl: "/images/riad.jpg",
    },
    {
      id: 3,
      name: "office-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-52 left-80",
      imageUrl: "/images/riad1.jpeg",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/riad.jpg",
      description: [
        [
  "Hey! 👋 I’m a web developer with 5+ years of experience building modern, interactive websites that look great and work even better.",

  "I specialize in Webflow, JavaScript, React, and Next.js, turning ideas and designs into fast, responsive, and engaging digital experiences.",

  "I care about clean UI, thoughtful UX, smooth animations, performance, and writing maintainable code that makes future changes easier—not harder.",

  "When I’m not building websites, you’ll probably find me experimenting with new technologies, refining designs, debugging something that worked five minutes ago, or exploring my next big project. 😄"
]
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      // you can add `href` if you want to open a hosted resume
      // href: "/your/resume/path.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };