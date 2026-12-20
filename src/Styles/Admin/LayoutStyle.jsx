import { styled } from "@mui/material";

export const SkeletonBoxWrapper = styled('div')`
    position: relative;
    border-radius: 4px;
    background: rgb(224, 224, 224);
    animation: pulse 1.4s infinite ease-in-out;

    @keyframes pulse {
        0% { opacity: 1; }
        50% { opacity: 0.4; }
        100% { opacity: 1; }
    }
`;

export const AdminLayoutWrapper = styled('div')`
    position: relative;
    width: 100%;
    box-sizing: border-box;
    display: flex;
    height: 100vh;
    height: 100dvh;
    background-color: #f5f8fc;

    .panel_left {
        position: relative;
        width: 300px;
        flex: 0 0 300px;
        height: 100%;
    }

    .panel_right {
        position: relative;
        flex: 1;
        min-width: 0;
        height: 100%;
    }
    @media (max-width: 900px) {
        .panel_left { width: 68px; flex-basis: 68px; }
        .panel_left aside { padding: 16px 8px; }
        .panel_left .sidebar-brand, .panel_left .sidebar-menu-item { padding: 8px 0; justify-content: center; }
        .panel_left .sidebar-profile { display: flex; justify-content: center; }
        .panel_left .sidebar-menu-item span, .panel_left .sidebar-menu-label, .panel_left .brand-wordmark,
        .panel_left .sidebar-user, .panel_left .sidebar-avatar { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    }
`;

export const AdminSidebarWrapper = styled('aside')`
    position: relative;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    min-height: 0;
    padding: 30px 20px 18px;
    border-right: 1px solid #e4ebf5;
    background: linear-gradient(180deg, #ffffff 70%, #f9fcff);
    color: #203552;
    *, *::before, *::after { box-sizing: border-box; }
    .sidebar-brand { display: flex; flex-shrink: 0; align-items: center; gap: 12px; padding: 0 8px 29px; text-decoration: none; border-bottom: 1px solid #edf1f7; }
    .sidebar-brand img { width: 46px; height: 42px; object-fit: contain; padding: 4px; background: #fff; border: 1px solid #e5edf7; border-radius: 12px; box-shadow: 0 4px 12px #19356b0a; }
    .sidebar-navigation { flex: 1; min-height: 0; overflow-y: auto; padding: 27px 0; }
    .sidebar-menu-label { margin: 0 14px 15px; font-size: 10px; letter-spacing: 1.8px; font-weight: 500; color: #91a0b5; }
    nav { display: flex; flex-direction: column; gap: 7px; }
    .sidebar-menu-item { display: flex; align-items: center; gap: 13px; min-height: 49px; padding: 12px 14px; color: #718099; text-decoration: none; font-size: 14px; font-weight: 500; border: 1px solid transparent; border-radius: 11px; transition: background .18s, color .18s; }
    svg { display: block; width: 21px; height: 21px; flex-shrink: 0; }
    .sidebar-menu-item:hover { color: #2467b5; background: #f5f9ff; }
    .sidebar-menu-item.is-active { color: #1974c6; background: linear-gradient(105deg, #eafaff, #edf2ff); border-color: #ddecfa; }
    .sidebar-active-mark { width: 5px; height: 5px; border-radius: 50%; background: #1baaca; margin-left: auto; }
    .sidebar-profile { flex-shrink: 0; display: grid; grid-template-columns: 44px minmax(0, 1fr) 34px; align-items: center; gap: 10px; padding: 17px 4px 0; border-top: 1px solid #e6edf6; }
    .sidebar-avatar { display: block; width: 44px; height: 44px; object-fit: cover; border-radius: 12px; border: 1px solid #dcecf6; background: #e6f7fc; }
    .sidebar-user { min-width: 0; width: 100%; }
    .sidebar-user strong, .sidebar-user > span { display: block; width: 100%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
    .sidebar-user strong { font-size: 13px; font-weight: 600; line-height: 1.6; color: #2b405e; }
    .sidebar-user > span { margin-top: 2px; color: #8998ad; font-size: 11px; line-height: 1.6; }
    .sidebar-logout { display: grid; place-items: center; width: 34px; height: 38px; padding: 0; background: transparent; border: 1px solid transparent; border-radius: 9px; color: #8797ae; cursor: pointer; }
    .sidebar-logout:hover { color: #cd5262; background: #fff3f5; border-color: #f9dfe4; }
    a:focus-visible, button:focus-visible { outline: 2px solid #218bd0; outline-offset: 3px; }
    @media (max-width: 600px) { padding: 24px 14px 16px; .sidebar-brand { gap: 10px; padding-inline: 4px; } }
    @media (prefers-reduced-motion: reduce) { .sidebar-menu-item { transition: none; } }
`;
