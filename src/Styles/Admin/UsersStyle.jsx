import { styled } from "@mui/material";

export const UsersPageWrapper = styled('div')`
    position: relative;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    overflow-y: auto;
    padding: clamp(24px, 3vw, 46px);
    color: #273c59;
    background: radial-gradient(ellipse at 90% 0, #edf4ff, transparent 40%), #f6f8fc;
    *, *::before, *::after { box-sizing: border-box; }
    button, input, select { font: inherit; }
    button { cursor: pointer; }
    svg { width: 20px; height: 20px; flex-shrink: 0; }
    button:focus-visible, input:focus-visible, select:focus-visible, .users-table-scroll:focus-visible { outline: 2px solid #218fc9; outline-offset: 3px; }
    .users-heading { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-bottom: 28px; }
    .users-eyebrow { display: flex; align-items: center; gap: 7px; color: #6490ae; font-size: 10px; letter-spacing: 1.7px; font-weight: 500; }
    .users-eyebrow svg { width: 15px; height: 15px; }
    h1 { margin: 10px 0 8px; font-size: clamp(27px, 2.7vw, 37px); line-height: 1.2; font-weight: 600; letter-spacing: -1.3px; color: #1a304f; }
    h1 > span { color: #00aeca; }
    .users-heading p { margin: 0; color: #8090a6; font-size: 13px; line-height: 1.8; }
    .users-add { display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; gap: 9px; border: 1px solid #2a77d619; border-radius: 11px; padding: 13px 19px; min-height: 47px; color: white; background: linear-gradient(115deg, #05a8c6, #2865db); box-shadow: 0 6px 18px #2677ce21; font-size: 12px; font-weight: 500; }
    .users-add:hover { filter: brightness(1.06); }
    .users-overview { display: flex; align-items: center; flex-wrap: wrap; gap: 26px; padding: 21px 25px; margin-bottom: 28px; border: 1px solid #e2eaf5; border-radius: 16px; background: #ffffffb5; }
    .users-overview-icon { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 13px; color: #5483ce; background: #edf4ff; border: 1px solid #e2ebfb; }
    .users-overview-icon svg { width: 22px; height: 22px; }
    .users-overview strong { display: block; font-size: 24px; font-weight: 600; color: #2d4260; line-height: 1.25; letter-spacing: -.6px; }
    .users-overview div > span { display: flex; align-items: center; gap: 6px; margin-top: 5px; color: #8897ac; font-size: 10px; }
    .users-overview > i { width: 1px; height: 34px; background: #e7edf6; }
    .summary-dot { height: 5px; width: 5px; border-radius: 50%; }
    .summary-dot.active { background: #22ad8a; }.summary-dot.inactive { background: #df9b4e; }
    .users-preview-label { margin-left: auto; color: #8b9ab0; font-size: 10px; border: 1px solid #e4eaf4; border-radius: 20px; padding: 6px 10px; }
    .users-table-card { width: 100%; min-width: 0; background: #fff; border: 1px solid #e2e9f3; border-radius: 17px; box-shadow: 0 8px 30px #233e6b05; overflow: hidden; }
    .users-toolbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 18px; padding: 23px 25px; }
    .users-directory-title { display: flex; align-items: center; gap: 10px; }
    h2 { margin: 0; font-size: 15px; font-weight: 600; letter-spacing: -.3px; }
    .users-directory-title > span { font-size: 10px; color: #6580a3; border-radius: 6px; background: #f0f5fc; padding: 4px 7px; }
    .users-tools { display: flex; flex-wrap: wrap; gap: 10px; }
    .users-search { display: flex; align-items: center; gap: 8px; padding: 9px 12px; background: #fafbfd; border: 1px solid #e4eaf3; border-radius: 9px; color: #8a9ab0; }
    .users-search svg { width: 17px; height: 17px; }
    .users-search input { width: 190px; min-width: 0; border: 0; outline: none; background: transparent; color: #405677; font-size: 11px; }
    .users-search:focus-within { outline: 2px solid #218fc9; outline-offset: 2px; }
    .users-search input::placeholder { color: #9aa7b9; }
    .users-tools select { max-width: 100%; border: 1px solid #e4eaf3; border-radius: 9px; padding: 9px 12px; color: #687d99; font-size: 11px; background: #fff; }
    .users-table-scroll { overflow-x: auto; }
    table { border-collapse: collapse; width: 100%; min-width: 780px; text-align: left; }
    th { padding: 14px 24px; border-block: 1px solid #edf1f7; background: #f8fafd; color: #8091a8; font-size: 10px; font-weight: 500; letter-spacing: .6px; white-space: nowrap; }
    td { padding: 19px 24px; border-bottom: 1px solid #eff3f8; font-size: 12px; color: #7a8aa1; }
    tbody tr:last-child td { border-bottom: 0; }
    tbody tr:hover { background: #fbfdff; }
    .users-name-cell { display: flex; align-items: center; gap: 12px; }
    .users-avatar { display: grid; place-items: center; flex-shrink: 0; width: 37px; height: 37px; border-radius: 11px; font-size: 11px; font-weight: 600; letter-spacing: .3px; }
    .tone-0 { color: #4a82ba; background: #ecf5ff; }.tone-1 { color: #7770c4; background: #f0edff; }.tone-2 { color: #3d9b8c; background: #eaf8f3; }.tone-3 { color: #bf8a54; background: #fff4e7; }
    .users-name { max-width: 170px; color: #354d6d; font-weight: 500; }
    .users-name, .users-email { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .users-email { max-width: 240px; }
    .users-contact { font-variant-numeric: tabular-nums; white-space: nowrap; font-size: 11px; }
    .users-status { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 78px; padding: 5px 10px; border: 1px solid; border-radius: 20px; font-size: 10px; font-weight: 500; }
    .users-status i { width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
    .users-status.active { color: #239779; background: #edf9f4; border-color: #d8f0e6; }
    .users-status.inactive { color: #b88438; background: #fff8ec; border-color: #f6e9cf; }
    .users-action-heading { text-align: right; }
    .users-actions { display: flex; justify-content: flex-end; gap: 7px; }
    .users-actions button { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 8px; border: 1px solid #e6edf7; background: #fff; color: #7992b1; }
    .users-actions svg { width: 15px; height: 15px; }
    .users-actions button:hover { color: #2572c6; border-color: #cfe1fb; background: #f1f7ff; }
    .users-actions .users-delete:hover { color: #d05a70; border-color: #f7dbe3; background: #fff4f6; }
    .users-table-footer { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding: 18px 25px; border-top: 1px solid #edf1f7; color: #94a1b3; font-size: 10px; }
    .users-table-footer strong { color: #627b9a; font-weight: 500; }
    .users-table-footer > span:last-child { display: flex; align-items: center; gap: 6px; }
    .users-table-footer svg { width: 14px; height: 14px; }
    .users-bottom-note { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding: 13px 2px; }
    .users-bottom-note p { font-size: 10px; line-height: 1.8; color: #92a0b5; margin: 0; }
    .users-bottom-note [role=status] { color: #258a76; }
    .users-empty { text-align: center; padding: 50px 20px; color: #7a8ea9; }
    .users-empty svg { width: 30px; height: 30px; color: #57a6ca; }
    .users-empty h3 { font-size: 16px; font-weight: 500; }.users-empty p { font-size: 12px; }
    @media (max-width: 1100px) { padding: 26px 22px; .users-overview { gap: 18px; }.users-preview-label { display: none; }.users-toolbar { padding: 20px; }.users-tools { width: 100%; }.users-search { flex: 1; }.users-search input { width: 100%; } }
    @media (max-width: 800px) { padding: 22px 16px; .users-heading { flex-wrap: wrap; gap: 18px; }.users-overview { padding: 18px; gap: 18px; }.users-overview-icon, .users-overview > i { display: none; }.users-overview strong { font-size: 21px; } }
`;
