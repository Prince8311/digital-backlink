import { styled } from "@mui/material";

export const AuthPageWrapper = styled('div')`
    position: relative;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 100vh;
    min-height: 100svh;
    display: grid;
    align-items: center;
    padding: 14px;
    background: radial-gradient(ellipse at 5% 10%, #dff8ff, transparent 45%), radial-gradient(ellipse at 95% 95%, #e4e9ff, transparent 45%), #f1f5fb;
    color: #172b49;
    *, *::before, *::after { box-sizing: border-box; }
    button, input { font: inherit; }
    button, a, input { -webkit-tap-highlight-color: transparent; }
    a { color: inherit; text-decoration: none; }
    svg { width: 21px; height: 21px; flex-shrink: 0; }
    button { cursor: pointer; }
    button:focus-visible, a:focus-visible { outline: 3px solid #3275d9; outline-offset: 4px; }
    .auth-shell { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr); min-width: 0; width: 100%; height: calc(100svh - 28px); min-height: 560px; max-height: 850px; max-width: 1440px; margin: auto; border: 1px solid #ffffff; border-radius: 26px; overflow: hidden; box-shadow: 0 22px 80px #25466f12, 0 2px 8px #25466f06; }
    .auth-story { display: grid; grid-template-rows: auto auto minmax(0, 1fr) auto; position: relative; min-width: 0; overflow: hidden; padding: 28px 7% 22px; background: radial-gradient(ellipse at 50% 65%, #d9f9ff, transparent 62%), linear-gradient(145deg, #f0fbff, #ecf2ff); border-right: 1px solid #e0eaf6; }
    .auth-brand { display: inline-flex; align-items: center; gap: 12px; align-self: flex-start; }
    .auth-brand-mark { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 14px; color: #fff; background: linear-gradient(135deg, #04b8cf, #3160df); box-shadow: 0 6px 18px #1d8bc42b; }
    .auth-brand-mark svg { width: 26px; height: 26px; }
    .auth-brand strong { display: block; font: 700 22px/1.1 'Space Grotesk', sans-serif; letter-spacing: 2px; }
    .auth-brand strong span { color: #00abc7; }
    .auth-brand small { display: block; margin-top: 3px; font-size: 12px; letter-spacing: 3px; color: #42638b; }
    .auth-story-heading { position: relative; z-index: 1; margin-top: clamp(24px, 4vh, 42px); }
    .auth-eyebrow { color: #0589a6; font-size: 11px; font-weight: 600; letter-spacing: 2px; }
    .auth-story h1 { font-size: clamp(29px, 2.8vw, 43px); letter-spacing: -1.6px; font-weight: 600; line-height: 1.16; margin: 12px 0; }
    .auth-story h1 em { font-style: normal; color: #2085bd; }
    .auth-story-heading p { max-width: 390px; color: #697e98; font-size: 13px; line-height: 1.7; margin: 0; }
    .auth-art { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; -webkit-mask-image: radial-gradient(ellipse at center, #000 42%, transparent 73%); mask-image: radial-gradient(ellipse at center, #000 42%, transparent 73%); }
    .auth-story-footer { display: flex; align-items: center; gap: 10px; color: #64819e; font-size: 11px; padding-top: 16px; }
    .auth-story-footer svg { color: #08a6bf; width: 18px; }
    .auth-footer-line { height: 1px; flex: 1; margin-left: 12px; background: #d3e4f2; }
    .auth-main { display: flex; flex-direction: column; min-width: 0; padding: 26px 10% 20px; background: linear-gradient(155deg, #fff 65%, #f7faff); }
    .auth-back-home { align-self: flex-end; font-size: 12px; color: #71819a; }
    .auth-back-home:hover { color: #2371cc; }
    .auth-form-wrap { position: relative; width: 100%; max-width: 380px; margin: auto; padding: 16px 0; }
    .auth-progress { display: flex; gap: 6px; margin-bottom: 9px; }
    .auth-progress span { width: 31px; height: 3px; border-radius: 4px; background: #e7edf5; }
    .auth-progress .is-active { background: #14aecb; }
    .auth-step { font-size: 10px; letter-spacing: 1.8px; font-weight: 500; color: #8391a6; }
    .auth-form-icon { position: absolute; top: 14px; right: 0; display: grid; place-items: center; height: 43px; width: 43px; border: 1px solid #d8edf6; border-radius: 13px; background: linear-gradient(145deg, #f1fcff, #f0f4ff); color: #079fbd; }
    .auth-form-icon svg { height: 26px; width: 26px; }
    h2 { margin: 22px 0 8px; font-size: clamp(27px, 2.4vw, 34px); line-height: 1.25; font-weight: 600; letter-spacing: -1.1px; }
    .auth-description { font-size: 13px; line-height: 1.75; color: #7a879d; margin: 0 0 22px; }
    .auth-description strong { display: block; color: #345375; font-weight: 500; overflow-wrap: anywhere; }
    form label { display: block; font-size: 13px; font-weight: 500; margin-bottom: 9px; color: #334a67; }
    .auth-input-wrap { display: flex; align-items: center; gap: 11px; min-height: 48px; padding: 0 13px; margin-bottom: 17px; background: #fbfcff; border: 1px solid #dce5f1; border-radius: 11px; color: #8fa0b6; transition: border-color .2s, box-shadow .2s; }
    .auth-input-wrap:focus-within { border-color: #27aacd; box-shadow: 0 0 0 3px #16aace13; }
    .auth-input-wrap input { width: 100%; min-width: 0; padding: 12px 0; border: 0; background: transparent; color: #243b5a; font-size: 14px; outline: none; }
    .auth-input-wrap input::placeholder { color: #9ca8ba; }
    .auth-password-toggle { display: grid; place-items: center; flex-shrink: 0; width: 36px; height: 40px; padding: 0; border: 0; background: transparent; color: #7e90a8; }
    .auth-primary { display: block; width: 100%; min-height: 48px; margin-top: 20px; padding: 12px; border: 0; border-radius: 11px; background: linear-gradient(105deg, #00acc9, #2861de); color: white; font-size: 14px; font-weight: 500; box-shadow: 0 7px 18px #2078ce1f; }
    .auth-primary:hover:not(:disabled) { filter: brightness(1.06); }
    .auth-primary:disabled { opacity: .45; cursor: not-allowed; box-shadow: none; }
    .auth-primary.loading:disabled { cursor: wait; }
    .auth-otp { display: flex; gap: 10px; justify-content: space-between; }
    .auth-otp input.auth-otp-digit { width: 100% !important; min-width: 0; height: 58px; flex: 1; border: 1px solid #dce5f1; border-radius: 11px; background: #f9fbff; color: #254c7a; font-size: 24px; font-weight: 500; text-align: center; }
    .auth-otp input:focus { outline: 2px solid #21aacd; outline-offset: 2px; background: #fff; }
    .auth-resend { margin: 18px 0 12px; color: #7a879d; font-size: 12px; text-align: center; line-height: 1.9; }
    .auth-resend button, .auth-back { padding: 3px; border: 0; background: transparent; color: #2273c4; font-size: 12px; }
    .auth-resend button { font-weight: 600; }
    .auth-back { display: block; margin: auto; }
    .auth-error { font-size: 12px; color: #b3374b; line-height: 1.7; }
    .auth-notice { font-size: 12px; color: #34617e; line-height: 1.8; }
    .auth-notice:empty { margin: 0; }
    .auth-demo { display: flex; align-items: flex-start; gap: 8px; margin: 20px 0 0; padding-top: 14px; border-top: 1px solid #edf1f6; color: #8895a8; font-size: 10px; line-height: 1.7; }
    .auth-demo svg { width: 16px; height: 19px; }
    .auth-main-footer { display: flex; justify-content: space-between; gap: 12px; color: #97a3b4; font-size: 10px; }
    .auth-main-footer span { font-size: 9px; letter-spacing: 1.1px; }
    .auth-art-stage { position: relative; min-height: 0; margin: 8px -8% 4px; isolation: isolate; }
    .auth-art-orbit { position: absolute; width: 68%; aspect-ratio: 1; max-height: 100%; top: 50%; left: 50%; transform: translate(-50%, -50%); border: 1px solid #8ddbe52b; border-radius: 50%; box-shadow: 0 0 0 28px #8ddbe50a, 0 0 0 56px #8ddbe506; z-index: -1; }
    .auth-art-caption { position: absolute; bottom: 6%; left: 15%; right: 15%; display: flex; align-items: center; gap: 10px; width: max-content; max-width: 80%; padding: 10px 15px; border: 1px solid #ffffffd9; border-radius: 14px; color: #36728d; background: #ffffffc7; backdrop-filter: blur(12px); box-shadow: 0 8px 30px #2152780c; font-size: 11px; }
    .auth-art-caption > svg { color: #00a7be; }
    .auth-art-caption small { display: block; margin-top: 2px; font-size: 9px; color: #8598ae; }
    .auth-art-chip { margin-left: 14px; padding: 5px 8px; background: #eaf9fc; border: 1px solid #d7f0f4; border-radius: 7px; color: #1f8ca4; font-size: 9px; letter-spacing: 1px; }
    @media (max-height: 740px) and (min-width: 761px) {
        .auth-story { padding-block: 20px 16px; }
        .auth-story-heading { margin-top: 22px; }
        .auth-story h1 { font-size: clamp(28px, 2.6vw, 36px); }
        .auth-story-heading p { font-size: 12px; }
        .auth-main { padding-block: 18px 16px; }
        .auth-form-wrap { padding-block: 12px; }
        .auth-description { margin-bottom: 18px; }
        .auth-demo { margin-top: 16px; padding-top: 12px; }
        .auth-art-caption { bottom: 0; }
    }
    @media (max-width: 1000px) { .auth-main { padding-inline: 7%; }.auth-story { padding-inline: 6%; }.auth-story h1 { font-size: 32px; }.auth-art-caption { left: 9%; } }
    @media (max-width: 760px) {
        padding: 10px;
        .auth-shell { grid-template-columns: 1fr; grid-template-rows: 115px 1fr; height: calc(100svh - 20px); min-height: 640px; max-height: none; border-radius: 20px; }
        .auth-story { display: block; padding: 18px 22px; border-right: 0; border-bottom: 1px solid #e0eaf6; }
        .auth-brand { position: relative; z-index: 2; }
        .auth-brand-mark { width: 35px; height: 35px; border-radius: 11px; }
        .auth-brand strong { font-size: 19px; }
        .auth-brand small { font-size: 9px; }
        .auth-story-heading { margin-top: 14px; }
        .auth-eyebrow { font-size: 9px; letter-spacing: 1.2px; }
        .auth-story h1, .auth-story-heading p, .auth-story-footer { display: none; }
        .auth-art-stage { position: absolute; width: 230px; height: 160px; right: -32px; top: -18px; margin: 0; }
        .auth-art-caption, .auth-art-orbit { display: none; }
        .auth-main { padding: 16px 26px; }
        .auth-form-wrap { padding: 14px 0; }
        .auth-back-home { font-size: 11px; }
        .auth-input-wrap input { font-size: 16px; }
    }
    @media (max-width: 380px) { .auth-story { padding-inline: 18px; }.auth-main { padding-inline: 18px; }.auth-otp { gap: 6px; }.auth-otp input.auth-otp-digit { height: 49px; font-size: 21px; }.auth-art-stage { right: -65px; } }
    @media (prefers-reduced-motion: reduce) { .auth-input-wrap { transition: none; } }
`;
