export type ProjectDetails = {
  overview: string[];
  features: string[];
  highlights: { title: string; text: string }[];
  gallery: { src: string; alt: string }[];
};

const gallery = (name: string) => `/projects/gallery/${name}.webp`;

// Longer content for the project pages, by project slug. Titles, short
// descriptions, links and technologies still come from the admin panel.
const details: Record<string, ProjectDetails> = {
  "teamflow-task-management": {
    overview: [
      "TeamFlow gives each user a private workspace to plan their work: create tasks, set a priority and a due date, and follow progress from a dashboard.",
      "The React frontend talks to an Express REST API backed by MongoDB. The frontend runs on Vercel and the API is tested automatically with Jest and Supertest.",
    ],
    features: [
      "Registration and login with JWT and hashed passwords",
      "Create, edit and delete tasks with status, priority and due date",
      "Search by title, with filters for status and priority",
      "Dashboard with task counts and completion progress",
    ],
    highlights: [
      {
        title: "Filtering on the server",
        text: "Search, filters and pagination run in the database query, so the browser only receives the page of tasks it needs.",
      },
      {
        title: "Private data",
        text: "Every task query includes the owner's ID, and a test checks that one user cannot see another user's tasks.",
      },
      {
        title: "Protected API",
        text: "Helmet, rate limiting, CORS rules and input validation protect the API. Tests cover login, tokens and task operations.",
      },
    ],
    gallery: [
      { src: gallery("teamflow-tasks"), alt: "TeamFlow task list with status, priority and search filters" },
      { src: gallery("teamflow-create-task"), alt: "TeamFlow form for creating a task" },
      { src: gallery("teamflow-login"), alt: "TeamFlow sign-in page" },
    ],
  },
  "garden-planner": {
    overview: [
      "Garden Planner helps home gardeners see what their garden could produce. You choose plants and quantities, and the app estimates the harvest in pounds and the money saved on groceries.",
      "Plans can be saved, compared over time and exported as a PDF.",
    ],
    features: [
      "Plant search with category and season filters",
      "Live estimate of total yield and savings",
      "Saved garden plans with a savings chart",
      "PDF export of a garden plan",
      "Google sign-in with Firebase",
    ],
    highlights: [
      {
        title: "Instant calculations",
        text: "A custom React hook recalculates yield and savings as quantities change, using memoized values.",
      },
      {
        title: "PDF on small screens",
        text: "The export temporarily switches to a wide layout before capturing the page, so a PDF made on a phone stays readable.",
      },
    ],
    gallery: [],
  },
  "fresh-home-cleaning": {
    overview: [
      "A website concept for a home cleaning company in Austin, Texas. The goal is simple: explain the services clearly and lead visitors to ask for a free quote.",
      "I built it locally in WordPress, then moved the files and the database to live hosting.",
    ],
    features: [
      "Pages for services, service areas, about and contact",
      "Quote form with service type, home size and preferred date",
      "Email notifications from the contact form",
      "Responsive layout and basic search engine optimization",
    ],
    highlights: [
      {
        title: "Clear path to a quote",
        text: "The quote button appears in the menu and across the page, so visitors can always reach the form.",
      },
      {
        title: "Full delivery",
        text: "The work covered setup, theme customization, plugins, database migration, deployment and troubleshooting.",
      },
    ],
    gallery: [
      { src: gallery("fresh-services"), alt: "Fresh Home Cleaning services page" },
      { src: gallery("fresh-quote"), alt: "Fresh Home Cleaning quote request form" },
    ],
  },
  atlasfitnessclub: {
    overview: [
      "A website for a fitness club concept in Marrakech. It presents the classes, the membership plans and the club, with a dark and orange look that fits a gym.",
      "It is built with WordPress and the Gutenberg block editor.",
    ],
    features: [
      "Pages for classes, membership, about and contact",
      "Three membership plans with prices in MAD",
      "Contact form built with WPForms",
      "Search optimization with Rank Math SEO",
    ],
    highlights: [
      {
        title: "Consistent design",
        text: "The same dark background, orange accent and typography are used on every page.",
      },
      {
        title: "Easy to update",
        text: "Pages are made of Gutenberg blocks, so content can be changed without touching code.",
      },
    ],
    gallery: [
      { src: gallery("atlas-home"), alt: "Atlas Fitness Club homepage" },
      { src: gallery("atlas-membership"), alt: "Atlas Fitness Club membership plans" },
    ],
  },
  "developer-portfolio": {
    overview: [
      "This website. The public side presents my work, and a private admin area lets me add, edit and delete projects without changing the code.",
      "The Next.js frontend, PHP API, MySQL database and Nginx run in separate Docker containers on an AWS server.",
    ],
    features: [
      "Projects loaded from a REST API",
      "Private admin area for projects and messages",
      "Contact form that saves messages to the database",
      "HTTPS, sitemap and link previews",
    ],
    highlights: [
      {
        title: "Works when the API is down",
        text: "If the projects cannot be loaded, the rest of the page still works and shows a link to my GitHub.",
      },
      {
        title: "Built for a small server",
        text: "The production image is built before deployment, because the server has less than 1 GB of memory.",
      },
    ],
    gallery: [
      { src: gallery("portfolio-admin-login"), alt: "Portfolio admin login page" },
    ],
  },
  "memories-project": {
    overview: [
      "Memories is a small social app where people share moments as posts with a photo. Visitors sign in to publish their own memories and like the ones from other people.",
      "It is built with the MERN stack, with Redux managing posts and authentication in the frontend.",
    ],
    features: [
      "Create, edit and delete posts with a photo",
      "Like and unlike posts",
      "Sign-in with email or a Google account",
    ],
    highlights: [
      {
        title: "Two ways to sign in",
        text: "Email accounts and Google accounts share the same posts and likes.",
      },
      {
        title: "Shared state with Redux",
        text: "Actions and reducers keep the post list and the form in sync after each change.",
      },
    ],
    gallery: [],
  },
  "Travel-Agency": {
    overview: [
      "A landing page for a fictional travel agency, written in French. It was my first milestone project, made to practise page structure and styling without any framework.",
    ],
    features: [
      "Large opening banner with a call to action",
      "Three steps: plan, organize, travel",
      "Travel offers with photos",
      "Contact form section",
    ],
    highlights: [
      {
        title: "Only HTML and CSS",
        text: "The layout, colours and typography are written by hand, with no library.",
      },
    ],
    gallery: [
      { src: gallery("travel-steps"), alt: "Travel Agency steps and offers sections" },
      { src: gallery("travel-offers"), alt: "Travel Agency offers and contact sections" },
    ],
  },
};

export function getProjectDetails(slug: string): ProjectDetails | null {
  return Object.hasOwn(details, slug) ? details[slug] : null;
}
