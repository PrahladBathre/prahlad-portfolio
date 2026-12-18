import { ArrowUpRight, LockKeyhole, PanelsTopLeft, Database, Workflow, Server, Wrench } from "lucide-react";
export default function ExperienceSection() {
  return (
    <section className="experience-section section-shell" id="experience" aria-labelledby="experience-title">
      <div className="experience-heading"><p className="section-kicker">Professional experience / 01</p><h2 className="section-title" id="experience-title">Built for the<br /><em>real world.</em></h2><p className="section-intro">Production ownership, application maintenance, and practical problem-solving across the full stack.</p></div>
      <div className="experience-timeline">
        <div className="timeline-rail"><span /></div>
        <article className="experience-entry">
          <div className="experience-date"><span>OCT 2026 — PRESENT</span><i>01</i></div>
          <div className="experience-content">
            <div className="experience-company-row"><div><p className="experience-company-kicker">CURRENT ROLE · SOLE DEVELOPER</p><h3>Full Stack Developer</h3><p className="experience-company">Anode Electric Private Limited · Jabalpur, India</p><a className="experience-company-link" href="https://www.anocab.com/" target="_blank" rel="noreferrer">ANOCAB corporate website <ArrowUpRight size={13} /></a></div><span className="experience-current"><i /> CURRENT</span></div>
            <p className="experience-summary">Own the development and deployment of the company’s public website and custom CMS, while maintaining an existing PERN-stack CRM.</p>
            <div className="experience-responsibilities">
              <div><PanelsTopLeft size={17} /><span><strong>Corporate website & CMS</strong><small>Built a responsive product catalogue and business pages, plus CMS modules for blogs, products, price lists, careers, enquiries, newsletters, and admin notifications.</small></span></div>
              <div><LockKeyhole size={17} /><span><strong>APIs, authentication & access</strong><small>Developed protected REST endpoints with validation, signed HttpOnly session cookies, server-side session checks, scrypt password hashing, and role-based access.</small></span></div>
              <div><Workflow size={17} /><span><strong>Real-time application state</strong><small>Integrated Redis and WebSockets to keep CMS data and notifications synchronised across concurrent users.</small></span></div>
              <div><Server size={17} /><span><strong>Production delivery & CRM maintenance</strong><small>Deployed with Docker Compose and Nginx on a Linux VPS; established GitHub Actions CI/CD, used Vercel previews and Playwright, and recovered and migrated the existing CRM to company-managed databases.</small></span></div>
            </div>
            <div className="experience-tags"><span>Next.js 16</span><span>React 19</span><span>TypeScript</span><span>Tailwind CSS v4</span><span>MongoDB Atlas</span><span>Redis</span><span>WebSockets</span><span>Docker</span><span>Nginx</span><span>GitHub Actions</span></div>
            <div className="experience-privacy"><LockKeyhole size={13} /> Internal CMS and CRM interfaces are private; only the public corporate website is linked.</div>
          </div>
        </article>
      </div>
      <div className="experience-previous">
        <p className="experience-company-kicker">EARLIER EXPERIENCE</p>
        <article><div><h3>IT Associate</h3><span>Vijan Mahal · Jabalpur</span></div><time>APR 2026 — OCT 2026</time><p>Supported day-to-day hardware, operating system, application, LAN/Wi-Fi, telephone, and CCTV troubleshooting; maintained IT asset records.</p></article>
        <article><div><h3>Lab Data & Operations Assistant</h3><span>Diagnostic Laboratory · Jabalpur</span></div><time>OCT 2020 — DEC 2022</time><p>Maintained daily operational and billing records, organising 50+ records per day in Microsoft Excel and assisting with reports and documentation.</p></article>
      </div>
      <div className="experience-bottom-note"><span>THE PRACTICE</span><p>Own the outcome. Debug the details. Improve the system.</p><a href="#contact">Let’s connect <ArrowUpRight size={14} /></a></div>
    </section>
  );
}