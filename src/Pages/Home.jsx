import { HomePageWrapper } from "../Styles/HomeStyle";
import { useRef, useState } from "react";
import useScrollReveal from '../Components/useScrollReveal';
import useProcessReveal from '../Components/useProcessReveal';
import HomeIllustration from '../Components/HomeIllustration';

const services = [
    { title: 'SEO Services', label: 'GET DISCOVERED', color: '#52d8f1', description: 'Build a stronger search presence with focused optimization.', items: ['Technical SEO', 'On-Page & Off-Page SEO', 'Keyword Research & SEO Audits', 'Local & E-commerce SEO'], path: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z' },
    { title: 'Link Building', label: 'BUILD AUTHORITY', color: '#a99aff', description: 'Strengthen website authority through relevant backlink opportunities.', items: ['Guest Posting', 'Niche Edits & Editorial Links', 'Blogger Outreach', 'SaaS & White Label Link Building'], path: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2' },
    { title: 'Digital PR', label: 'AMPLIFY YOUR BRAND', color: '#65dfb6', description: 'Expand brand visibility through strategic media outreach.', items: ['Digital PR Campaigns', 'Media Outreach', 'Press Release Distribution', 'Brand Mentions & Media Coverage'], path: 'M3 10v5h5l12 5V4L8 10H3ZM8 15l2 6h4l-2-5M20 9l3 1v4l-3 1' },
    { title: 'Content Marketing', label: 'CREATE CONNECTIONS', color: '#ffbf86', description: 'Support your organic strategy with useful, search-focused content.', items: ['SEO Content Strategy', 'Blog & Website Content', 'Content Optimization', 'Topic Clusters & Content Audits'], path: 'm15 4 5 5M3 21l5-1L21 7a2 2 0 0 0-5-5L3 15v6ZM12 21h9' },
];

const advantages = [
    ['Quality-Focused Strategies', 'We prioritize quality, relevance, and industry standards in every project.', 'M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3ZM8 12l3 3 5-6'],
    ['Tailored Solutions', 'We develop customized strategies based on your business goals and requirements.', 'M4 7h16M4 17h16M8 4v6M16 14v6'],
    ['Transparency & Communication', 'We maintain clear communication and keep clients informed throughout each project.', 'M4 4h16v12H9l-5 4V4ZM8 8h8M8 12h5'],
    ['Comprehensive Expertise', 'Our services span SEO, Link Building, Digital PR, and Content Marketing.', 'm12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5'],
    ['Sustainable Growth', 'We focus on building long-term value rather than chasing short-term results.', 'M4 20V4M4 20h17M7 15l5-5 4 2 5-7M16 5h5v5'],
    ['Client-Centric Approach', 'We take time to understand your needs and align our work with your objectives.', 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 8 0 0 1 16 0v2M9 18l2 2 4-4'],
];

const approachSteps = [
    ['Discover', 'Understand Your Business', 'We learn about your business, audience, industry, and marketing objectives.'],
    ['Plan', 'Research & Strategy', 'We research relevant opportunities and develop a strategy aligned with your goals.'],
    ['Execute', 'Strategic Execution', 'We implement the agreed SEO, link building, PR, and content activities.'],
    ['Improve', 'Monitor & Optimize', 'We review progress and refine our work to stay aligned with your objectives.'],
    ['Grow', 'Long-Term Partnership', 'We value consistency and collaboration as your business and needs evolve.'],
];

// Papu's portrait can be added when available; retain his initials until then.
const teamMembers = [
    { name: 'Rahul Khan', initials: 'RK', role: 'CEO & Founder', description: "Leads the company's vision, business strategy, growth initiatives, and client relationships.", image: `${process.env.PUBLIC_URL}/images/rahul.jpeg`, coverImage: `${process.env.PUBLIC_URL}/images/rahul-background.png`, linkedin: '', specialty: 'Leadership', accent: '#059fbe' },
    { name: 'Sachin Kundu', initials: 'SK', role: 'SEO Manager', description: 'Oversees SEO operations, campaign management, keyword research, and on-page optimization.', image: `${process.env.PUBLIC_URL}/images/sachin.jpeg`, coverImage: '', linkedin: '', specialty: 'Search operations', accent: '#5665df' },
    { name: 'Sandip Roy', initials: 'SR', role: 'Link Building & Outreach Manager', description: 'Manages guest posting, blogger outreach, publisher relationships, and link placement coordination.', image: '', coverImage: '', linkedin: '', specialty: 'Connections', accent: '#148f83' },
    { name: 'Suman Khan', initials: 'SK', role: 'Head of SEO', description: 'Leads SEO strategy, campaign direction, optimization initiatives, and departmental standards.', image: `${process.env.PUBLIC_URL}/images/suman.jpeg`, coverImage: `${process.env.PUBLIC_URL}/images/suman-background.jpeg`, linkedin: '', specialty: 'Search strategy', accent: '#8958ce' },
];

const workingProcess = [
    ['Initial Consultation', 'We understand your project requirements, target audience, and marketing objectives.'],
    ['Research & Strategy', 'We evaluate relevant opportunities and develop a tailored project strategy.'],
    ['Planning & Coordination', 'We organize priorities, timelines, and the activities needed for smooth execution.'],
    ['Execution & Implementation', 'We deliver the agreed services with a focus on quality and relevance.'],
    ['Quality Assurance', 'We review deliverables against agreed requirements and quality standards.'],
    ['Delivery & Support', 'We share deliverables, provide updates, and remain available for ongoing needs.'],
];

const TeamLinkedIn = ({ member }) => {
    const Tag = member.linkedin ? 'a' : 'span';
    const linkProps = member.linkedin
        ? { href: member.linkedin, target: '_blank', rel: 'noopener noreferrer' }
        : { role: 'img' };
    return (
        <Tag className="team-linkedin" {...linkProps}
            aria-label={`${member.name} on LinkedIn${member.linkedin ? '' : ' (link coming soon)'}`}
            title={member.linkedin ? `View ${member.name} on LinkedIn` : 'LinkedIn link coming soon'}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.52 2.79-1.52 2.98 0 3.58 1.96 3.58 4.5v5.27Z" />
            </svg>
        </Tag>
    );
};

const HomePage = () => {
    const pageRef = useRef(null);
    useScrollReveal(pageRef);
    useProcessReveal(pageRef);
    const [contactNotice, setContactNotice] = useState('');
    return (
        <HomePageWrapper ref={pageRef}>
            <section className="banner_sec" aria-labelledby="hero-title">
                <div className="hero-inner">
                    <div className="hero-copy">
                        <div className="hero-eyebrow"><span /> SEO · LINK BUILDING · DIGITAL PR · CONTENT</div>
                        <h1 id="hero-title">Grow Your Business with <em>Smarter SEO</em> &amp; Digital Marketing Strategies<span className="hero-period">.</span></h1>
                        <p className="hero-description">Build your online presence, earn high-quality backlinks, strengthen your brand authority, and drive sustainable organic growth with our digital marketing solutions.</p>
                        <div className="hero-actions">
                            <a className="hero-primary" href="mailto:akashkar.bloggerslabs@gmail.com">Get a Free Consultation <span aria-hidden="true">↗</span></a>
                            <a className="hero-secondary" href="#services">Explore Our Services <span aria-hidden="true">↓</span></a>
                        </div>
                        <HomeIllustration scene="performance" className="hero-scene" />
                        <p className="hero-trust"><span aria-hidden="true">✧</span> A quality-focused digital marketing partner for businesses and agencies worldwide.</p>
                    </div>
                    <div className="hero-visual" aria-label="Illustration of an organic growth strategy dashboard">
                        <div className="hero-orbit" aria-hidden="true" />
                        <div className="growth-dashboard">
                            <div className="dashboard-top"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>digitalbacklink / growth studio</span><span className="preview-label">STRATEGY PREVIEW</span></div>
                            <div className="dashboard-heading"><div><span className="dashboard-kicker">THE BIG PICTURE</span><h2>Built for organic growth.</h2></div><span className="dashboard-spark" aria-hidden="true">↗</span></div>
                            <div className="growth-metrics"><div><span>SEARCH VISIBILITY</span><strong>Reach further <small>↗</small></strong></div><div><span>BRAND AUTHORITY</span><strong>Build trust <small>✦</small></strong></div></div>
                            <div className="growth-chart">
                                <div className="chart-caption"><span>Organic growth potential</span><span className="chart-legend">Your next chapter</span></div>
                                <svg viewBox="0 0 400 170" role="img" aria-label="Illustrative upward growth curve, not measured results">
                                    <defs><linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1baee7" stopOpacity=".26" /><stop offset="100%" stopColor="#4165ff" stopOpacity="0" /></linearGradient><linearGradient id="hero-chart-line"><stop stopColor="#00bad4" /><stop offset="100%" stopColor="#5654ed" /></linearGradient></defs>
                                    {[35, 80, 125].map(y => <path key={y} d={`M0 ${y}H400`} stroke="#dce7f5" strokeDasharray="4 5" />)}
                                    <path d="M5 145C45 140 55 125 90 125S140 103 175 98S220 78 250 69S300 62 330 42S365 32 395 12V170H5Z" fill="url(#hero-chart-fill)" />
                                    <path d="M5 145C45 140 55 125 90 125S140 103 175 98S220 78 250 69S300 62 330 42S365 32 395 12" fill="none" stroke="url(#hero-chart-line)" strokeWidth="3.5" strokeLinecap="round" />
                                    <circle cx="175" cy="98" r="5" fill="#00bad4" /><circle cx="330" cy="42" r="5" fill="#5260ef" /><circle cx="395" cy="12" r="6" fill="white" stroke="#5260ef" strokeWidth="3" />
                                </svg>
                                <div className="chart-axis"><span>STRATEGY</span><span>EXECUTION</span><span>LONG-TERM GROWTH</span></div>
                            </div>
                            <div className="strategy-row"><span><i />Quality backlinks</span><strong>Authority first</strong></div>
                            <div className="strategy-row"><span><i />Content &amp; technical SEO</span><strong>Working together</strong></div>
                            <div className="dashboard-channels" aria-label="Connected growth channels"><span>SEO</span><i aria-hidden="true" /><span>Link Building</span><i aria-hidden="true" /><span>Digital PR</span><i aria-hidden="true" /><span>Content</span></div>
                        </div>
                        <div className="hero-floating-note"><span aria-hidden="true">✦</span><div><strong>Better connections. Bigger possibilities.</strong><small>One connected digital strategy.</small></div></div>
                    </div>
                </div>
            </section>
            <section className="services-section" id="services" aria-labelledby="services-title">
                <div className="services-inner">
                    <div className="services-heading">
                        <HomeIllustration scene="research" className="services-scene" />
                        <div><span className="services-eyebrow"><i /> WHAT WE DO</span><h2 id="services-title">Our Digital Marketing <span>Services</span></h2></div>
                        <p>Strategic solutions designed to improve online visibility, strengthen brand authority, and support long-term business growth.</p>
                    </div>
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <article className="service-card" key={service.title} style={{ '--service-accent': service.color }}>
                                <div className="service-card-top"><span className="service-icon"><svg viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={service.path} /></svg></span><span className="service-number">0{index + 1}</span></div>
                                <span className="service-label">{service.label}</span>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                <ul>{service.items.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
                                <a className="service-link" href={`mailto:akashkar.bloggerslabs@gmail.com?subject=${encodeURIComponent(`${service.title} enquiry`)}`}>Let's talk <span className="service-link-context">about {service.title}</span><span aria-hidden="true">↗</span></a>
                            </article>
                        ))}
                    </div>
                    <div className="services-bottom"><span className="services-bottom-mark" aria-hidden="true">✦</span><p>Four specialties. <strong>One connected growth strategy.</strong></p><a href="mailto:akashkar.bloggerslabs@gmail.com">Find your starting point <span aria-hidden="true">↗</span></a></div>
                </div>
            </section>
            <section className="about-section" id="about" aria-labelledby="about-title">
                <div className="section-art about-background-art" aria-hidden="true">
                    <img src={`${process.env.PUBLIC_URL}/images/backlink-network.png`} width="1376" height="768" loading="lazy" decoding="async" alt="" />
                </div>
                <div className="about-inner">
                    <div className="about-copy">
                        <span className="about-eyebrow"><i /> ABOUT DIGITAL BACKLINK</span>
                        <h2 id="about-title">Helping Businesses Build a <span>Stronger Digital Presence</span></h2>
                        <p>Digital Backlink is a results-driven SEO and digital marketing agency dedicated to helping businesses strengthen their online presence, improve search engine visibility, and achieve sustainable organic growth.</p>
                        <p>We specialize in SEO, Link Building, Digital PR, and Content Marketing, providing strategic solutions tailored to each client's business goals. Our focus is on quality, relevance, transparency, and long-term value.</p>
                        <p>We work with businesses, agencies, and brands worldwide to help them grow their digital presence and stay competitive in an ever-evolving online landscape.</p>
                        <div className="about-copy-footer">
                            <HomeIllustration scene="growth" className="about-scene" />
                            <ul className="about-values" aria-label="Our core values">{['Quality', 'Relevance', 'Transparency', 'Long-term value'].map(value => <li key={value}><span aria-hidden="true">✓</span>{value}</li>)}</ul>
                        </div>
                    </div>
                    <div className="about-purpose">
                        <div className="purpose-intro"><span className="purpose-line" /><span>OUR PURPOSE. YOUR PROGRESS.</span></div>
                        <article className="purpose-card mission-card">
                            <div className="purpose-card-heading"><span className="purpose-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg></span><span className="purpose-index">01 / THE MISSION</span></div>
                            <h3>Our Mission</h3>
                            <p>To empower businesses with effective digital marketing solutions that improve visibility, strengthen authority, and support sustainable organic growth.</p>
                            <div className="purpose-card-foot"><span>Built around your growth</span><span aria-hidden="true">↗</span></div>
                        </article>
                        <article className="purpose-card vision-card">
                            <div className="purpose-card-heading"><span className="purpose-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg></span><span className="purpose-index">02 / THE VISION</span></div>
                            <h3>Our Vision</h3>
                            <p>To become a trusted global SEO partner, recognized for thoughtful strategies, dependable service, and meaningful results.</p>
                            <div className="purpose-card-foot"><span>Partnership without boundaries</span><span aria-hidden="true">↗</span></div>
                        </article>
                    </div>
                </div>
            </section>
            <section className="difference-section" aria-labelledby="difference-title">
                <div className="difference-inner">
                    <header className="difference-heading">
                        <HomeIllustration scene="quality" className="difference-scene" />
                        <span className="difference-eyebrow">THE DIGITAL BACKLINK DIFFERENCE</span>
                        <h2 id="difference-title">Why Choose <span>Us?</span></h2>
                        <p>We combine quality-focused strategies, industry knowledge, and a client-first approach to deliver meaningful value to every partnership.</p>
                    </header>
                    <div className="difference-grid">
                        {advantages.map(([title, description, path], index) => (
                            <article className="difference-card" key={title}>
                                <div className="difference-card-top"><span className="difference-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg></span><span className="difference-number" aria-hidden="true">0{index + 1}</span></div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                                <span className="difference-card-line" aria-hidden="true" />
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            <section className="approach-section" aria-labelledby="approach-title">
                <div className="section-art approach-background-art" aria-hidden="true">
                    <img src={`${process.env.PUBLIC_URL}/images/seo-discovery.png`} width="1376" height="768" loading="lazy" decoding="async" alt="" />
                </div>
                <div className="approach-inner">
                    <header className="approach-heading">
                        <HomeIllustration scene="planning" className="approach-scene" />
                        <span className="approach-eyebrow">HOW WE THINK</span>
                        <h2 id="approach-title">Our <span>Approach</span></h2>
                        <p>Every successful campaign starts with understanding, thoughtful planning, quality execution, and continuous improvement.</p>
                    </header>
                    <ol className="approach-timeline">
                        {approachSteps.map(([phase, title, description], index) => (
                            <li className="approach-step" key={phase}>
                                <div className="approach-marker" aria-hidden="true"><span>0{index + 1}</span></div>
                                <div className="approach-card">
                                    <span className="approach-phase">{phase}</span>
                                    <h3>{title}</h3>
                                    <p>{description}</p>
                                    <span className="approach-direction" aria-hidden="true">{index === 4 ? '↗' : '→'}</span>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="approach-note"><span aria-hidden="true">↻</span><p>A continuous cycle of learning, refining, and growing together.</p></div>
                </div>
            </section>
            <section className="team-section" id="team" aria-labelledby="team-title">
                <div className="team-inner">
                    <header className="team-heading">
                        <HomeIllustration scene="connections" className="team-scene" />
                        <span className="team-eyebrow">THE PEOPLE BEHIND THE WORK</span>
                        <h2 id="team-title">Meet Our <span>Team</span></h2>
                        <p>A dedicated team with complementary responsibilities across business, SEO, and outreach.</p>
                    </header>
                    <div className="team-grid">
                        {teamMembers.map(member => (
                            <article className="team-card" key={member.name} style={{ '--team-accent': member.accent }}>
                                <div className="team-cover" aria-hidden="true">
                                    {member.coverImage && <img src={member.coverImage} alt="" loading="lazy" />}
                                </div>
                                <div className="team-avatar-wrap">
                                    <div className="team-portrait">
                                        {member.image ? <img src={member.image} alt={member.name} loading="lazy" /> : <div className="team-initials" aria-hidden="true"><span>{member.initials}</span></div>}
                                    </div>
                                    <TeamLinkedIn member={member} />
                                </div>
                                <div className="team-details">
                                    <span className="team-specialty">{member.specialty}</span>
                                    <h3>{member.name}</h3>
                                    <p className="team-role">{member.role}</p>
                                    <p className="team-description">{member.description}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            <section className="process-section" aria-labelledby="process-title">
                <div className="process-inner">
                    <header className="process-heading">
                        <HomeIllustration scene="teamwork" className="process-scene" />
                        <div><span className="process-eyebrow">FROM BRIEF TO DELIVERY</span><h2 id="process-title">Our Working <span>Process</span></h2></div>
                        <p>A structured and transparent workflow keeps every project organized and aligned with your requirements.</p>
                    </header>
                    <ol className="process-grid">
                        {workingProcess.map(([title, description], index) => (
                            <li className="process-card" key={title}>
                                <div className="process-card-top"><span className="process-number">0{index + 1}</span><span className="process-stage">{index < 3 ? 'DEFINE & ALIGN' : 'DELIVER & REFINE'}</span><span className="process-arrow" aria-hidden="true">{index === 5 ? '✓' : '↗'}</span></div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                                <div className="process-track" aria-hidden="true">{workingProcess.map((_, segment) => <span className={segment <= index ? 'is-filled' : ''} key={segment} />)}</div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
            <section className="contact-cta-section" id="seo-audit" aria-labelledby="contact-cta-title">
                <div className="contact-cta-inner">
                    <div className="contact-cta-panel">
                        <HomeIllustration scene="growth" className="cta-scene" />
                        <div className="contact-cta-orbit" aria-hidden="true" />
                        <div className="contact-cta-content">
                            <span className="contact-cta-eyebrow"><i /> YOUR NEXT CHAPTER STARTS HERE</span>
                            <h2 id="contact-cta-title">Let's Grow Your Digital Presence <span>Together</span></h2>
                            <p>Whether you want to improve search visibility, build quality backlinks, increase brand authority, or strengthen your content strategy, let's discuss the right solution for your business.</p>
                            <a className="contact-cta-button" href="mailto:akashkar.bloggerslabs@gmail.com?subject=Digital%20marketing%20consultation">Talk to Our Team <span aria-hidden="true">↗</span></a>
                        </div>
                    </div>
                </div>
            </section>
            <section className="contact-section" id="contact" aria-labelledby="contact-title">
                <div className="contact-inner">
                    <header className="contact-heading"><span>GET IN TOUCH</span><h2 id="contact-title">Contact <em>Digital Backlink</em></h2><p>Tell us a little about your project. Our team can discuss your requirements and the next steps.</p></header>
                    <div className="contact-layout">
                        <aside className="contact-info">
                            <span className="contact-info-icon" aria-hidden="true">↗</span>
                            <h3>Let's start a conversation.</h3>
                            <p>Use the form to tell us which services you are interested in and what you would like to achieve.</p>
                            {/* Replace these placeholder contact details when ready. */}
                            <div className="contact-detail"><span>EMAIL</span><a href="mailto:hello@example.com">hello@example.com <span aria-hidden="true">↗</span></a></div>
                            <div className="contact-detail"><span>WEBSITE</span><a href="https://example.com" target="_blank" rel="noopener noreferrer">www.example.com <span aria-hidden="true">↗</span><span className="service-link-context"> (opens in a new tab)</span></a></div>
                            <HomeIllustration scene="mail" className="contact-scene" />
                            <div className="contact-info-note">Your goals. Our next conversation.</div>
                        </aside>
                        <form className="contact-form" onSubmit={event => { event.preventDefault(); setContactNotice('This form is a demo. Your message has not been sent. Message delivery will be available once our contact details are connected.'); }}>
                            <div className="contact-form-intro"><h3>Tell us about your project</h3><span>LET'S CONNECT</span></div>
                            <div className="contact-fields">
                                <label htmlFor="contact-name">Name <span>*</span><input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label>
                                <label htmlFor="contact-email">Email Address <span>*</span><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} /></label>
                                <label htmlFor="contact-company">Company Name<input id="contact-company" name="company" autoComplete="organization" placeholder="Your company" maxLength={150} /></label>
                                <label htmlFor="contact-service">Service Required <span>*</span><select id="contact-service" name="service" defaultValue="" required><option value="" disabled>Choose a service</option>{services.map(service => <option key={service.title}>{service.title}</option>)}<option>Multiple Services</option></select></label>
                                <label className="contact-message" htmlFor="contact-message">Your Message <span>*</span><textarea id="contact-message" name="message" placeholder="Tell us about your project..." rows={5} required maxLength={5000} /></label>
                            </div>
                            <p className="contact-demo-note">Demo form — message delivery is not connected yet.</p>
                            <button className="contact-submit" type="submit">Send Message <span aria-hidden="true">↗</span></button>
                            <p className="contact-form-status" role="status">{contactNotice}</p>
                        </form>
                    </div>
                </div>
            </section>
        </HomePageWrapper>
    );
}

export default HomePage;
