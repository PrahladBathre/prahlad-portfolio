import { ArrowDown, Compass, GitBranch, Layers3, GraduationCap } from "lucide-react";
const portrait = "/new-portfolio.png";
import "./AboutSection.css";

export default function AboutSection() {
  return (
    <section className="about-section section-shell" id="about" aria-labelledby="about-title">
      <div className="about-topline"><p className="section-kicker">A little context / 03</p><span>PROFILE / PRAHLAD BATHRE</span></div>
      <div className="about-layout">
        <div className="about-portrait-card"><div className="about-portrait-top"><span>PROFILE / 001</span><span>IN CONTINUOUS BUILD</span></div><div className="about-portrait-image"><img src={portrait} alt="Portrait of Prahlad Bathre" loading="lazy" /></div><div className="about-portrait-bottom"><span className="about-spark">✳</span><span><strong>Curious by default.</strong><small>Practical by design.</small></span><span className="about-portrait-index">PB—26</span></div></div>
        <div className="about-copy"><h2 className="section-title" id="about-title">Beyond the<br /><em>interface.</em></h2><p className="about-lead">I’m a full-stack developer with an MCA background and hands-on experience taking web applications from implementation through production.</p><p className="about-body">At Anode Electric, I work as the sole developer responsible for the company website and custom CMS, and maintain an existing CRM. That work has sharpened how I approach API design, authentication, data integrity, real-time updates, deployment, and production debugging.</p><p className="about-body">I enjoy understanding the whole workflow behind a product: what a user needs to do, how the application should respond, and how the data and infrastructure support it. I value clear engineering decisions, maintainable systems, and honest communication about what is shipped.</p>
          <div className="about-education"><span><GraduationCap size={17} /></span><div><strong>Master of Computer Applications</strong><small>Rani Durgavati Vishwavidyalaya · 2023–2025 · CGPA 7.6</small></div></div>
          <div className="about-principles"><div><span><Compass size={17} /></span><strong>Understand the problem</strong><small>Start with people and workflows.</small></div><div><span><Layers3 size={17} /></span><strong>Think end to end</strong><small>Connect UI, APIs, data, and delivery.</small></div><div><span><GitBranch size={17} /></span><strong>Improve in iterations</strong><small>Debug, validate, and keep shipping.</small></div></div><a className="about-down-link" href="#architecture">How I approach a build <ArrowDown size={15} /></a></div>
      </div>
    </section>
  );
}