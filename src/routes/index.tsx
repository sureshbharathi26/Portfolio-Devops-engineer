import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import {
  Hero,
  About,
  Skills,
  Experience,
  Projects,
  EducationAndCerts,
  Contact,
  Footer,
} from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Suresh Bharathi B — DevOps Engineer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Suresh Bharathi B, aspiring DevOps Engineer skilled in AWS, Azure, Docker, Jenkins, Terraform, Linux and CI/CD automation.",
      },
      { property: "og:title", content: "Suresh Bharathi B — DevOps Engineer Portfolio" },
      {
        property: "og:description",
        content:
          "Cloud, CI/CD, Infrastructure as Code and monitoring projects by Suresh Bharathi B.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <EducationAndCerts />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
