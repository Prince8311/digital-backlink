import { PrivacyPolicyPageWrapper } from '../Styles/PrivacyPolicyStyle';

const privacySections = [
    { title: 'Information We Collect', text: 'Depending on how you interact with us, we may collect:', items: [
        ['Contact information', 'name, email address, phone number, company or business name, and business address where required.'],
        ['Project information', 'website URLs, target keywords, anchor text, SEO and link building requirements, content, campaign details, and information you choose to provide.'],
        ['Technical information', 'IP address, browser and device information, operating system, pages visited, and general website usage data.'],
    ], note: 'We aim to collect only information reasonably necessary for our business operations and service delivery.' },
    { title: 'How We Use Your Information', text: 'We may use information to respond to inquiries, provide and manage our services, communicate about orders and projects, process or confirm payments, prepare quotations and invoices, improve our website and customer experience, maintain business records, prevent fraud, and meet applicable legal obligations.' },
    { title: 'How We Share Information', text: 'Digital Backlink does not sell or rent personal information. We may share relevant information where reasonably necessary with website owners and publishers to arrange agreed placements, service providers supporting our website or business operations, payment providers to process transactions, and professional advisers or authorities where required by law. We aim to share only the information necessary for the relevant purpose.' },
    { title: 'Cookies and Similar Technologies', text: 'Our website may use cookies or similar technologies to support functionality, remember preferences, understand visitor activity, and improve performance. You can manage or disable cookies through your browser settings, although some features may not work as intended. If analytics or advertising tools are enabled, their providers may process information under their own privacy policies. This policy should be updated if specific tracking tools are added to the website.' },
    { title: 'Data Protection and Security', text: 'We take reasonable technical and organizational measures to protect information against unauthorized access, disclosure, alteration, or destruction. However, no method of electronic storage or internet transmission is completely secure, and absolute security cannot be guaranteed.' },
    { title: 'Data Retention', text: 'We retain personal information for as long as reasonably necessary to provide services, maintain business and transaction records, resolve disputes and inquiries, and meet legal or regulatory obligations. When information is no longer required, we will take reasonable steps to delete or securely dispose of it, subject to applicable requirements.' },
    { title: 'Third-Party Websites', text: 'Our website or services may link to third-party websites, including publisher websites and external platforms. We do not control their privacy practices or content. We encourage you to review the privacy policies of websites you visit.' },
    { title: 'Your Privacy Rights', text: 'Depending on your location and applicable data protection laws, you may have rights to request access to, correction of, or deletion of your personal information; object to or restrict certain processing; withdraw consent where processing is based on consent; or ask how your information is used. To exercise an applicable right, contact us using the details below. We may need to verify your identity before responding.' },
    { title: 'International Data Transfers', text: 'Because we may work with clients, publishers, and service providers in different countries, information may be transferred to or processed in a country other than your country of residence. Where required, we will take reasonable steps to ensure that such transfers comply with applicable data protection requirements.' },
    { title: "Children's Privacy", text: "Our website and services are intended for businesses, professionals, and individuals legally able to use them. We do not knowingly collect children's personal information in violation of applicable law. If we become aware that such information has been collected, we will take reasonable steps to address it." },
    { title: 'Changes to This Privacy Policy', text: 'We may update this Privacy Policy to reflect changes in our business practices, website functionality, or legal requirements. Updates will be published on this page with a revised effective date. We encourage visitors to review this page periodically.' },
    { title: 'Contact Us', text: 'For questions, concerns, or privacy requests, contact us at:' },
];

const PrivacyPolicyPage = () => {
    return (
        <PrivacyPolicyPageWrapper>
            <header className="legal-hero" id="privacy-top">
                <div className="legal-container">
                    <a className="legal-home" href="/">← Back to home</a>
                    <span className="legal-eyebrow">YOUR INFORMATION MATTERS</span>
                    <h1>Privacy <span>Policy</span></h1>
                    <p>This Privacy Policy explains what information Digital Backlink may collect, why we use it, and the choices and rights you may have when you visit our website or use our services.</p>
                    <div className="legal-meta"><span>Digital Backlink</span><span>Effective date: <time dateTime="2026-11-16">November 16, 2026</time></span><span>12 sections</span></div>
                </div>
            </header>
            <div className="legal-layout">
                <aside><nav aria-label="Privacy policy sections"><h2>On this page</h2><ol>{privacySections.map(({ title }, index) => <li key={title}><a href={`#privacy-${index + 1}`}><span>{String(index + 1).padStart(2, '0')}</span>{title}</a></li>)}</ol><a className="legal-top" href="#privacy-top">Back to top ↑</a></nav></aside>
                <article className="legal-document" aria-label="Privacy Policy">
                    <div className="legal-welcome"><span>OUR COMMITMENT TO YOUR PRIVACY</span><p>Digital Backlink respects your privacy and is committed to handling personal information responsibly. This policy applies when you visit our website, contact us, or use our SEO and digital marketing services.</p></div>
                    {privacySections.map(({ title, text, items, note }, index) => (
                        <section id={`privacy-${index + 1}`} key={title} aria-labelledby={`privacy-heading-${index + 1}`}>
                            <h2 id={`privacy-heading-${index + 1}`}><span>{String(index + 1).padStart(2, '0')}</span>{title}</h2>
                            <p>{text}</p>
                            {items && <ul className="privacy-information-list">{items.map(([label, description]) => <li key={label}><strong>{label}:</strong> {description}</li>)}</ul>}
                            {note && <p className="legal-note">{note}</p>}
                            {index === 11 && <dl><div><dt>Company</dt><dd>Digital Backlink</dd></div><div><dt>Email</dt><dd><a href="mailto:contact.digitalbacklink@gmail.com">contact.digitalbacklink@gmail.com</a></dd></div><div><dt>Website</dt><dd><a href="https://digitalbacklink.com">https://digitalbacklink.com</a></dd></div></dl>}
                        </section>
                    ))}
                    <div className="legal-end"><a href="/terms-and-conditions">Read Terms &amp; Conditions ↗</a><a href="#privacy-top">Back to top ↑</a></div>
                </article>
            </div>
        </PrivacyPolicyPageWrapper>
    );
}

export default PrivacyPolicyPage;
