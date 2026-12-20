import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Rating } from '@mui/material';
import { DashboardPageWrapper } from '../../Styles/Admin/DashboardStyle';
import { getApiEndpoints } from '../../Services/Api/ApiConfig';
import axiosInstance from '../../Services/Middleware/AxiosInstance';
import { menuItems, SidebarIcon } from '../Components/Sidebar';
import { UserData } from '../Context/PageContext';

const api = getApiEndpoints();
const sections = menuItems.filter(item => item.id !== 'dashboard');
const labels = { users: 'Portal users', members: 'Team members', services: 'Services', feedback: 'Customer reviews' };
const percent = (count, total) => total ? Math.round(count / total * 100) : 0;
const dateLabel = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

async function fetchSection(id, signal) {
    const url = id === 'feedback' ? api.feedbacks : api[id];
    const stars = [0, 0, 0, 0, 0];
    const recent = [];
    let loaded = 0;
    for (let page = 1; ; page++) {
        const { data } = await axiosInstance.get(url, { params: { page }, signal });
        if (data?.status !== 200 || !Number.isInteger(data.totalCount)) throw new Error('Invalid summary');
        if (id !== 'feedback') return { total: data.totalCount, active: data.activeCount, inactive: data.inactiveCount };
        if (Number(data.currentPage) !== page || !Array.isArray(data.feedbacks)) throw new Error('Invalid feedback page');
        for (const row of data.feedbacks) {
            stars[Number(row.rating) - 1]++;
            recent.push(row);
        }
        // Keep only the newest three submissions as we count ratings across pages.
        recent.sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id);
        recent.splice(3);
        loaded += data.feedbacks.length;
        if (loaded >= data.totalCount) return { total: data.totalCount, average: data.averageRating, positive: data.positiveCount, stars, recent };
        if (!data.feedbacks.length) throw new Error('Incomplete feedback list');
    }
}

function Ratings({ data }) {
    return <section>
        <h2>Customer ratings</h2>
        {data ? <div className="distribution">
            <div className="score">
                <strong>{data.total ? data.average : '—'}<small> / 5</small></strong>
                <Rating readOnly value={data.average} precision={0.1} size="small" />
                <span>{data.total ? percent(data.positive, data.total) + '% rated 4 or 5 stars' : 'No reviews yet'}</span>
            </div>
            <div className="bars">{[5, 4, 3, 2, 1].map(star => {
                const count = data.stars[star - 1];
                return <div key={star}><span>{star} ★</span><i><b style={{ width: percent(count, data.total) + '%' }} /></i><strong>{count}</strong></div>;
            })}</div>
        </div> : <Placeholder data={data} />}
    </section>;
}

function Placeholder({ data }) {
    return <p>{data === null ? 'Data unavailable' : 'Loading…'}</p>;
}

function Access({ data }) {
    return <section>
        <h2>Account status</h2>
        {data ? <div className="access">
            <div className="ring" style={{ '--active': percent(data.active, data.total) + '%' }}>
                <div><strong>{data.total ? percent(data.active, data.total) + '%' : '—'}</strong>Active</div>
            </div>
            <div className="legend"><div>Active <strong>{data.active}</strong></div><div>Inactive <strong>{data.inactive}</strong></div></div>
        </div> : <Placeholder data={data} />}
    </section>;
}

function Latest({ data }) {
    return <section>
        <header><h2>Latest feedback</h2><Link to="/admin/feedback">View all ↗</Link></header>
        {!data ? <Placeholder data={data} /> : !data.total ? <p>No feedback yet</p> : data.recent.map(row => (
            <article key={row.id}>
                <div className="customer"><b aria-hidden="true">{row.name.trim().charAt(0).toUpperCase()}</b><strong>{row.name}</strong></div>
                <Rating value={Number(row.rating)} readOnly size="small" />
                <span title={row.message}>{row.message}</span>
                <time dateTime={row.created_at.slice(0, 10)}>{dateLabel.format(new Date(row.created_at.slice(0, 10) + 'T00:00:00'))}</time>
            </article>
        ))}
    </section>;
}

export default function DashboardPage() {
    const { userDetails } = UserData();
    const name = userDetails?.name?.trim().split(/\s+/)[0];
    const [stats, setStats] = useState({});
    const [revision, setRevision] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        sections.forEach(async ({ id }) => {
            const result = await fetchSection(id, controller.signal).catch(() => null);
            if (!controller.signal.aborted) setStats(current => ({ ...current, [id]: result }));
        });
        return () => controller.abort();
    }, [revision]);
    const loading = sections.some(({ id }) => stats[id] === undefined);
    const failed = sections.filter(({ id }) => stats[id] === null);
    return <DashboardPageWrapper>
        <div className="overview">
            <header>
                <div><div className="eyebrow">Workspace overview</div>
                    <h1>{name ? 'Welcome back, ' + name : 'Dashboard'}<em>.</em></h1>
                </div>
                <button disabled={loading} onClick={() => { setStats({}); setRevision(value => value + 1); }}>
                    <SidebarIcon path="M20 11a8 8 0 1 0-2 6M20 4v7h-7" />{loading ? 'Loading…' : 'Refresh'}
                </button>
            </header>
            {!!failed.length && <div role="alert">Couldn’t load {failed.map(item => item.label).join(', ')}. Select Refresh to retry.</div>}
            <div className="metrics">
                {sections.map(({ id, path }) => <Link key={id} to={'/admin/' + id}>
                    <div><i><SidebarIcon path={path} /></i><SidebarIcon path="M5 19 19 5M6 5h13v13" /></div>
                    <strong>{stats[id]?.total ?? (stats[id] === null ? '—' : '…')}</strong>
                    {labels[id]}
                </Link>)}
            </div>
            <div className="charts"><Ratings data={stats.feedback} /><Access data={stats.users} /></div>
            <Latest data={stats.feedback} />
        </div>
    </DashboardPageWrapper>;
}
