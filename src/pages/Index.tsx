import { useState } from "react";
import { Github, Linkedin, Mail, ArrowUpRight, ArrowDown, ArrowUp, GitBranch, Boxes, Network, ShieldCheck, Layers, MapPin } from "lucide-react";
import portrait from "@/assets/profilee.jpg";

const github = "https://github.com/karan0110k";
const linkedin = "https://www.linkedin.com/in/karan-kalra-401699201/";
const email = "karankalra428@gmail.com";

const stages = [
  { icon: GitBranch, label: "Build", tools: "Azure DevOps · GitVersion", text: "I configure the build pipeline using shared Azure DevOps templates, set up versioning with GitVersion and integrate SonarQube checks before deployment." },
  { icon: Boxes, label: "Deploy", tools: "Helm · Kubernetes", text: "I configure Helm values for each environment and workload. A web service needs a running deployment, while a scheduled task needs a Kubernetes CronJob and a schedule." },
  { icon: Network, label: "Route", tools: "kgateway · DNS", text: "For web interfaces and APIs, I configure gateway routes so requests reach the right Kubernetes service. Background workers and scheduled jobs follow a different path without a public web route." },
  { icon: Layers, label: "Roll out", tools: "Development → Production", text: "I take the release through each environment, checking the Helm release status and revision history to verify what is running in each cluster." },
];

const work = [
  ["Contrast Security", "I helped roll out Contrast Security agents across applications, rotated agent keys and checked compliance during deployments.", "Contrast Security · Key rotation"],
  ["Gateway migration", "I migrated payment services to kgateway, configured Kong routes and helped retire NGINX. I also troubleshoot DNS and routing issues between gateways and services.", "kgateway · Kong · DNS"],
  ["Runtime secrets", "I moved secret retrieval from deployment time to runtime. Applications now fetch secrets from Azure Key Vault. I also manage identity permissions and role assignments.", "Key Vault · Managed identities · RBAC"],
  ["Infrastructure and recovery", "I update shared Azure landing zones with Terraform, configure storage access and Cosmos DB containers, and support disaster recovery tests. I also evaluated Azure Managed Redis migration options.", "Terraform · Azure Storage · Cosmos DB"],
];

const projects = [
  ["FlowBoard", "A drag-and-drop planning board backed by PostgreSQL. Azure Pipelines builds the Next.js app on changes to the main branch.", "flowBoard"],
  ["FinMate", "A personal finance app for tracking budgets and expenses. I use it to explore how a React frontend, Flask API and language model fit together.", "FinMate"],
];

const styles = `
.kk{--mint:#75f0cb;--line:#273646;--muted:#b0c0cf;background:#08111c;color:#f2f7fc;font:16px/1.65 Inter,system-ui,sans-serif;letter-spacing:-.01em}
.kk .wrap{width:min(1136px,90%);margin:auto}
.kk :is(header,nav,a,button,.row,summary,.links,.by){display:flex;align-items:center;gap:12px}
.kk :is(header,.row,summary){justify-content:space-between}
.kk header{padding:21px 0;border-bottom:1px solid var(--line);font-weight:600}

.kk nav,.kk .links{gap:25px;font-size:14px;flex-wrap:wrap}
.kk a{width:fit-content;text-decoration:none;transition:color .18s}
.kk a:hover,.kk summary:hover,.kk .accent{color:var(--mint)}
.kk :focus-visible{outline:3px solid var(--mint);outline-offset:4px}
.kk .intro{background:radial-gradient(ellipse at 78% 40%,#12344a80,transparent 52%),linear-gradient(#22394b38 1px,transparent 1px),linear-gradient(90deg,#22394b38 1px,transparent 1px);background-size:auto,54px 54px,54px 54px}
.kk .hero{display:grid;grid-template-columns:1.16fr 1fr;align-items:center;gap:6%;padding:clamp(54px,7vw,110px) 0}
.kk .label,.kk small,.kk .tech{font:500 13px/1.6 'JetBrains Mono',monospace;color:var(--mint)}
.kk .label{text-transform:uppercase;letter-spacing:.11em;font-size:12px}
.kk h1,.kk h2,.kk h3{font-weight:650;letter-spacing:-.045em;line-height:1.13;text-wrap:balance}
.kk h1{font-size:clamp(48px,6.5vw,88px);margin:17px 0 14px;letter-spacing:-.065em}
.kk h2{font-size:clamp(31px,4vw,50px);margin:12px 0 32px}
.kk h3{font-size:23px;letter-spacing:-.025em}
.kk p{color:var(--muted);margin:14px 0 20px;max-width:65ch}
.kk .lead{font-size:clamp(17px,1.5vw,20px);margin:24px 0 30px;max-width:48ch}
.kk .cta{background:var(--mint);color:#071d22;border-radius:8px;padding:13px 18px;font-weight:700}
.kk .cta:hover{background:#bafbe9;color:#071d22}
.kk .scores,.kk .grades{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding-top:18px;border-top:1px solid var(--line);color:var(--muted);font-size:13px}
.kk .scores strong{font-size:clamp(25px,3vw,36px);color:var(--mint);letter-spacing:-.04em}
.kk .grades{margin-top:14px;grid-template-columns:repeat(3,1fr);color:white}
.kk .panel{padding:26px;border:1px solid #33465b;border-radius:20px;background:#0d1928;box-shadow:0 24px 50px #0003}
.kk .panel h3{margin:8px 0 22px}
.kk .panel button{width:100%;position:relative;border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin-top:12px;background:#101f30;font-weight:600;text-align:left}
.kk .panel button+button:before{content:'';position:absolute;left:23px;top:-13px;height:12px;border-left:1px solid #67928c}
.kk button[aria-pressed=true],.kk .panel button:hover{border-color:var(--mint);background:#10302f;color:var(--mint)}
.kk small{margin-left:auto;color:var(--muted);font-size:12px}
.kk .panel p{font-size:14px;margin:18px 0 0;min-height:7em}
.kk section,.kk footer{border-top:1px solid var(--line);padding:clamp(52px,6vw,88px) 0}
.kk .grid2,.kk .grid3{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.kk .grid3{grid-template-columns:repeat(3,minmax(0,1fr))}
.kk article{display:flex;flex-direction:column;background:#0e1a29;border:1px solid var(--line);border-radius:14px;padding:clamp(20px,2.4vw,32px)}
.kk article .tech{margin-top:auto;font-size:12px}
.kk article svg{color:var(--mint);margin-bottom:23px}
.kk summary{cursor:pointer;list-style:none;font-size:19px;font-weight:550;padding:24px 0;justify-content:flex-start}
.kk summary::-webkit-details-marker{display:none}
.kk summary .tech{min-width:85px}
.kk summary svg{margin-left:auto;flex-shrink:0}
.kk details[open] svg{transform:rotate(45deg)}
.kk details{border-top:1px solid var(--line)}
.kk details p{margin:0 0 28px 97px;max-width:75ch}
.kk .muted{color:var(--muted);font-size:14px}
.kk .by{flex-wrap:wrap;margin-top:32px}
.kk footer{background:#0d1a28}
.kk footer .links{margin:30px 0 48px}
@media(max-width:920px){.kk .hero{grid-template-columns:1fr;gap:40px}.kk .grid3{grid-template-columns:1fr}.kk .panel p{min-height:5em}.kk .lead{max-width:60ch}.kk nav{gap:15px}}
@media(max-width:680px){.kk .grid2{grid-template-columns:1fr}.kk header{flex-wrap:wrap}.kk nav{width:100%;justify-content:space-between;font-size:13px;gap:6px}.kk .panel{padding:18px}.kk .panel button{display:grid;grid-template-columns:24px 1fr;gap:1px 9px;padding:10px 12px}.kk button svg{grid-row:span 2}.kk small{margin-left:0;font-size:11px}.kk .links{gap:16px}.kk summary{font-size:17px;flex-wrap:wrap}.kk summary .tech{width:100%}.kk summary span:nth-child(2){width:82%}.kk details p{margin-left:0}.kk .row{flex-wrap:wrap}.kk .by{gap:7px}.kk .panel p{min-height:0}}

.kk .monogram{display:grid;place-items:center;background:var(--mint);color:#08111c;border-radius:10px;width:40px;height:40px;letter-spacing:-.07em;font-weight:800}
.kk .hero{grid-template-columns:1.38fr 1fr;gap:7%;padding:clamp(44px,5vw,82px) 0}
.kk .shot{position:relative;margin:0 auto;width:92%;max-width:332px;aspect-ratio:5/6;border-radius:22px;overflow:hidden;border:1px solid #425667;box-shadow:0 22px 56px #02091066;background:#122033}
.kk .shot img{position:absolute;width:198%;max-width:none;left:-44%;top:-57%;height:auto;filter:saturate(.48) contrast(.96)}
.kk .shot::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 54% 58% at 50% 40%,transparent 34%,#07172630 72%,#07172685 110%);pointer-events:none}
.kk .place{display:flex;align-items:center;gap:7px;color:var(--muted);font-size:14px;margin-top:22px}
.kk .place svg{color:var(--mint)}
.kk .stack{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;padding:24px 0;gap:16px;border-top:1px solid var(--line);font-weight:600;color:#d3e0ec}
.kk .stack span{display:flex;align-items:center;gap:10px}
.kk .stack span:before{content:'';width:7px;height:7px;background:var(--mint);transform:rotate(45deg)}
.kk .feature{padding:clamp(22px,4vw,46px);margin:28px 0 20px;background:linear-gradient(115deg,#10322f,#0c202e);border-color:#2d625e}
.kk .feature h3{font-size:clamp(26px,3vw,38px);margin-top:14px}
.kk .feature p{font-size:18px;max-width:67ch;color:#d1dfe5}
.kk .flow{display:flex;gap:16px;align-items:center;flex-wrap:wrap;color:var(--mint);font:500 14px 'JetBrains Mono',monospace}
.kk .flow b{font-weight:400;color:#7fb5ae}
.kk .delivery{align-items:center;gap:6%}
.kk .skillrow{display:grid;grid-template-columns:1fr 2fr;gap:20px;padding:18px 0;border-top:1px solid var(--line);color:var(--muted)}
.kk .skillrow strong{color:#f2f7fc}
.kk .grid3{grid-template-columns:repeat(2,minmax(0,1fr))}
.kk .network{margin-bottom:20px;background:linear-gradient(125deg,#10283b,#0e1928)}
.kk .network p{max-width:76ch}
@media(max-width:920px){.kk .delivery{grid-template-columns:1fr;gap:24px}.kk .hero h1{font-size:clamp(44px,7vw,62px)}.kk .hero .lead{font-size:16px}.kk .hero{gap:4%}.kk .shot{width:100%}.kk .stack{font-size:14px}}
@media(max-width:680px){.kk .hero{grid-template-columns:1fr;gap:32px;padding:32px 0 42px}.kk .shot{grid-row:1;width:clamp(200px,56vw,258px);aspect-ratio:1;border-radius:22px}.kk .shot img{top:-73%;width:206%;left:-47%}.kk .place{justify-content:center;margin-top:16px}.kk .hero{text-align:center}.kk .hero .links{justify-content:center}.kk .hero h1{font-size:clamp(40px,12vw,62px);margin:10px 0}.kk .hero .lead{margin:14px auto 22px}.kk .hero h3{font-size:21px}.kk .grid3,.kk .skillrow{grid-template-columns:1fr;gap:10px}.kk .flow{gap:8px;font-size:12px}.kk .stack{justify-content:center}.kk .stack .label{width:100%;text-align:center}.kk .feature p{font-size:16px}.kk .hero .label{letter-spacing:.07em}.kk nav{gap:4px}.kk header{padding:14px 0}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;

const icons = [ShieldCheck, Network, Layers, Boxes];

export default function Index() {
  const [stage, setStage] = useState(0);
  return (
    <div className="kk" id="top">
      <style>{styles}</style>
      <header className="wrap">
        <a href="#top"><span className="monogram">KK</span> Karan Kalra</a>
        <nav aria-label="Portfolio">
          <a href="#experience">Experience</a><a href="#skills">Skills</a>
          <a href="#projects">Projects</a><a href="#contact" className="accent">Contact</a>
        </nav>
      </header>
      <main>
        <div className="intro">
          <div className="wrap hero">
            <div>
              <h1>Karan Kalra<span className="accent">.</span></h1>
              <h3>Cloud Platform Engineer <span className="accent">at InvoiceCloud</span></h3>
              <p className="lead">I build and automate Azure infrastructure so engineering teams can deploy and run applications reliably on Kubernetes.</p>
              <div className="links">
                <a className="cta" href="#experience">Explore my work <ArrowDown size={16}/></a>
                <a href={github} aria-label="GitHub profile"><Github size={21}/></a>
                <a href={linkedin} aria-label="LinkedIn profile"><Linkedin size={21}/></a>
              </div>
              <div className="place"><MapPin size={16}/>Hyderabad, India</div>
            </div>
            <figure className="shot">
              <img src={portrait} alt="Karan Kalra" />
            </figure>
          </div>
        </div>
        <div className="wrap stack"><div className="label">Core skills</div>
          {['Azure','Terraform','AKS','Kubernetes','Ansible','Helm'].map(skill => <span key={skill}>{skill}</span>)}
        </div>
        <section id="experience" className="wrap">
          <div className="label">Experience</div>
          <h2>Professional experience</h2>
          <div className="muted">Junior Cloud Platform Engineer · InvoiceCloud · May 2026 – Present</div>
          <article className="feature">
            <div className="label">Featured automation / Azure DevOps</div>
            <h3>Approval-based AKS restarts</h3>
            <p>I built a pipeline that performs rolling restarts across AKS clusters after approval. Teams can restart a workload without restarting each pod by hand.</p>
            <div className="flow"><span>Request</span><b>→</b><span>Approval</span><b>→</b><span>Rolling restart</span></div>
          </article>
          <div className="grid2">
            {work.map(([heading, text, tools], i) => {
              const Icon = icons[i];
              return <article key={heading}><Icon size={26}/><h3>{heading}</h3><p>{text}</p><div className="tech">{tools}</div></article>;
            })}
          </div>
          <article style={{marginTop:20}}>
            <div className="label">Virtual job simulation · Forage · June 2025</div>
            <h3 style={{marginTop:14}}>Deloitte Australia · Data Analytics</h3>
            <p style={{marginBottom:0}}>Completed a virtual case study covering data analysis and forensic technology.</p>
          </article>
        </section>
        <section className="wrap grid2 delivery">
          <div>
            <div className="label">Application delivery</div>
            <h2>From build to production</h2>
            <p>I joined the Cloud Platform team in June 2026. I onboard payment applications to Azure Kubernetes Service (AKS), including web interfaces, APIs, background workers and scheduled jobs.</p>
            <p>Each workload needs a different release configuration. A web service needs a route to receive requests. A scheduled job needs a trigger and a schedule.</p>
          </div>
          <aside className="panel" aria-label="Interactive AKS workflow">
              <div className="label">Select a stage</div>
              <h3>How I onboard an app to AKS</h3>
              {stages.map(({icon: Icon, label, tools}, i) => (
                <button key={label} type="button" aria-pressed={stage === i} aria-controls="stage-detail" onClick={() => setStage(i)}>
                  <Icon size={20}/>{label}<small>{tools}</small>
                </button>
              ))}
              <p id="stage-detail" aria-live="polite">{stages[stage].text}</p>
            </aside>
        </section>
        <section id="skills" className="wrap">
          <div className="label">Technical skills</div><h2>Tools I work with</h2>
          {[
            ['Cloud and automation','Microsoft Azure, Terraform, Ansible, Azure Virtual Machines, Storage, Cosmos DB'],
            ['Containers','Kubernetes, AKS, Helm, Docker'],
            ['Build and release','Azure DevOps, Git, GitVersion, shared pipeline templates, SonarQube'],
            ['Networking','Virtual networks, subnets, NSGs, ASGs, DNS, kgateway, Kong'],
            ['Security','Contrast Security, Key Vault, managed identities, RBAC, key rotation'],
            ['Programming and data','Python, Java, SQL, PostgreSQL']
          ].map(([name, tools]) => <div className="skillrow" key={name}><strong>{name}</strong><span>{tools}</span></div>)}
        </section>
        <section id="projects" className="wrap">
          <div className="label">Selected projects</div>
          <h2>Cloud and application projects</h2>
          <article className="network" style={{background:"linear-gradient(120deg,#172746,#101a2d)",borderColor:"#35476d"}}>
            <Layers size={26}/><h3>KubeOps Dashboard</h3>
            <p>I built KubeOps to review deployment changes and catch stale requests before approval. GitHub Actions tests restarts, scaling and rollbacks on a temporary Kind cluster. The dashboard shows how CPU, memory and pod readiness changed as a service scaled from two replicas to four and back.</p>
            <div className="links">
              <a className="tech" href="https://karan0110k.github.io/kubeops-dashboard/">Explore the Kubernetes snapshot <ArrowUpRight size={16} style={{margin:0}}/></a>
              <a className="tech" href="https://github.com/karan0110k/kubeops-dashboard">View source <ArrowUpRight size={16} style={{margin:0}}/></a>
              <a className="tech" href="https://github.com/karan0110k/kubeops-dashboard/actions/workflows/lab.yml">Kubernetes tests <ArrowUpRight size={16} style={{margin:0}}/></a>
            </div>
          </article>
          <article className="network">
            <Network size={26}/><h3>Azure Network Baseline</h3>
            <p>I built a Terraform module for a three-tier Azure network. The only inbound rule that allows traffic connects the application subnet to the data tier on TCP port 5432 (PostgreSQL). Seven mock plan tests verify subnet allocation, inbound rules and optional Reader access without provisioning Azure resources.</p>
            <div className="links">
              <a className="tech" href="https://github.com/karan0110k/azure-network-baseline" aria-label="View Azure Network Baseline on GitHub">View Terraform code <ArrowUpRight size={16} style={{margin:0}}/></a>
              <a className="tech" href="https://github.com/karan0110k/azure-network-baseline#network-design">Network diagram <ArrowUpRight size={16} style={{margin:0}}/></a>
            </div>
          </article>
          <div className="grid3">
            {projects.map(([name, text, repo]) => (
              <article key={name}>
                <h3>{name}</h3><p>{text}</p>
                <a className="tech" href={github + "/" + repo} aria-label={"View " + name + " on GitHub"}>View source <ArrowUpRight size={16} style={{margin:0}}/></a>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap" id="about">
          <div className="label">Academic background</div>
          <h2>Education and research</h2>
          <div className="grid2">
            <article>
              <div className="label">2023 – 2027 · Punjab, India</div>
              <h3 style={{marginTop:16}}>Chitkara University</h3>
              <p>B.E. in Computer Science and Engineering<br/>Specialization in Artificial Intelligence</p>
              <div className="scores">
                <div><strong>9.39</strong> / 10<div className="muted">Overall CGPA</div></div>
                <div><strong>10.00</strong> / 10<div className="muted">Semester 6 SGPA</div></div>
              </div>
              <details style={{marginTop:16}}><summary className="tech" style={{cursor:"pointer"}}>All semester grades</summary>
                <div className="grades">{["9.46","9.05","9.63","9.14","9.16","10.00"].map((s,i)=><div key={i}><small>Sem {i+1}</small><div>{s}</div></div>)}</div>
              </details>
            </article>
            <article style={{background:"linear-gradient(125deg,#10283b,#0e1928)"}}>
              <div className="label">Published research</div>
              <ShieldCheck size={36} style={{margin:"24px 0 16px"}}/>
              <h3>Privacy in healthcare machine learning</h3>
              <p>My research explores how machine learning models can use healthcare data while protecting sensitive patient information.</p>
              <div className="tech">Data privacy · Machine learning</div>
            </article>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <div className="label">Contact</div>
          <h2>Let’s talk infrastructure.</h2>
          <p>Get in touch about cloud platform engineering, Azure automation or Kubernetes.</p>
          <div className="links">
            <a href={"mailto:" + email} className="accent"><Mail size={18}/>{email}</a>
            <a href={linkedin}><Linkedin size={18}/> LinkedIn</a>
            <a href={github}><Github size={18}/> GitHub</a>
          </div>
          <div className="row muted">© {new Date().getFullYear()} Karan Kalra<a href="#top">Back to top <ArrowUp size={15}/></a></div>
        </div>
      </footer>
    </div>
  );
}
