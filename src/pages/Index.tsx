import { useState } from "react";
import { Github, Linkedin, Mail, ArrowUpRight, ArrowDown, ArrowUp, GitBranch, Boxes, Network, ShieldCheck, Layers, Plus, MapPin } from "lucide-react";
import portrait from "@/assets/profilee.jpg";

const github = "https://github.com/karan0110k";
const linkedin = "https://www.linkedin.com/in/karan-kalra-401699201/";
const email = "karankalra428@gmail.com";

const stages = [
  { icon: GitBranch, label: "Build", tools: "Azure DevOps · GitVersion", text: "I configure the build pipeline using shared Azure DevOps templates, set up versioning with GitVersion and integrate SonarQube checks before deployment." },
  { icon: Boxes, label: "Deploy", tools: "Helm · Kubernetes", text: "I configure Helm values for each environment and workload. A web service needs a running deployment, while a scheduled task needs a Kubernetes CronJob and a schedule." },
  { icon: Network, label: "Route", tools: "kgateway · DNS", text: "For web interfaces and APIs, I configure gateway routes so requests reach the right Kubernetes service. Background workers and scheduled jobs follow a different path without a public web route." },
  { icon: Layers, label: "Roll out", tools: "Development → Production", text: "I take the release through each environment, checking the Helm release status and revision history when a rollout stalls. I trace failures back to the build, deployment configuration or Azure access permissions." },
];

const work = [
  ["Secrets at runtime", "I helped move secret retrieval out of the deployment pipeline. Applications now read secrets from Azure Key Vault at runtime. I also handle key rotation, managed identities and role-based access.", "Key Vault · Managed identities · RBAC"],
  ["Gateway migration", "I migrated payment application routes to kgateway and contributed to retiring NGINX. I also configure Kong routes and troubleshoot how DNS and gateway rules direct requests to services.", "kgateway · Kong · DNS"],
  ["Reliability and recovery", "I worked on an Azure DevOps pipeline for restarting AKS pods and took part in disaster recovery testing. I also supported the Contrast agent rollout and key rotation across applications.", "AKS · Azure DevOps · Contrast"],
  ["Azure infrastructure", "I use Terraform in shared landing zones and work with application teams on environment sizing, storage access, Cosmos DB containers and Azure DevOps variable groups.", "Terraform · Cosmos DB · Azure Storage"],
];

const notes = [
  ["Helm", "A deployment failed because of a space in an image tag", "I traced a Helm argument error to a stray space in the image tag passed by the pipeline. The key was to inspect the final argument after variable expansion. I use helm status and helm history to check which release revision actually reached the cluster."],
  ["Azure", "A pipeline couldn’t look up a managed identity", "The failure happened when the pipeline tried to read a managed identity. I traced it to Azure permissions. For this kind of error, I check which identity is making the request, what operation Azure denied and where the role assignment applies."],
];

const projects = [
  ["FlowBoard", "A drag-and-drop planning board backed by PostgreSQL. Azure Pipelines builds the Next.js app on changes to the main branch.", "flowBoard"],
  ["FinMate", "A personal finance app for tracking budgets and expenses. I use it to explore how a React frontend, Flask API and language model fit together.", "FinMate"],
  ["NewsEdge AI", "A Streamlit news reader that summarizes articles and lets readers ask follow-up questions about the text.", "News-Article-agent"],
];

const styles = `
.kk{--mint:#75f0cb;--line:#273646;--muted:#b0c0cf;background:#08111c;color:#f2f7fc;font:16px/1.65 Inter,system-ui,sans-serif;letter-spacing:-.01em}
.kk .wrap{width:min(1136px,90%);margin:auto}
.kk :is(header,nav,a,button,.row,summary,.links,.by){display:flex;align-items:center;gap:12px}
.kk :is(header,.row,summary){justify-content:space-between}
.kk header{padding:21px 0;border-bottom:1px solid var(--line);font-weight:600}
.kk header img{width:40px;height:40px;object-fit:cover;border-radius:50%;border:1px solid #496174}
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
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;

const icons = [ShieldCheck, Network, Layers, Boxes];

export default function Index() {
  const [stage, setStage] = useState(0);
  return (
    <div className="kk" id="top">
      <style>{styles}</style>
      <header className="wrap">
        <a href="#top"><img src={portrait} alt="" /> Karan Kalra</a>
        <nav aria-label="Portfolio">
          <a href="#experience">Experience</a><a href="#notes">Field notes</a>
          <a href="#projects">Projects</a><a href="#contact" className="accent">Contact</a>
        </nav>
      </header>
      <main>
        <div className="intro">
          <div className="wrap hero">
            <div>
              <div className="label">Azure / Kubernetes / DevOps</div>
              <h1>Karan Kalra<span className="accent">.</span></h1>
              <h3>Junior Cloud Platform Engineer <span className="accent">at InvoiceCloud</span></h3>
              <p className="lead">I take payment applications from their first build to production on Azure Kubernetes Service (AKS). I build pipelines, configure Helm releases and route traffic to the services that handle it.</p>
              <div className="links">
                <a className="cta" href="#experience">Explore my work <ArrowDown size={16}/></a>
                <a href={github} aria-label="GitHub profile"><Github size={21}/></a>
                <a href={linkedin} aria-label="LinkedIn profile"><Linkedin size={21}/></a>
              </div>
              <div className="by muted"><MapPin size={16}/> Hyderabad, India</div>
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
          </div>
        </div>
        <section id="experience" className="wrap">
          <div className="label">Experience / InvoiceCloud</div>
          <h2>Cloud platform engineering</h2>
          <p className="lead">I joined InvoiceCloud in May 2026 and moved to the Cloud Platform team in June. I onboard web interfaces, services, background workers and scheduled jobs to AKS. I also support teams running those workloads in production.</p>
          <div className="grid2">
            {work.map(([heading, text, tools], i) => {
              const Icon = icons[i];
              return <article key={heading}><Icon size={26}/><h3>{heading}</h3><p>{text}</p><div className="tech">{tools}</div></article>;
            })}
          </div>
        </section>
        <section id="notes" className="wrap">
          <div className="label">Field notes</div>
          <h2>Debugging deployment failures</h2>
          {notes.map(([tool, heading, text]) => (
            <details key={tool}>
              <summary><span className="tech">{tool}</span><span>{heading}</span><Plus size={20}/></summary>
              <p>{text}</p>
            </details>
          ))}
        </section>
        <section id="projects" className="wrap">
          <div className="label">Personal projects / GitHub</div>
          <h2>What I build outside work</h2>
          <div className="grid3">
            {projects.map(([name, text, repo]) => (
              <article key={name}>
                <h3>{name}</h3><p>{text}</p>
                <a className="tech" href={github + "/" + repo} aria-label={"View " + name + " on GitHub"}>View source <ArrowUpRight size={16} style={{margin:0}}/></a>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap grid2" id="about">
          <div><div className="label">Background</div><h2>From AI to infrastructure</h2></div>
          <div>
            <h3>Chitkara University</h3>
            <p>Computer Science and Engineering, Artificial Intelligence specialization · Class of 2027</p>
            <p>My earlier work included a data analytics internship at Unified Mentor and research on privacy in healthcare machine learning. Today I focus on how teams ship and operate the applications they build.</p>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <div className="label">Contact</div>
          <h2>Let’s talk infrastructure.</h2>
          <p>Working on AKS onboarding, Azure automation or a tricky deployment? I’d love to compare notes.</p>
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
