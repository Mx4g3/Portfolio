import React from 'react';
import {motion} from 'framer-motion';
import {Github, Mail, ChevronDown} from 'lucide-react';

export default function ProjectStories() {
  return <div className="project-stories">
    <motion.article className="project-card project-story featured-project" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} transition={{duration:.65}} aria-labelledby="geofin-title">
      <div className="story-intro">
        <div className="project-topline"><span>FEATURED CAPSTONE · PROGRAMMER</span><span className="project-status">BUILT FOR RV EMPIRE</span></div>
        <h3 id="geofin-title">GEOFIN360<span className="green">.</span></h3>
        <p className="story-lead">From product selection to installment tracking.</p>
        <p>As a programmer on GEOFIN360, I work on connecting RV Empire’s credit applications, evidence review, field investigation, and installment tracking in one system.</p>
        <div className="tag-list">{['React','PHP','MySQL','AI','Geolocation'].map(tag=><span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="concept-workflow" aria-label="GEOFIN360 application-to-installment workflow">
        <span className="workflow-label">HOW THE SYSTEM WORKS</span>
        <ol><li><strong>Apply & track</strong><span>Select a product, submit documents, pin a household location, and track the application.</span></li><li><strong>Review & investigate</strong><span>Managers review evidence and credit scores. When CI is required, assign the highest-ranked eligible agent—or keep the case pending if none is available.</span></li><li><strong>Approve & track installments</strong><span>Generate an installment schedule after approval. Managers record payments received outside the app, with excess carried forward.</span></li></ol>
        <p>Workflow diagram · not a product screenshot</p>
      </div>
      <details className="case-study">
        <summary>Explore the case study <ChevronDown size={19}/></summary>
        <div className="case-study-content">
          <section><h4>The problem & my role</h4><p>RV Empire’s process connects applicants, managers, and credit investigation agents. My role is programmer. GEOFIN360 brings the application, supporting evidence, investigation assignment, and installment records into a connected workflow.</p></section>
          <section><h4>What currently works</h4><p>Applicants can submit and track their applications. Managers can review evidence and credit scores. Financial review determines whether CI is needed; the system assigns the highest-ranked eligible agent or leaves the case pending. Approved applications can generate installment schedules, and managers can record externally received payments with excess carried forward.</p></section>
          <section><h4>The challenge: reliable local AI data</h4><p>Public credit datasets enabled an experimental credit-risk preview, but those results do not establish repayment-prediction accuracy for RV Empire applicants. Reliable local data is still needed to train and validate the AI for that setting.</p></section>
          <section><h4>A separate gap in routing data</h4><p>The routing model needs timed, completed, and reviewed CI visits to learn investigation duration. The last local check found zero recorded visit timings; the production count remains unverified. Agent assignment is working, but that does not establish the routing model’s predictive performance.</p></section>
        </div>
      </details>
      <a className="project-source-link story-contact" href="#contact">DISCUSS GEOFIN360 <Mail size={16}/></a>
    </motion.article>
    <motion.article className="project-card project-story" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} transition={{duration:.65}} aria-labelledby="vault-title">
      <div className="story-intro"><div className="project-topline"><span>PROJECT IN FOCUS</span><span className="project-status">SECURE-CODING LAB</span></div><h3 id="vault-title">SecureVault<span className="green">.</span></h3><p className="story-lead">A workspace for document records and private attachments.</p><p>A PHP and MariaDB application with account-scoped records, search and filtering, file attachments, and security activity. These screenshots from the repository show the interface with demo content.</p><div className="tag-list">{['PHP','MariaDB','JavaScript','Bootstrap'].map(tag=><span key={tag}>{tag}</span>)}</div><a className="project-source-link" href="https://github.com/Mx4g3/SecureVault" target="_blank" rel="noopener noreferrer"><Github size={16}/> EXPLORE THE SOURCE</a></div>
      <div className="project-gallery">
        <figure><a href="/projects/securevault-dashboard-preview.png" target="_blank" rel="noopener noreferrer" aria-label="Open full SecureVault dashboard screenshot"><img src="/projects/securevault-dashboard-preview.png" width="727" height="655" loading="lazy" alt="SecureVault demo dashboard with navigation, an Add document button and document totals"/></a><figcaption><strong>Dashboard</strong><span>Workspace overview and document totals. Open image for full size.</span></figcaption></figure>
        <figure><a href="/projects/securevault-uploads-preview.png" target="_blank" rel="noopener noreferrer" aria-label="Open full SecureVault uploads screenshot"><img src="/projects/securevault-uploads-preview.png" width="1265" height="712" loading="lazy" alt="SecureVault document form with title, type, confidentiality, description and file attachment fields"/></a><figcaption><strong>Document uploads</strong><span>Record details and an optional attachment. Open image for full size.</span></figcaption></figure>
      </div>
    </motion.article>
    <motion.article className="project-card project-story" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} transition={{duration:.65}} aria-labelledby="student-title">
      <div className="story-intro"><div className="project-topline"><span>PROJECT IN FOCUS</span><span className="project-status">STUDENT PRODUCTIVITY</span></div><h3 id="student-title">Student 404 Survival System<span className="green">.</span></h3><p className="story-lead">Less academic chaos. A clearer view of the semester.</p><p>A student workspace for assignments, subjects, examinations, grade calculations, and progress reports. These captures show the actual public pages of the local Flask application; academic modules require a signed-in account.</p><div className="tag-list">{['Python','Flask','Supabase','JavaScript'].map(tag=><span key={tag}>{tag}</span>)}</div><a className="project-source-link" href="https://github.com/Mx4g3/Build-Student-Survival-System" target="_blank" rel="noopener noreferrer"><Github size={16}/> EXPLORE THE SOURCE</a></div>
      <div className="project-gallery">
        <figure><a href="/projects/student404-home.png" target="_blank" rel="noopener noreferrer" aria-label="Open full Student 404 landing page screenshot"><img src="/projects/student404-home.png" width="1440" height="1000" loading="lazy" alt="Student 404 landing page with Your academic life, under control headline and a labeled sample dashboard illustration"/></a><figcaption><strong>Landing page</strong><span>Actual public page. Its dashboard illustration uses sample data, not a signed-in account. Open image for full size.</span></figcaption></figure>
        <figure><a href="/projects/student404-features.png" target="_blank" rel="noopener noreferrer" aria-label="Open full Student 404 features page screenshot"><img src="/projects/student404-features.png" width="1440" height="1000" loading="lazy" alt="Student 404 Features page describing overview, assignments, subjects, exams and calendar, grade calculator, and reports"/></a><figcaption><strong>Academic tools overview</strong><span>The public Features page introduces the six connected academic tools. Open image for full size.</span></figcaption></figure>
      </div>
    </motion.article>
  </div>;
}
