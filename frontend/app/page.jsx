import PortfolioApp from "../src/App.jsx";
const siteUrl = "https://prahlad-portfolio-beta.vercel.app";
const personSchema = { "@context": "https://schema.org", "@type": "Person", name: "Prahlad Bathre", url: siteUrl, jobTitle: "Full Stack Developer", alumniOf: { "@type": "CollegeOrUniversity", name: "Rani Durgavati Vishwavidyalaya" }, sameAs: ["https://github.com/PrahladBathre","https://www.linkedin.com/in/prahlad101/","https://www.anocab.com/"], knowsAbout: ["Full-stack web development","Next.js","React","TypeScript","Node.js","Express.js","MongoDB","PostgreSQL","Redis","REST APIs","Session-based authentication","Role-based access control","WebSockets","Docker","CI/CD","Technical SEO"] };
const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", name: "Prahlad Bathre Portfolio", url: siteUrl, author: { "@type": "Person", name: "Prahlad Bathre" } };
export default function HomePage() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([personSchema, websiteSchema]).replace(/</g, "\\u003c") }} /><PortfolioApp /></>;
}