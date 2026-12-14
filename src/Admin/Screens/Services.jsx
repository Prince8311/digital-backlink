import { useEffect, useState } from 'react';
import { ServicePageWrapper } from '../../Styles/Admin/ServicesStyle';
import { getApiEndpoints } from '../../Services/Api/ApiConfig';
import { toast } from 'react-toastify';
import axiosInstance from '../../Services/Middleware/AxiosInstance';
import SkeletonLoader from '../Components/Loader/SkeletonLoader';

import ServiceEditorModal from '../Components/Modals/ServiceEditorModal';
import DeleteServiceModal from '../Components/Modals/DeleteServiceModal';

const paths = {
    service: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
    plus: 'M12 5v14M5 12h14',
    edit: 'm15 4 5 5M3 21l5-1L21 7a2 2 0 0 0-5-5L3 15v6ZM12 21h9',
    delete: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;

const ServicePage = () => {
    const api = getApiEndpoints();
    const [isInitialLoading, setIsInitialLoading] = useState(false);
    const [services, setServices] = useState([]);
    const [totalCount, setTotalCount] = useState('');
    const [page, setPage] = useState(1);
    const [dialog, setDialog] = useState(null);
    const closeDialog = () => setDialog(null);
    const deleteService = () => {
        if (dialog?.type !== 'delete' || !dialog.service) return;
        setServices(current => current.filter(service => service.id !== dialog.service.id));
        closeDialog();
    };
    const openEditor = (mode, service) => setDialog({ type: 'editor', mode, service });

    const fetchServices = async (showSkeleton = false, pageNumber = 1) => {
        if (showSkeleton) {
            setIsInitialLoading(true);
        }
        try {
            const response = await axiosInstance.get(api.services, {
                params: {
                    page: pageNumber,
                }
            });
            if (response.data.status === 200) {
                console.log('Services:', response.data);
                setServices(response.data.services);
                setTotalCount(response.data.totalCount);
            }
        } catch (error) {
            toast.error(error.response?.data.message || error.message);
        } finally {
            setIsInitialLoading(false);
        }
    }

    useEffect(() => {
        fetchServices(true, page);
    }, [page]);

    return (
        <ServicePageWrapper>
            <header className="services-heading">
                <div><div className="services-eyebrow"><Icon name="service" /> SERVICE MANAGEMENT</div><h1>Our services<span>.</span></h1><p>Shape your offerings. Manage the services that help your clients grow.</p></div>
                <button type="button" className="services-add" onClick={() => openEditor('add')}><Icon name="plus" />Add service</button>
            </header>
            <section aria-labelledby="service-catalog-title">
                <div className="services-section-heading"><h2 id="service-catalog-title">Service collection <span>{services.length}</span></h2><p>Your expertise, all in one place</p></div>
                <div className="services-list">
                    {
                        isInitialLoading ? (
                            Array.from({ length: 2 }).map((_, index) => (
                                <SkeletonLoader width="300px" height="200px" />
                            ))
                        ) : services.length > 0 ? (
                            services.map((service, index) =>
                                <article className="service-card" key={index}>
                                    <div className="service-card-top"><span className="service-icon"><Icon name="service" /></span><span className="service-tag">SEO & growth</span></div>
                                    <h3>{service.name}</h3><p className="service-description">{service.description}</p>
                                    <footer className="service-actions"><button type="button" className="service-edit" onClick={() => openEditor('edit', service)} aria-label={`Edit ${service.name}`}><Icon name="edit" />Edit service</button><button type="button" className="service-delete" onClick={() => setDialog({ type: 'delete', service })} aria-label={`Delete ${service.name}`} title="Delete service"><Icon name="delete" /></button></footer>
                                </article>
                            )
                        ) : (
                            <div className="services-empty">
                                <img className="services-empty-illustration" src={`${process.env.PUBLIC_URL}/images/services-empty.svg`} width="360" height="260" alt="An empty collection box with a floating service card" />
                                <h3>No services yet</h3>
                                <p>Your collection is ready for its first service. Add an offering to get started.</p>
                            </div>
                        )
                    }
                </div>
            </section>
            {dialog?.type === 'editor' && (
                <ServiceEditorModal
                    open
                    mode={dialog.mode}
                    service={dialog.service}
                    onClose={closeDialog}
                    refreshServices={() => fetchServices(false, page)}
                />
            )}
            <DeleteServiceModal
                open={dialog?.type === 'delete'}
                service={dialog?.service}
                onConfirm={deleteService}
                onClose={closeDialog}
            />
        </ServicePageWrapper>
    );
};

export default ServicePage;
