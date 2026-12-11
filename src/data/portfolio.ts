export type Project = {
  slug: string;
  filename: string;
  title: string;
  description: string;
  detail: string;
  tags: string[];
  metric: string;
  diagram: "pipeline" | "gateway" | "tender";
};

export type Writing = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
};

export const profile = {
  name: "Rakesh Noothi",
  role: "Backend Software Engineer | Golang Developer",
  years: "1+",
  location: "Pune, Maharashtra, India",
  photoUrl: "/rakesh-noothi-professional-photo.png",
  summary:
    "Backend Software Engineer focused on Go, real-time data, and high-volume systems. Contributed to a fleet-tracking platform processing live data from 100,000+ GPS devices, and built reliable messaging services with Kafka, Redis, and PostgreSQL.",
  stack: ["Go", "Kafka", "Redis", "PostgreSQL", "PostGIS", "Microservices", "REST APIs", "Distributed Systems"],
  resumeUrl: "/Rakesh_Noothi_Backend_Engineer.pdf",
};

export const projects: Project[] = [
  {
    slug: "vehicle-tracking-system",
    filename: "01_vehicle-tracking-system.go",
    title: "Vehicle Tracking System",
    description: "Real-time fleet platform for monitoring vehicle locations, routes, and incidents across 100,000+ GPS devices.",
    detail:
      "Contributed to a Kafka-based ingestion pipeline (TCP ingester → normalizer → enricher → batcher → writer → database). Optimized PostgreSQL and PostGIS queries with indexing and execution analysis, reducing location-query latency by 90%. Enabled near-real-time updates with Redis, implemented geospatial route and arrival detection, and built alerts for geofence violations, route deviations, and overspeeding. Improved reliability with Go concurrency, circuit breakers, graceful shutdown, and retry topics with backoff.",
    tags: ["Go", "Kafka", "Redis", "PostgreSQL", "PostGIS", "Prometheus", "Docker"],
    metric: "100,000+ devices · 90% lower query latency",
    diagram: "pipeline",
  },
  {
    slug: "sms-gateway-platform",
    filename: "02_sms-gateway-platform.go",
    title: "SMS Gateway Platform",
    description: "Central Go service that accepts messages from multiple SMS vendors and delivers them to customers with delivery tracking.",
    detail:
      "Developed a high-throughput SMS gateway that unifies multiple vendor integrations behind one service. Designed REST APIs for message submission, delivery tracking, and retries, using Redis and PostgreSQL for message persistence and quick access to delivery status.",
    tags: ["Go", "REST APIs", "Redis", "PostgreSQL", "Retries"],
    metric: "Multi-vendor delivery · status tracking",
    diagram: "gateway",
  },
  {
    slug: "tender-analysis-application",
    filename: "03_tender-analysis-application",
    title: "Tender Analysis Application",
    description: "A tender analysis application developed for the company hackathon.",
    detail: "Built a Tender Analysis Application for the company hackathon and won the company hackathon.",
    tags: ["Hackathon", "Tender Analysis"],
    metric: "Company hackathon winner",
    diagram: "tender",
  },
];

export const skills = [
  { label: "Languages", items: ["Go (Golang)", "JavaScript", "Java"] },
  { label: "Backend & APIs", items: ["Go Fiber", "REST APIs", "Microservices", "GORM", "JWT Authentication", "Distributed Systems"] },
  { label: "Databases & Caching", items: ["PostgreSQL", "PostGIS", "Redis"] },
  { label: "Messaging & Real-Time", items: ["Kafka", "WebSockets", "Pub/Sub Architecture"] },
  { label: "Concurrency & Reliability", items: ["Goroutines", "Channels", "Worker Pools", "Circuit Breakers", "Graceful Shutdown", "Retries"] },
  { label: "Cloud & DevOps", items: ["Docker", "Linux", "Container Networking"] },
  { label: "Tools & Practices", items: ["Data Structures & Algorithms", "Networking Fundamentals", "System Design", "Git", "Postman", "Grafana", "Prometheus", "pprof"] },
];

export const experience = {
  role: "Associate Software Developer",
  company: "Shaurya Technosoft Pvt. Ltd.",
  dates: "July 2025 – Present",
  summary: "Backend engineering across vehicle tracking and SMS gateway platforms, collaborating with backend, frontend, and QA teams.",
  highlights: [
    "Built and maintained high-throughput Go services for fleet tracking and multi-vendor messaging.",
    "Improved production reliability with concurrent processing, Kafka retry/backoff, circuit breakers, and graceful shutdown.",
    "Used Prometheus monitoring, debugging, and performance profiling to resolve production issues.",
  ],
};

export const writings: Writing[] = [];

export const tools = ["Docker", "Linux", "Git", "Postman", "Grafana", "Prometheus", "pprof"];

export const socials = [
  { label: "github.com/rakeshnoothi", href: "https://github.com/rakeshnoothi" },
  { label: "linkedin.com/in/rakesh-noothi", href: "https://www.linkedin.com/in/rakesh-noothi" },
  { label: "rakeshnoothi9@gmail.com", href: "mailto:rakeshnoothi9@gmail.com" },
  { label: "+91 77029 68680", href: "tel:+917702968680" },
];

export const directoryByRoute: Record<string, string> = {
  "/": "~",
  "/projects": "projects",
  "/skills": "skills",
  "/experience": "experience",
  "/writings": "writings",
  "/contact": "contact",
};
