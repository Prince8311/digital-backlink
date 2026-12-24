import { styled } from "@mui/material";

export const AccountPageWrapper = styled('div')`
    height: 100%; overflow: auto; container-type: inline-size;
    background: radial-gradient(ellipse at top right, #e5f3ff, transparent 52%), #f5f8fc;
    color: #193458; font-size: 13px;
    &, * { box-sizing: border-box; }
    .account-content { max-width: 1200px; margin: auto; padding: clamp(16px, 3.5cqw, 48px); }
    h1, h2, p, dl, dd { margin: 0; }
    h1, h2 { font-weight: 600; line-height: 1.3; letter-spacing: -.5px; }
    header span { text-transform: uppercase; color: #187c9c; letter-spacing: 1.9px; font-size: 10px; font-weight: 600; }
    h1 { font-size: clamp(26px, 3.4cqw, 36px); margin: 6px 0; letter-spacing: -1px; }
    em { color: #00aec4; font-style: normal; }
    h2 { font-size: 20px; }
    p, dt { color: #607490; line-height: 1.6; }
    .account-grid { display: grid; grid-template-columns: 2fr 3fr; gap: 22px; margin-top: 26px; }
    section, form.security { min-width: 0; background: white; border-radius: 22px; border: 1px solid #dfe8f4; overflow: hidden; box-shadow: 0 12px 34px #183c7409; }
    .cover { height: 124px; position: relative; background: linear-gradient(120deg, #172f91, #2467e6 54%, #0ac4ca); }
    .cover svg { position: absolute; inset: 0; width: 100%; height: 100%; stroke: #ffffff42; fill: none; }
    .cover span { position: absolute; top: 16px; right: 16px; background: #102b63ad; border: 1px solid #ffffff45; color: white; border-radius: 20px; font-size: 11px; padding: 5px 12px; }
    .cover span::before { content: ''; display: inline-block; width: 7px; height: 7px; margin-right: 7px; background: #d1d9e5; border-radius: 50%; }
    .cover .active::before { background: #5ff5c4; }
    .profile { text-align: center; overflow-wrap: anywhere; }
    .identity { position: relative; margin: -46px 18px 0; }
    .avatar { width: 92px; height: 92px; display: grid; place-items: center; margin: 0 auto 13px; background: linear-gradient(140deg, #effaff, #d4e6ff); color: #2154bd; font-weight: 600; font-size: 30px; border: 5px solid white; border-radius: 50%; box-shadow: 0 5px 16px #17498520; }
    .identity p { color: #2864bc; margin-top: 4px; font-weight: 500; }
    dl { text-align: left; margin: 22px clamp(16px, 2.6cqw, 32px) 12px; }
    dl div { position: relative; border-top: 1px solid #edf1f7; padding: 16px 0 16px 52px; }
    dt { font-size: 11px; }
    dd { font-weight: 500; margin-top: 3px; }
    dt svg, .security-title svg { padding: 10px; width: 38px; height: 38px; border-radius: 12px; background: #eff5ff; color: #3066cd; }
    dt svg { position: absolute; left: 0; top: 17px; }
    .security { padding: clamp(18px, 3cqw, 36px); display: flex; flex-direction: column; gap: 20px; }
    .security-title, .password-input, footer, button { display: flex; align-items: center; gap: 14px; }
    .security-title { padding-bottom: 21px; border-bottom: 1px solid #e8eef6; }
    .security-title svg { flex: none; width: 48px; height: 48px; padding: 11px; color: #008681; background: #def8f5; border-radius: 15px; }
    .security p { font-size: 12px; margin-top: 4px; }
    label { display: block; font-weight: 500; margin-bottom: 8px; }
    .password-input { gap: 0; background: #f8faff; border: 1px solid #dae4f2; border-radius: 12px; }
    .password-input:focus-within { background: white; border-color: #3978e6; box-shadow: 0 0 0 3px #3978e614; }
    input, button { background: transparent; font: inherit; color: inherit; border: 0; }
    input { flex: 1; min-width: 0; padding: 14px; outline: none; }
    input::placeholder { color: #70839e; }
    button { justify-content: center; }
    button svg { width: 18px; height: 18px; }
    .password-input button { color: #587192; cursor: pointer; width: 46px; height: 44px; border-radius: 10px; }
    .password-input button:hover { color: #245ed6; }
    small { display: block; color: #b43349; margin-top: 6px; }
    footer { margin-top: auto; flex-wrap: wrap; padding-top: 20px; border-top: 1px solid #e8eef6; }
    footer p { flex: 1 1 150px; }
    footer button { gap: 8px; background: #2467e6; color: white; border-radius: 12px; padding: 13px 19px; font-weight: 500; cursor: pointer; }
    footer button:disabled { background: #4467ac; opacity: .6; cursor: not-allowed; }
    @container (max-width: 740px) {
        .account-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .cover { height: 104px; }
    }
    @container (max-width: 440px) {
        footer button { width: 100%; }
        h2 { font-size: 18px; }
        input { font-size: 16px; }
        input::placeholder { font-size: 12px; }
    }
`;
