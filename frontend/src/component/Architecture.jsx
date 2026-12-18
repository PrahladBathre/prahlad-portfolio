import { ArrowDownRight, Boxes, Braces, Database, GitPullRequest, Layers3 } from "lucide-react";
const layers = [
  { number: "01", label: "THE EXPERIENCE", title: "Interface", description: "Build responsive, accessible interfaces around real user workflows and clear interactions.", icon: Layers3, tools: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Material UI", "Redux", "Motion", "Three.js"] },
  { number: "02", label: "THE APPLICATION", title: "Logic & APIs", description: "Design maintainable server-side flows with validated endpoints, middleware, and secure session handling.", icon: Braces, tools: ["Node.js", "Express", "Next.js Route Handlers", "REST APIs", "Axios", "Multer"] },
  { number: "03", label: "THE DATA", title: "Persistence & access", description: "Model data around the product, protect sensitive operations, and keep application state consistent.", icon: Database, tools: ["MongoDB", "Mongoose", "PostgreSQL", "SQL Server", "Redis", "JWT", "Sessions", "RBAC"] },
  { number: "04", label: "THE DELIVERY", title: "Engineering loop", description: "Test, containerise, deploy, observe, and improve applications in production.", icon: GitPullRequest, tools: ["Git / GitHub", "GitHub Actions", "Docker", "Docker Compose", "Nginx", "Linux VPS", "Playwright", "Postman", "Vercel", "Render"] },
];

export default function Architecture() {
  return (
    <section className="architecture-section section-shell" id="architecture" aria-labelledby="architecture-title">
      <div className="architecture-heading"><p className="section-kicker">My approach / 04</p><div className="architecture-heading-grid"><h2 className="section-title" id="architecture-title">One product.<br /><em>Connected layers.</em></h2><p className="section-intro">My work spans the interface, application logic, data layer, and the infrastructure required to keep a product running.</p></div></div>
      <div className="architecture-flow"><div className="architecture-flow-label"><Boxes size={15} /><span>TOOLS & PRACTICES / WORKING STACK</span></div>{layers.map(({ number, label, title, description, icon: Icon, tools }, index) => <div className="architecture-layer" key={number}><div className="architecture-layer-index">{number}</div><div className="architecture-layer-icon"><Icon size={19} strokeWidth={1.5} /></div><div className="architecture-layer-copy"><p>{label}</p><h3>{title}</h3><span>{description}</span></div><div className="architecture-layer-tools">{tools.map((tool) => <span key={tool}>{tool}</span>)}</div>{index < layers.length - 1 && <div className="architecture-connector" aria-hidden="true"><i /></div>}</div>)}</div>
      <div className="architecture-bottom"><div><span className="architecture-bottom-mark">↳</span><p>Good engineering is a series of deliberate trade-offs, made visible.</p></div><a href="#contact">Talk through a project <ArrowDownRight size={15} /></a></div>
    </section>
  );
}