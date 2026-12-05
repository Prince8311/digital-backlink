import { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material';
import { ServicePageWrapper } from '../../Styles/Admin/ServicesStyle';

const initialServices = [
    { id: 1, name: 'Editorial SaaS Guest Posts', description: 'Build authority with thoughtfully written content on relevant SaaS publications. Connect your brand with the audiences that matter.' },
    { id: 2, name: 'Tier-1 Digital PR Outreach', description: 'Turn your expertise into stories worth sharing. Earn meaningful coverage through targeted outreach to trusted publishers.' },
    { id: 3, name: 'High-DR Niche Link Insertions', description: 'Place your brand within established, relevant content. Strengthen your backlink profile with contextual links that make sense.' },
    { id: 4, name: 'Programmatic SEO Architecture', description: 'Create a scalable foundation for organic discovery with structured landing pages, thoughtful internal linking, and search-led architecture.' },
    { id: 5, name: 'Toxic Link Audit & Cleanup', description: 'Understand the quality of your backlink profile. Identify potentially harmful links and build a clear plan for a healthier search presence.' },
];
const paths = {
    service: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
    plus: 'M12 5v14M5 12h14',
    edit: 'm15 4 5 5M3 21l5-1L21 7a2 2 0 0 0-5-5L3 15v6ZM12 21h9',
    delete: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;

const ServicePage = () => {
    const [services, setServices] = useState(initialServices);
    const [dialog, setDialog] = useState(null);
    const [draft, setDraft] = useState({ name: '', description: '' });
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const openEditor = service => {
        setDraft(service ? { name: service.name, description: service.description } : { name: '', description: '' });
        setError('');
        setDialog({ type: 'edit', id: service?.id });
    };
    const save = event => {
        event.preventDefault();
        const cleaned = { name: draft.name.trim(), description: draft.description.trim() };
        if (!cleaned.name || !cleaned.description) { setError('Enter a service name and description.'); return; }
        setServices(current => dialog.id
            ? current.map(service => service.id === dialog.id ? { ...service, ...cleaned } : service)
            : [...current, { ...cleaned, id: Math.max(0, ...current.map(service => service.id)) + 1 }]);
        setNotice(`${cleaned.name} ${dialog.id ? 'updated' : 'added'}.`);
        setDialog(null);
    };

    return (
        <ServicePageWrapper>
            <header className="services-heading">
                <div><div className="services-eyebrow"><Icon name="service" /> SERVICE MANAGEMENT</div><h1>Our services<span>.</span></h1><p>Shape your offerings. Manage the services that help your clients grow.</p></div>
                <button type="button" className="services-add" onClick={() => openEditor()}><Icon name="plus" />Add service</button>
            </header>
            <section aria-labelledby="service-catalog-title">
                <div className="services-section-heading"><h2 id="service-catalog-title">Service collection <span>{services.length}</span></h2><p>Your expertise, all in one place</p></div>
                <div className="services-grid">
                    {services.map(service => <article className="service-card" key={service.id}>
                        <div className="service-card-top"><span className="service-icon"><Icon name="service" /></span><span className="service-tag">SEO & growth</span></div>
                        <h3>{service.name}</h3><p className="service-description">{service.description}</p>
                        <footer className="service-actions"><button type="button" className="service-edit" onClick={() => openEditor(service)} aria-label={`Edit ${service.name}`}><Icon name="edit" />Edit service</button><button type="button" className="service-delete" onClick={() => setDialog({ type: 'delete', service })} aria-label={`Delete ${service.name}`} title="Delete service"><Icon name="delete" /></button></footer>
                    </article>)}
                </div>
            </section>
            <footer className="services-note"><span>Preview collection · Changes reset on refresh.</span><span role="status">{notice}</span></footer>
            <Dialog open={dialog?.type === 'edit'} onClose={() => setDialog(null)} fullWidth maxWidth="sm" aria-labelledby="service-editor-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
                <form onSubmit={save}><DialogTitle id="service-editor-title">{dialog?.id ? 'Edit service' : 'Add service'}</DialogTitle><DialogContent sx={{ display: 'grid', gap: 2.5, pt: '12px !important' }}>
                    <TextField autoFocus label="Service name" required fullWidth value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} slotProps={{ htmlInput: { maxLength: 100 } }} />
                    <TextField label="Description" required multiline minRows={4} fullWidth value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} slotProps={{ htmlInput: { maxLength: 2000 } }} helperText="Explain what this service offers and how it helps your clients." />
                    {error && <p role="alert" style={{ margin: 0, color: '#b63850' }}>{error}</p>}
                </DialogContent><DialogActions sx={{ px: 3, pb: 3 }}><Button onClick={() => setDialog(null)}>Cancel</Button><Button variant="contained" disableElevation type="submit">Save service</Button></DialogActions></form>
            </Dialog>
            <Dialog open={dialog?.type === 'delete'} onClose={() => setDialog(null)} fullWidth maxWidth="xs" aria-labelledby="service-delete-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
                <DialogTitle id="service-delete-title">Delete service?</DialogTitle><DialogContent sx={{ overflowWrap: 'anywhere' }}>Remove {dialog?.service?.name} from this collection?</DialogContent><DialogActions sx={{ px: 3, pb: 3 }}><Button onClick={() => setDialog(null)}>Cancel</Button><Button color="error" variant="contained" disableElevation onClick={() => { setServices(current => current.filter(service => service.id !== dialog.service.id)); setNotice(`${dialog.service.name} deleted.`); setDialog(null); }}>Delete service</Button></DialogActions>
            </Dialog>
        </ServicePageWrapper>
    );
};

export default ServicePage;
