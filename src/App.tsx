import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Cloud, Workflow, Boxes, Terminal, ShieldCheck, Code2, ExternalLink, ChevronDown } from 'lucide-react';

const skills = [
 {icon:Cloud,title:'Cloud Platforms',items:['AWS','Microsoft Azure','EC2 · S3 · IAM · VPC','Azure App Services · ACR']},
 {icon:Workflow,title:'CI/CD & Automation',items:['Azure DevOps','Jenkins','GitHub Actions','Build & release pipelines']},
 {icon:Boxes,title:'Infrastructure as Code',items:['Terraform','Ansible','Reusable modules','Infrastructure validation']},
 {icon:Terminal,title:'Containers & Systems',items:['Docker','Kubernetes basics','Linux','Windows Server']},
 {icon:Code2,title:'Tools & Scripting',items:['Git · GitHub · Azure Repos','Bash · Python · YAML','Azure Monitor','AWS CloudWatch']},
 {icon:ShieldCheck,title:'Ways of Working',items:['Monitoring & troubleshooting','Deployment automation','Least privilege basics','Continuous learning']},
];
const projects = [
 {number:'01',type:'CI/CD · AZURE',title:'.NET Application CI/CD on Azure',desc:'Built an end-to-end Azure DevOps workflow for pull request validation, .NET build, Docker image creation, pushing to Azure Container Registry, and deploying the image to Azure App Service. Project notes report a 40% reduction in deployment cycle time.',stack:['Azure DevOps','.NET','Docker','ACR','App Service'],icon:Workflow},
 {number:'02',type:'INFRASTRUCTURE · IaC',title:'Azure Infrastructure Automation with Terraform',desc:'Provisioned Azure infrastructure as code including Resource Groups, Virtual Networks, Subnets, NICs, Public IPs, and Virtual Machines. Added CI validation and plan workflow to review changes before applying.',stack:['Terraform','Azure','Azure DevOps','VNet','Virtual Machines'],icon:Cloud},
];
const experiences = [
 {date:'JUL 2025 — DEC 2025',role:'Multi-Cloud & DevOps Trainee',company:'Jay IT Solutions',detail:'Training and hands-on practice with AWS, Azure, Docker, Terraform, Jenkins, CI/CD, cloud infrastructure and deployment automation.'},
 {date:'JUL 2024',role:'Cloud Engineering & DevOps Intern',company:'DataValley',detail:'Provisioned 10+ cloud resources across AWS and Azure using Terraform, and gained exposure to Azure DevOps CI/CD workflows and monitoring.'},
 {date:'APR 2024 — JUN 2024',role:'AWS Cloud Virtual Intern',company:'AICTE & EduSkills',detail:'Virtual internship focused on foundational AWS cloud services and cloud concepts.'},
];
function App(){
 const [menuOpen,setMenuOpen]=useState(false);
 const links=[['About','about'],['Skills','skills'],['Experience','experience'],['Projects','projects'],['Contact','contact']];
 return <div className="site-shell">
  <header className="nav"><a className="brand" href="#home"><span className="brand-mark">HC</span><span>HARINADH<span className="red">.</span></span></a>
   <nav className={menuOpen?'nav-links open':'nav-links'}>{links.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav>
   <a className="nav-cta" href="mailto:chandikaharinadh4@gmail.com">Let’s talk <ArrowUpRight size={16}/></a>
   <button className="menu-btn" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
  </header>
  <main>
   <section className="hero section" id="home">
    <div className="hero-grid"><div className="hero-copy">
     <div className="status"><span className="pulse"/> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
     <p className="eyebrow">DEVOPS ENGINEER <span>/</span> CLOUD & AUTOMATION</p>
     <h1>Harinadh<br/><span className="outlined">Chandika</span><i className="red">.</i></h1>
     <p className="hero-text">I’m a Computer Science graduate passionate about cloud infrastructure, automation, and building reliable CI/CD delivery workflows.</p>
     <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button secondary" href="#contact">Get in touch <ArrowUpRight size={17}/></a></div>
     <div className="hero-social"><a href="https://github.com/HARINADHCHANDIKA" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/in/harinadh-chandika/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a></div>
    </div><div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="portrait-card"><div className="portrait-top"><span>PORTFOLIO / 2026</span><span className="red">HC_01</span></div><div className="monogram">HC</div><div className="portrait-bottom"><span>Harinadh Chandika</span><span>DEVOPS · CLOUD</span></div></div><div className="floating-chip chip-top"><span className="chip-dot"/> CI/CD AUTOMATION</div><div className="floating-chip chip-bottom"><Cloud size={15}/> CLOUD INFRASTRUCTURE</div><div className="visual-caption">AUTOMATE. DEPLOY. IMPROVE.</div></div></div>
    <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ChevronDown size={15}/></a>
   </section>
   <section className="metrics"><div><strong>10<span>+</span></strong><small>CLOUD RESOURCES PROVISIONED</small></div><div><strong>02</strong><small>CLOUD PLATFORMS · AWS & AZURE</small></div><div><strong>02</strong><small>DEVOPS PROJECTS</small></div><div><strong>2025</strong><small>B.TECH GRADUATE</small></div></section>
   <section className="section about" id="about"><div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>Building my path<br/>in <span className="red">Cloud & DevOps.</span></h2></div><div className="about-content"><div className="about-note"><span className="note-label">A LITTLE ABOUT ME</span><p>I’m a recent Computer Science and Engineering graduate from Sri Vasavi Institute of Engineering and Technology with a <b>79% aggregate</b>.</p><p>Through internships, training, and projects, I’ve gained practical exposure to AWS, Azure, Terraform, Docker, Jenkins, and CI/CD workflows. I’m a quick learner looking for an entry-level DevOps or Cloud Engineering opportunity where I can contribute and grow.</p><div className="degree"><span>B.TECH · COMPUTER SCIENCE & ENGINEERING</span><b>Sri Vasavi Institute of Engineering and Technology</b><small>2021 — 2025</small></div></div><div className="about-side"><div className="side-card"><span className="side-number">01</span><h3>Cloud Infrastructure</h3><p>Provisioning and managing cloud resources with AWS, Azure and Terraform.</p></div><div className="side-card"><span className="side-number">02</span><h3>Continuous Delivery</h3><p>Building pipeline workflows to streamline build, test and deployment steps.</p></div><div className="side-card"><span className="side-number">03</span><h3>Always Learning</h3><p>Exploring tools and practices that make systems dependable and efficient.</p></div></div></div></section>
   <section className="section skills" id="skills"><div className="section-heading"><span className="section-index">02 / TOOLKIT</span><h2>Tools of the<br/><span className="red">trade.</span></h2><p className="section-desc">Technologies I’ve learned and practiced across projects and training.</p></div><div className="skills-grid">{skills.map((s,i)=><article className="skill-card" key={s.title}><div className="skill-top"><s.icon size={22}/><span>0{i+1}</span></div><h3>{s.title}</h3><div className="skill-tags">{s.items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></section>
   <section className="section experience" id="experience"><div className="section-heading"><span className="section-index">03 / EXPERIENCE</span><h2>Learning by<br/><span className="red">doing.</span></h2></div><div className="timeline">{experiences.map((e,i)=><article className="timeline-item" key={e.role}><div className="timeline-date">{e.date}</div><div className="timeline-main"><span className="timeline-dot"/><div><h3>{e.role}</h3><div className="company">{e.company}</div><p>{e.detail}</p></div></div><span className="timeline-count">0{i+1}</span></article>)}</div></section>
   <section className="section projects" id="projects"><div className="section-heading"><span className="section-index">04 / SELECTED WORK</span><h2>Projects with<br/><span className="red">purpose.</span></h2><p className="section-desc">Hands-on implementations exploring automation, cloud and infrastructure as code.</p></div><div className="projects-list">{projects.map(p=><article className="project-card" key={p.number}><div className="project-art"><div className="art-grid"/><p className="art-number">{p.number}</p><p className="art-type">{p.type}</p><p className="art-symbol">{p.number==='01'?'↗':'⌘'}</p></div><div className="project-content"><span className="project-label">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="project-tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div><span className="project-arrow"><ExternalLink size={19}/></span></article>)}</div></section>
   <section className="section contact" id="contact"><div className="contact-panel"><div className="contact-copy"><span className="section-index">05 / CONTACT</span><h2>Let’s build<br/>something <span className="red">reliable.</span></h2><p>Currently looking for entry-level opportunities in DevOps and Cloud Engineering. I’d love to connect.</p><a className="button primary" href="mailto:chandikaharinadh4@gmail.com">Send me an email <ArrowUpRight size={17}/></a></div><div className="contact-details"><span className="detail-label">EMAIL</span><a href="mailto:chandikaharinadh4@gmail.com">chandikaharinadh4@gmail.com <ArrowUpRight size={16}/></a><span className="detail-label">CONNECT</span><a href="https://github.com/HARINADHCHANDIKA" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a><a href="https://www.linkedin.com/in/harinadh-chandika/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a><span className="detail-label">LOCATION</span><p>Andhra Pradesh, India</p></div></div></section>
  </main>
  <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">HC</span><span>HARINADH<span className="red">.</span></span></a><span>Designed with focus. Built to keep learning.</span><a href="#home" className="back-top">BACK TO TOP ↑</a><small>© 2026 HARINADH CHANDIKA</small></footer>
 </div>
}
export default App;
