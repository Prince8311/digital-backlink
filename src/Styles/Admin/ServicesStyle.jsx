import { styled } from "@mui/material";

export const ServicePageWrapper = styled('div')`
    position: relative;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    overflow-y: auto;
    padding: clamp(18px, 2vw, 30px);
    color: #243b58;
    background: radial-gradient(ellipse at 100% 0, #e5f5ff 0, transparent 45%), #f6f8fc;
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    svg { width: 20px; height: 20px; flex-shrink: 0; }
    button:focus-visible { outline: 3px solid #078bb6; outline-offset: 4px; }
    .services-heading { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 24px; }
    .services-eyebrow { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; letter-spacing: 1.6px; color: #387c9b; }
    .services-eyebrow svg { width: 17px; height: 17px; }
    h1 { margin: 8px 0 6px; font-size: clamp(26px, 2.2vw, 32px); line-height: 1.2; letter-spacing: -.9px; font-weight: 600; color: #19314f; }
    h1 > span { color: #00aeca; }
    .services-heading p { margin: 0; max-width: 600px; color: #667b94; font-size: 13px; line-height: 1.6; }
    .services-add { display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; gap: 9px; min-height: 40px; padding: 9px 15px; border: 1px solid #168fbd; border-radius: 12px; background: linear-gradient(115deg, #009fbd, #2567ce); color: #fff; font-size: 14px; font-weight: 600; box-shadow: 0 7px 18px #187fc029, inset 0 1px 0 #ffffff30; }
    .services-add:hover { filter: brightness(1.08); }
    .services-section-heading { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid #e0e8f2; }
    .services-section-heading h2 { display: flex; align-items: center; gap: 10px; margin: 0; font-size: 16px; font-weight: 600; }
    .services-section-heading h2 span { display: grid; place-items: center; min-width: 27px; padding: 3px 8px; border: 1px solid #d6e7f3; border-radius: 8px; background: #eaf4fb; color: #39738f; font-size: 12px; }
    .services-section-heading p { margin: 0; color: #6d8098; font-size: 13px; }
    .services-list { display: flex; flex-wrap: wrap; gap: 16px; }
    .services-empty { width: 100%; display: flex; flex-direction: column; align-items: center; padding: 32px 20px 40px; border: 1px dashed #cddded; border-radius: 18px; background: #ffffffb3; text-align: center; }
    .services-empty-illustration { display: block; width: min(100%, 320px); height: auto; margin-bottom: 12px; }
    .services-empty h3 { margin: 0 0 9px; font-size: 20px; font-weight: 600; letter-spacing: -.4px; color: #243b58; }
    .services-empty p { max-width: 340px; margin: 0 0 22px; color: #667b94; font-size: 13px; line-height: 1.7; }
    .service-card { position: relative; flex: 0 0 auto; width: calc((100% - 48px) / 4); max-width: 300px; min-width: 0; display: flex; flex-direction: column; padding: 16px 16px 12px; border: 1px solid #dce5f1; border-left: 4px solid #00bce7; border-radius: 10px; background: linear-gradient(135deg, #f5fcff 0, #fff 35%); box-shadow: 0 3px 7px #233b6405, 0 8px 24px #233b6408; transition: transform .2s, box-shadow .2s, border-color .2s; }
    .service-card:hover { transform: translateY(-2px); border-color: #adddeb; border-left-color: #00bce7; box-shadow: 0 14px 30px #23618b14; }
    .service-card-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
    .service-icon { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 10px; color: #009cc6; background: #e9faff; border: 1px solid #d7f2fa; }
    .service-icon svg { width: 18px; height: 18px; }
    .service-tag { padding: 3px 8px; color: #56728c; background: #f2f6fa; border: 1px solid #e8eef5; border-radius: 20px; font-size: 12px; }
    .service-card h3 { margin: 0 0 8px; font-size: 15px; line-height: 1.4; font-weight: 600; letter-spacing: -.35px; overflow-wrap: anywhere; }
    .service-description { margin: 0 0 16px; color: #657a94; font-size: 12px; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }
    .service-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: auto; padding-top: 10px; border-top: 1px solid #e7edf5; }
    .service-actions button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 32px; border-radius: 8px; border: 1px solid transparent; font-size: 12px; }
    .service-actions svg { width: 16px; height: 16px; }
    .service-edit { padding: 6px 10px; background: #edf9ff; color: #087bb5; }
    .service-edit:hover { background: #dbf2ff; }
    .service-delete { width: 32px; padding: 6px; background: #fff0f2; color: #cb485c; }
    .service-delete:hover { background: #ffdde3; }
    .services-note { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; margin-top: 24px; color: #697f96; font-size: 12px; line-height: 1.7; overflow-wrap: anywhere; }
    .services-note [role="status"] { color: #167e72; }
    @media (max-width: 1100px) { .service-card { width: calc((100% - 16px) / 2); } }
    @media (max-width: 600px) { .service-card { width: 100%; } }
    @media (max-width: 760px) { .services-heading { align-items: flex-start; flex-direction: column; }.services-section-heading { align-items: flex-start; flex-direction: column; gap: 8px; } }
    @media (prefers-reduced-motion: reduce) { .service-card { transition: none; }.service-card:hover { transform: none; } }
`;
