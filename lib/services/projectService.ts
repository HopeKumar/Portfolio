export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  stack: string[];
  impact: string;
  metrics: string;
  timeline: string;
  github: string;
  demo: string;
  overview: string;
  challenge: string;
  solution: string;
  outcome: string;
  architecture?: string;
  gallery?: string[];
}

const MOCK_PROJECTS: Project[] = [
  {
    id: "bose",
    slug: "bose",
    title: "Bose Systems Automation",
    category: "Custom Platform & Automation",
    image: "/images/frame-1171276202.jpg",
    stack: ["React", "Next.js", "Node.js", "Serverless API", "Supabase"],
    impact: "160 hours/mo saved",
    metrics: "99.8% System Uptime",
    timeline: "4 Weeks",
    github: "https://github.com/businessos-org/bose-automation",
    demo: "https://bose.businessos.com",
    overview: "Engineering a secure client intake and data-routing infrastructure to eliminate manual administrative backlogs.",
    challenge: "Bose needed to onboard High-Net-Worth (HNW) enterprise clients manually. The process was fragmented across legacy spreadsheets, emails, and disconnected APIs, delaying deals by days and costing operations teams over 40 hours a week in data entry.",
    solution: "We engineered a secure, client-facing serverless onboarding workstation that automates business validation, document intake, and dynamic CRM syncing using real-time event routers.",
    outcome: "Onboarding times dropped from 5 days to 6 minutes. Over 160 operational hours saved per month, with zero data-entry issues reported since deployment.",
    architecture: "A highly decoupled architecture utilizing Next.js API Routes (Serverless) communicating with a Supabase PostgreSQL instance via Prisma. Event-driven hooks trigger webhook notifications to legacy systems, ensuring a seamless data sync.",
    gallery: [
      "/images/frame-1171276202.jpg",
      "/images/frame-1171276203.jpg",
      "/images/frame-1171276204.jpg"
    ]
  },
  {
    id: "sennheiser",
    slug: "sennheiser",
    title: "Sennheiser Intake Portal",
    category: "AI Integration & CRM",
    image: "/images/frame-1171276199.jpg",
    stack: ["TypeScript", "Next.js", "Gemini AI", "Tailwind CSS", "PostgreSQL"],
    impact: "+300% Booking Rate",
    metrics: "Self-healing pipeline",
    timeline: "3 Weeks",
    github: "https://github.com/businessos-org/sennheiser-intake",
    demo: "https://sennheiser.businessos.com",
    overview: "Deploying a semantic lead processing and qualification scheduler to accelerate consultant outreach workflows.",
    challenge: "Sennheiser faced high drop-off rates on their inbound consultant request form. Prospective partners had to wait for human replies, and qualifying leads required manual evaluation by engineering managers.",
    solution: "We deployed an intelligent, custom-trained AI intake scheduling model. It processes incoming requests semantically, maps capabilities, qualifies prospects on the spot, and books slots directly into engineers' calendars.",
    outcome: "Form-to-booking conversions soared by 300% in the first quarter, eliminating 100% of the manual qualification step for engineering managers.",
    architecture: "An integrated AI pipeline using Gemini AI on Node.js to parse and classify incoming JSON payloads. The system ranks leads based on custom criteria before pushing the highest-tier prospects to a connected calendar API (Google Workspace).",
    gallery: [
      "/images/frame-1171276199.jpg",
      "/images/frame-1171276200.jpg",
      "/images/frame-1171276201.jpg"
    ]
  },
  {
    id: "sonos",
    slug: "sonos",
    title: "Sonos Experience Hub",
    category: "High-Performance Ecommerce",
    image: "/images/frame-1171276201.jpg",
    stack: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS", "GraphQL"],
    impact: "+45% Conversion Lift",
    metrics: "0.2s Faster LCP",
    timeline: "6 Weeks",
    github: "https://github.com/businessos-org/sonos-3d-hub",
    demo: "https://sonos.businessos.com",
    overview: "Developing an interactive, highly compressed web customization viewport using WebGL to boost engagement metrics.",
    challenge: "Sonos wanted to allow web buyers to customize premium audio setup architectures in 3D. Traditional 3D renders were slow to load, causing high LCP and driving bounce rates up on mobile browsers.",
    solution: "We developed a highly optimized Three.js customizer engine. It features aggressive asset compression, progressive mesh rendering, and server-side cache shells for instant static loads.",
    outcome: "Improved Largest Contentful Paint (LCP) by 0.2 seconds. Product pages loaded instantly, generating a +45% conversion rate improvement for complex configurations.",
    architecture: "The frontend heavily utilizes React Three Fiber to manage the WebGL canvas natively within React. We implemented draco-compressed GLTF models and relied on Next.js ISR (Incremental Static Regeneration) for the catalog wrappers.",
    gallery: [
      "/images/frame-1171276201.jpg",
      "/images/frame-1171276199.jpg",
      "/images/frame-1171276202.jpg"
    ]
  }
];

export async function getProjects(): Promise<Project[]> {
  // Simulating API delay
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_PROJECTS), 50));
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  // Simulating API delay
  return new Promise((resolve) => {
    setTimeout(() => {
      const project = MOCK_PROJECTS.find(p => p.slug === slug);
      resolve(project || null);
    }, 50);
  });
}
