import React from 'react';
import {motion} from 'framer-motion';
import {Github, Mail, ChevronDown} from 'lucide-react';

export default function ProjectStories() {
  return <div className="project-stories">
    <motion.article className="project-card project-story featured-project" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} transition={{duration:.65}} aria-labelledby="geofin-title">
      <div className="story-intro">
        <div className="project-topline"><span>FEATURED CAPSTONE</span><span className="project-status">CONCEPT & PROPOSED SCOPE</span></div>
        <h3 id="geofin-title">GEOFIN360<span className="green">.</span></h3>
        <p className="story-lead">Connecting credit applications with the fieldwork behind them.</p>
        <p>A digital credit investigation concept for Filipino retail dealers. The proposed system brings application management, location verification, agent routing, and credit scoring into one workflow.</p>
        <div className="tag-list">{['React','PHP','MySQL','AI','Geolocation'].map(tag=><span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="concept-workflow" aria-label="Proposed GEOFIN360 workflow">
        <span className="workflow-label">PROPOSED WORKFLOW</span>
        <ol><li><strong>Application</strong><span>Capture the information needed for an investigation.</span></li><li><strong>Field verification</strong><span>Coordinate agent visits and verify the location.</span></li><li><strong>Review</strong><span>Bring findings together to support a credit assessment.</span></li></ol>
        <p>Concept diagram · not a product screenshot</p>
      </div>
      <details className="case-study">
        <summary>Explore the case study <ChevronDown size={19}/></summary>
        <div className="case-study-content">
          <section><h4>The problem being explored</h4><p>How can a retail dealer connect a credit application with the information collected during a field investigation? GEOFIN360 explores a shared workflow for applications, visits, and assessment.</p></section>
          <section><h4>Who it is for</h4><p>Filipino retail dealers and the agents involved in credit investigation. The concept focuses on connecting office-based application work with location-based field verification.</p></section>
          <section><h4>The proposed approach</h4><p>Keep applications and investigation findings together, use geolocation to support verification, and coordinate agent routes. AI-assisted credit scoring is part of the proposed scope.</p></section>
          <section><h4>Current status</h4><p>This case study describes the concept and intended scope. It does not present the proposed capabilities as shipped features or claim measured results. A public demo is not linked yet.</p></section>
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
  </div>;
}
