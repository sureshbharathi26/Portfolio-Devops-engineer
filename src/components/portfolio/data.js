export const PROFILE = {
  name: "Suresh Bharathi B",
  title: "Aspiring DevOps Engineer",
  tagline: "Building reliable, automated, and scalable cloud infrastructure",
  location: "Madurai, Tamil Nadu, India",
  phone: "+91 7550378890",
  email: "sureshbharathi2k05@gmail.com",
  linkedin: "https://linkedin.com/in/sureshbharathi",
  github: "https://github.com/sureshbharathi26",
  portfolio: "https://your-portfolio.com",
  summary:
    "Aspiring DevOps Engineer skilled in AWS, Azure, Docker, Jenkins, Terraform, Linux, and cloud automation through internships and academic projects. Interested in CI/CD, Infrastructure as Code, Monitoring, and Site Reliability Engineering.",
};

export const SKILL_GROUPS = [
  {
    key: "cloud",
    label: "Cloud",
    icon: "Cloud",
    items: [
      "AWS EC2",
      "S3",
      "VPC",
      "IAM",
      "RDS",
      "Lambda",
      "CloudWatch",
      "Route53",
      "ELB",
      "Auto Scaling",
      "Azure Virtual Machines",
      "Blob Storage",
      "Azure DevOps",
      "Resource Manager",
      "Azure Monitor",
      "AKS",
      "Virtual Network",
      "Entra ID",
    ],
  },
  {
    key: "devops",
    label: "DevOps",
    icon: "GitBranch",
    items: ["Jenkins", "Git", "GitHub Actions", "CI/CD Concepts", "DevSecOps Fundamentals"],
  },
  {
    key: "containers",
    label: "Containers",
    icon: "Container",
    items: ["Docker", "Docker Compose"],
  },
  {
    key: "iac",
    label: "Infrastructure as Code",
    icon: "Blocks",
    items: ["Terraform"],
  },
  {
    key: "monitoring",
    label: "Monitoring",
    icon: "Activity",
    items: ["Prometheus", "Grafana", "Node Exporter"],
  },
  {
    key: "os",
    label: "OS & Scripting",
    icon: "Terminal",
    items: ["Linux", "Bash", "Shell Scripting"],
  },
  {
    key: "network",
    label: "Networking & Security",
    icon: "ShieldCheck",
    items: ["TCP/IP", "DNS", "HTTP/HTTPS", "Load Balancing", "Firewalls", "VPN", "SSL/TLS"],
  },
  {
    key: "programming",
    label: "Programming",
    icon: "Code2",
    items: ["Java", "JavaScript", "Python"],
  },
  {
    key: "web",
    label: "Web Development",
    icon: "Layout",
    items: ["ReactJS", "HTML", "CSS", "REST APIs"],
  },
];

export const CORE_TOOLS = [
  "AWS",
  "Azure",
  "Docker",
  "Jenkins",
  "Terraform",
  "Prometheus",
  "Grafana",
];

export const EXPERIENCE = [
  {
    role: "DevOps Engineer Intern",
    company: "Zoho Corporation",
    place: "Tamil Nadu",
    period: "Feb 2026 – Apr 2026",
    points: [
      "Assisted in Jenkins CI/CD pipeline implementation and deployment automation",
      "Worked with Docker containers and AWS services including EC2, S3 and IAM",
      "Configured monitoring dashboards using Prometheus and Grafana",
      "Supported infrastructure automation using Terraform and Linux scripting",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Nutro Sapien",
    place: "Remote",
    period: "Jan 2025 – May 2025",
    points: [
      "Developed responsive web applications using ReactJS and REST APIs",
      "Built reusable UI components and integrated frontend with backend services",
      "Optimized application performance and user experience",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Zenskar Software Solutions",
    place: "Remote",
    period: "Jun 2024 – Jul 2024",
    points: [
      "Developed responsive user interfaces using ReactJS, HTML, CSS and JavaScript",
      "Implemented reusable frontend components for scalable development",
      "Improved page load performance through frontend optimization techniques",
    ],
  },
];

export const PROJECTS = [
  {
    name: "Automated CI/CD Pipeline",
    description:
      "Built an automated CI/CD pipeline integrating Jenkins, Docker and AWS EC2 deployments.",
    tags: ["Jenkins", "Docker", "AWS EC2"],
  },
  {
    name: "AWS Infrastructure Provisioning",
    description: "Provisioned AWS infrastructure including VPC, EC2, S3 and IAM using Terraform.",
    tags: ["Terraform", "AWS"],
  },
  {
    name: "Infrastructure Monitoring Stack",
    description: "Implemented monitoring dashboards and alerting for infrastructure metrics.",
    tags: ["Prometheus", "Grafana"],
  },
  {
    name: "Server Configuration Management",
    description: "Automated server provisioning and configuration using Ansible playbooks.",
    tags: ["Ansible", "Linux"],
  },
];

export const CERTIFICATIONS = [
  { title: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", type: "cert" },
  { title: "Introduction to Generative AI", issuer: "Google Cloud", type: "cert" },
  { title: "Frontend Developer (ReactJS)", issuer: "HackerRank", type: "cert" },
  { title: "Winner – Build-a-thon 2025", issuer: "Achievement", type: "award" },
  { title: "1st Place – E-Box Coding Contest", issuer: "Achievement", type: "award" },
];

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
