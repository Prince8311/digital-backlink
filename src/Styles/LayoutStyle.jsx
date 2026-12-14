import styled from "@emotion/styled";

export const PageWrapper = styled('div')`
    position: relative;
    width: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;

    .top_section {
        position: sticky;
        top: 0;
        width: 100%;
        z-index: 999;
    }

    .body_section {
        position: relative;
        width: 100%;
    }
    
    .bottom_section {
        position: relative;
        margin-top: 15px;
        width: 100%;
        margin-top: auto;
    }
`;

export const NavbarWrapper = styled('header')`
    position: relative;
    width: 100%;
    display: flex;
    justify-content: center;
    background: rgba(255, 255, 255, .94);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid #f0f3f8;
    box-shadow: 0 5px 18px rgba(27, 53, 95, .04);
    z-index: 20;
    &, * { box-sizing: border-box; }
    a { text-decoration: none; }
    a:focus-visible, button:focus-visible { outline: 3px solid #7c71ff; outline-offset: 4px; }
    .navbar-inner { width: 100%; max-width: 1440px; min-height: 78px; padding: 16px 4.4%; display: flex; align-items: center; justify-content: space-between; gap: 28px; }
    .brand { display: flex; align-items: center; gap: 13px; flex-shrink: 0; color: #10172c; }
    .brand img { width: 38px; height: 34px; object-fit: contain; }
    .brand strong { display: block; font-size: 18px; font-weight: 700; letter-spacing: -.6px; line-height: 1.3; }
    .navigation { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 5px; border: 1px solid #e4eaf2; border-radius: 30px; background: #f1f5f9; box-shadow: inset 0 2px 3px #dfe5ed80; }
    .navigation a { padding: 8px 15px; white-space: nowrap; color: #485973; font-size: 13px; border-radius: 24px; transition: background .2s, color .2s; }
    .navigation a:hover { color: #2155ff; background: #ffffff90; }
    .navigation a.active { color: #fff; background: #111d38; font-size: 13px; font-weight: 500; box-shadow: 0 4px 12px #17274525; }
    .navbar-actions { display: flex; align-items: center; gap: 15px; flex-shrink: 0; }
    .audit-button { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 9px 23px; border-radius: 24px; background: linear-gradient(105deg, #00b8d3, #2045e5); box-shadow: 0 4px 14px #145be12b; color: #fff; font-size: 13px; font-weight: 700; white-space: nowrap; }
    .audit-button:hover { filter: brightness(1.08); }
    .account-button, .menu-toggle { width: 35px; height: 35px; display: grid; place-items: center; border: 1px solid #c9dfff; border-radius: 50%; color: #2155ff; background: #f1f7ff; }
    .account-button svg { width: 17px; height: 17px; }
    .menu-toggle { display: none; cursor: pointer; font-size: 19px; width: 44px; height: 44px; border-radius: 13px; }
    .menu-toggle svg { width: 21px; height: 21px; }
    &::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, #00bbd980, #7865f870, transparent); }
    .navbar-inner { min-height: 66px; padding-block: 8px; }
    .brand img { width: 46px; height: 42px; padding: 4px; background: #fff; border: 1px solid #e5edf7; border-radius: 12px; box-shadow: 0 4px 12px #19356b0a; }
    .brand strong { letter-spacing: -.7px; }
    .navigation { padding: 4px; gap: 2px; background: #f3f6fb; border-color: #e7ecf5; box-shadow: inset 0 1px 3px #22345106; }
    .navigation a { font-weight: 500; transition: color .25s ease, background-color .25s ease, box-shadow .25s ease; }
    @media (prefers-reduced-motion: reduce) { .navigation a { transition: none; } }
    .audit-button { min-height: 44px; padding-inline: 20px; background: linear-gradient(115deg, #00a9c6, #3155e7 70%, #6f4de4); box-shadow: 0 5px 16px #3155e72b, inset 0 1px 0 #ffffff40; transition: transform .2s, box-shadow .2s; }
    .audit-button:hover { transform: translateY(-2px); box-shadow: 0 8px 22px #3155e740; }
    .audit-button span { font-size: 0; }
    .audit-button span::after { content: '\\2197'; font-size: 19px; font-weight: 400; }
    .menu-toggle:hover { background: #e5edff; }
    @media (prefers-reduced-motion: reduce) { a { transition: none !important; } }
    @media (max-width: 1150px) {
        .navbar-inner { gap: 16px; padding-inline: 24px; }
        .navigation { gap: 0; }
        .navigation a { padding-inline: 10px; }
        .audit-button { padding-inline: 15px; }
    }
    @media (max-width: 1000px) {
        .menu-toggle { display: grid; }
        .navigation { display: none; position: absolute; top: 100%; left: 20px; right: 20px; padding: 12px; border-radius: 18px; background: #f1f5f9; box-shadow: 0 12px 24px #182d501a; }
        .navigation.is-open { display: flex; flex-direction: column; align-items: stretch; }
        .navigation a { padding: 12px 16px; }
    }
    @media (max-width: 540px) {
        .navbar-inner { padding: 8px 16px; flex-wrap: wrap; gap: 8px; }
        .brand strong { font-size: 16px; }
        .brand { gap: 8px; }
        .navbar-actions { gap: 8px; }
        .audit-button { position: absolute; top: 58px; left: 16px; right: 16px; min-height: 38px; padding-block: 5px; }
        .navbar-inner { padding-bottom: 50px; }
    }
`;

export const FooterWrapper = styled('footer')`
    position: relative;
    isolation: isolate;
    overflow: hidden;
    color: #98afcf;
    background: #090f24;
    &, * { box-sizing: border-box; }
    &::before { content: ''; position: absolute; inset: 0 0 auto; height: 2px; background: linear-gradient(90deg, #00c6e5, #5066ff 50%, #a06cff); }
    &::after { content: ''; position: absolute; z-index: -1; inset: 0; pointer-events: none; background: radial-gradient(ellipse at 98% 0%, #4542a91f, transparent 48%), radial-gradient(ellipse at 0% 100%, #00b9d509, transparent 45%); }
    .footer-inner { max-width: 1440px; margin: 0 auto; padding: 44px 4.4% 0; }
    a { color: inherit; text-decoration: none; transition: color .2s, background .2s, border-color .2s, transform .2s; }
    a:focus-visible { outline: 2px solid #26d7f2; outline-offset: 5px; border-radius: 4px; }
    a:hover { color: #e9faff; }
    svg { width: 17px; height: 17px; flex-shrink: 0; }
    .footer-grid { display: grid; grid-template-columns: 1.45fr 1.05fr .65fr 1.1fr; gap: 38px; padding-bottom: 38px; }
    .footer-grid > * { min-width: 0; }
    .footer-brand { display: inline-flex; align-items: center; gap: 10px; color: #fff; }
    .footer-logo { display: grid; place-items: center; width: 49px; height: 39px; background: #fff; border-radius: 9px; box-shadow: 0 0 24px #45adf212; }
    .footer-logo img { width: 39px; height: 30px; object-fit: contain; }
    .footer-brand strong { display: block; font-size: 19px; letter-spacing: -.7px; line-height: 1.3; }
    .footer-description, .footer-network p { font-size: 12px; line-height: 1.85; margin: 16px 0 20px; }
    .footer-contact { display: grid; gap: 7px; font: normal 11px/1.6 ui-monospace, SFMono-Regular, Consolas, monospace; letter-spacing: .2px; }
    .footer-contact > a, .footer-contact > span { display: flex; align-items: flex-start; gap: 8px; }
    .footer-contact span { overflow-wrap: anywhere; }
    .footer-contact svg { width: 14px; height: 16px; color: #00c7ed; }
    .footer-column h2 { margin: 0 0 17px; color: #f5f7ff; font-size: 16px; font-weight: 600; letter-spacing: -.4px; line-height: 1.5; }
    .footer-column ul { display: grid; gap: 8px; list-style: none; padding: 0; margin: 0; }
    .footer-column li { font-size: 12px; line-height: 1.6; }
    .footer-column li a { display: inline-flex; align-items: baseline; gap: 9px; }
    .footer-column li a:hover { color: #39d8f2; transform: translateX(3px); }
    .link-chevron { color: #00c7ed; font-size: 18px; line-height: 12px; }
    .footer-network p { margin: 0 0 18px; }
    .footer-connect { display: flex; flex-wrap: wrap; gap: 9px; margin-bottom: 16px; }
    .footer-connect a, .footer-connect > span { display: grid; place-items: center; width: 37px; height: 37px; background: #19243a; color: #c4d8f3; border: 1px solid #ffffff0d; border-radius: 50%; }
    .footer-connect a:hover { transform: translateY(-3px); background: #12394c; border-color: #00c7ed80; color: #46e3f9; }
    .footer-cta { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 11px 12px; background: linear-gradient(110deg, #122338, #151b33); border: 1px solid #273550; border-radius: 9px; color: #d4e5ff; font: 10px/1.5 ui-monospace, SFMono-Regular, Consolas, monospace; }
    .footer-cta > span { display: flex; align-items: center; gap: 8px; }
    .footer-cta:hover { border-color: #00c7ed; background: #152d41; }
    .footer-cta svg { width: 14px; height: 14px; color: #20cee9; }
    .status-dot { width: 6px; height: 6px; flex-shrink: 0; border-radius: 50%; background: #19cce4; box-shadow: 0 0 10px #19cce480; }
    .footer-bottom { border-top: 1px solid #ffffff0d; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 21px 0; font: 10px/1.8 ui-monospace, SFMono-Regular, Consolas, monospace; letter-spacing: .35px; }
    .footer-bottom p { margin: 0; }
    .footer-bottom p span { color: #b6c9e5; }
    .footer-legal { display: flex; align-items: center; gap: 24px; flex-shrink: 0; }
    .footer-legal a { position: relative; }
    .footer-legal a + a::before { content: ''; position: absolute; top: 50%; left: -12px; width: 3px; height: 3px; border-radius: 50%; background: #20cee9; transform: translateY(-50%); }
    @media (max-width: 1100px) {
        .footer-grid { grid-template-columns: 1.3fr 1fr; gap: 34px 48px; }
    }
    @media (max-width: 600px) {
        .footer-inner { padding: 34px 22px 0; }
        .footer-grid { grid-template-columns: 1fr 1fr; gap: 30px 20px; padding-bottom: 30px; }
        .footer-company, .footer-network { grid-column: 1 / -1; }
        .footer-column h2 { font-size: 14px; }
        .footer-column li { font-size: 11px; }
        .footer-bottom { align-items: flex-start; flex-direction: column; gap: 14px; }
        .footer-legal { flex-wrap: wrap; gap: 12px 24px; }
    }
    @media (max-width: 360px) { .footer-grid { grid-template-columns: 1fr; } }
    @media (prefers-reduced-motion: reduce) { a { transition: none; } }
`;
