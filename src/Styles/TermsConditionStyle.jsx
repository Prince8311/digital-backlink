import { styled } from "@mui/material";

export const TermsConditionsPageWrapper = styled('div')`
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    background: #f5f8fd; color: #62748e;
    &, * { box-sizing: border-box; }
    a { text-decoration: none; } a:focus-visible { outline: 2px solid #0aa8c2; outline-offset: 4px; }
    .legal-hero { background: radial-gradient(ellipse at 90% 0, #22647a80, transparent 65%), linear-gradient(120deg, #101d36, #1c355a); color: white; scroll-margin-top: 85px; }
    .legal-container { max-width: 1280px; padding: 28px 4.4% 45px; margin: auto; }
    .legal-home { display: block; width: fit-content; color: #b4c9e4; font-size: 11px; margin-bottom: 28px; }
    .legal-eyebrow { color: #78dce9; font-size: 9px; letter-spacing: 2px; font-weight: 600; }
    h1 { margin: 13px 0 19px; font-size: clamp(34px, 4.6vw, 58px); line-height: 1.15; letter-spacing: -2px; font-weight: 600; } h1 span { color: #8edeea; }
    .legal-hero p { max-width: 770px; font-size: 13px; line-height: 1.9; color: #b9c9de; margin: 0; }
    .legal-meta { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 25px; font-size: 9px; color: #bfd3e9; }.legal-meta > span { padding: 7px 11px; border: 1px solid #ffffff20; border-radius: 20px; background: #ffffff04; }
    .legal-layout { width: 100%; max-width: 1280px; margin: auto; padding: 38px 4.4% 64px; display: grid; grid-template-columns: 245px minmax(0, 1fr); gap: 28px; align-items: start; }
    aside { position: sticky; top: 90px; } nav { max-height: calc(100vh - 112px); overflow-y: auto; padding: 19px 15px; border: 1px solid #e1e8f3; border-radius: 14px; background: #fff; scrollbar-width: thin; }
    nav h2 { margin: 0 0 15px 7px; color: #223a5a; font-size: 13px; } nav ol { list-style: none; padding: 0; margin: 0; } nav li + li { margin-top: 3px; }
    nav li a { display: flex; align-items: baseline; gap: 9px; color: #62758f; font-size: 10px; line-height: 1.6; padding: 7px; border-radius: 7px; }nav li a span { color: #119bb5; font: 9px ui-monospace, monospace; }nav li a:hover { background: #eff7ff; color: #2856b2; }
    .legal-top { display: block; margin: 14px 7px 0; padding-top: 14px; border-top: 1px solid #edf1f7; color: #2885b0; font-size: 10px; }
    .legal-document { padding: 32px 36px; border: 1px solid #e1e8f3; border-radius: 18px; background: #fff; box-shadow: 0 10px 30px #203e7004; }
    .legal-welcome { padding: 21px; border: 1px solid #dceaf9; border-left: 3px solid #19b4cb; border-radius: 10px; background: #f4f9ff; }.legal-welcome > span { font-size: 8px; font-weight: 600; letter-spacing: 1.5px; color: #168aa3; }
    .legal-document p, .legal-document li { font-size: 12px; line-height: 1.95; }.legal-document p { margin: 13px 0 0; }
    .legal-document section { padding: 29px 0; border-bottom: 1px solid #edf1f7; scroll-margin-top: 90px; }.legal-document section:target h2 { color: #087fa5; }
    .legal-document h2 { display: flex; align-items: baseline; gap: 12px; margin: 0 0 15px; font-size: 17px; font-weight: 600; line-height: 1.5; letter-spacing: -.3px; color: #243d61; }.legal-document h2 > span { flex-shrink: 0; font: 11px/1.5 ui-monospace, monospace; color: #168aa3; padding: 5px 7px; background: #eef8fc; border-radius: 6px; }
    .legal-document ul { padding-left: 20px; margin: 0; }.legal-document li { padding-left: 3px; margin-top: 7px; }.legal-document li::marker { color: #39a9c0; }.legal-note { padding: 14px 17px; border-radius: 9px; background: #f4f7fc; color: #455e80; }
    dl { padding: 16px 20px; border-radius: 10px; background: #f6f9fd; margin: 18px 0 0; }dl > div { display: flex; gap: 15px; font-size: 11px; line-height: 1.8; padding: 5px 0; }dt { width: 65px; flex-shrink: 0; color: #2d4565; font-weight: 600; }dd { margin: 0; overflow-wrap: anywhere; }
    .legal-end { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 15px; padding-top: 23px; font-size: 9px; color: #788aa3; }.legal-end a { color: #198eaf; }
    @media (max-width: 900px) { .legal-layout { grid-template-columns: 1fr; gap: 20px; }aside { position: static; }nav { max-height: 240px; }nav ol { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 15px; } }
    @media (max-width: 540px) { .legal-container { padding: 25px 20px 35px; }h1 { letter-spacing: -1px; }.legal-layout { padding: 24px 16px 40px; }.legal-document { padding: 22px 18px; }.legal-welcome { padding: 16px; }.legal-document h2 { font-size: 16px; gap: 8px; }nav ol { grid-template-columns: 1fr; }dl { padding: 12px; } }
`;
