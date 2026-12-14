import { styled } from "@mui/material";

export const HomePageWrapper = styled('div')`
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    .banner_sec { position: relative; overflow: hidden; background: radial-gradient(ellipse at 85% 25%, #e9ecff 0, transparent 47%), radial-gradient(ellipse at 5% 0, #eafaff, transparent 50%), #fbfdff; }
    .banner_sec *, .banner_sec { box-sizing: border-box; }
    .hero-inner { position: relative; max-width: 1440px; margin: auto; padding: 52px 4.4% 58px; display: grid; grid-template-columns: 1.2fr 1fr; gap: 48px; align-items: stretch; }
    .hero-copy { display: flex; flex-direction: column; justify-content: center; min-width: 0; }
    .hero-copy .hero-eyebrow { align-self: flex-start; }
    .hero-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 7px 12px; border: 1px solid #cce4ff; border-radius: 30px; color: #2460bd; background: #f2f9ff; font-size: 9px; font-weight: 600; letter-spacing: 1.3px; }
    .hero-eyebrow > span { width: 6px; height: 6px; border-radius: 50%; background: #00b9d6; box-shadow: 0 0 9px #00b9d660; }
    h1 { margin: 22px 0; font-size: clamp(36px, 4.1vw, 60px); line-height: 1.13; letter-spacing: -2.5px; color: #101a30; font-weight: 700; }
    h1 em { font-style: normal; background: linear-gradient(110deg, #009dc4, #2654ef 75%, #7351dc); background-clip: text; -webkit-background-clip: text; color: transparent; }
    .hero-period { color: #3263ed; }
    .hero-description { max-width: 590px; font-size: 15px; line-height: 1.85; color: #526580; margin: 0 0 27px; }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .hero-actions a { display: inline-flex; justify-content: center; align-items: center; gap: 14px; min-height: 49px; padding: 12px 22px; border-radius: 30px; text-decoration: none; font-size: 12px; font-weight: 600; transition: transform .2s, box-shadow .2s; }
    .hero-actions a:hover { transform: translateY(-3px); box-shadow: 0 9px 22px #3155e725; }
    .hero-actions a:focus-visible { outline: 3px solid #775bdf; outline-offset: 4px; }
    .hero-actions a span { font-size: 19px; line-height: 1; }
    .hero-primary { color: white; background: linear-gradient(110deg, #00adc9, #2451e6); box-shadow: 0 5px 17px #2a61da25; }
    .hero-secondary { color: #263754; background: #ffffffa6; border: 1px solid #dfe7f3; }
    .hero-secondary span { color: #315de9; }
    .hero-trust { display: flex; align-items: flex-start; gap: 9px; max-width: 490px; margin: 25px 0 0; font-size: 11px; line-height: 1.8; color: #7a889f; }
    .hero-trust > span { color: #00a4bd; font-size: 20px; line-height: 1; }
    .hero-visual { position: relative; min-width: 0; display: flex; flex-direction: column; padding: 0; }
    .hero-orbit { position: absolute; width: 115%; aspect-ratio: 1; top: 50%; left: 50%; transform: translate(-50%, -50%); border: 1px solid #cbd8fa60; border-radius: 50%; }
    .hero-orbit::after { content: ''; position: absolute; inset: 28px; border: 1px dashed #cbd8fa80; border-radius: inherit; }
    .growth-dashboard { position: relative; flex: 1; display: flex; flex-direction: column; padding: 23px; background: linear-gradient(155deg, #ffffff, #ffffffed); border: 1px solid #dce5f7; border-radius: 22px; box-shadow: 0 25px 60px #273e7714, 0 4px 12px #273e7705; }
    .growth-dashboard::before { content: ''; position: absolute; top: -1px; left: 24px; right: 24px; height: 2px; background: linear-gradient(90deg, transparent, #37c8e5, #8071f0, transparent); }
    .dashboard-top { display: flex; align-items: center; gap: 9px; padding-bottom: 16px; border-bottom: 1px solid #eff3f9; font: 9px/1.5 ui-monospace, monospace; color: #7c8aa0; flex-wrap: wrap; }
    .window-dots { display: flex; gap: 4px; }.window-dots i { width: 7px; height: 7px; border-radius: 50%; background: #ff7b82; }.window-dots i:nth-child(2) { background: #ffd06a; }.window-dots i:nth-child(3) { background: #46cfa9; }
    .preview-label { margin-left: auto; color: #26869e; background: #effaff; border: 1px solid #d5eff5; padding: 3px 5px; border-radius: 5px; font-size: 7px; }
    .dashboard-heading { display: flex; align-items: center; justify-content: space-between; margin: 22px 0 18px; }
    .dashboard-kicker { font-size: 8px; letter-spacing: 1.5px; color: #8291a8; font-weight: 600; }
    .dashboard-heading h2 { font-size: 18px; letter-spacing: -.6px; color: #172541; margin: 5px 0 0; }
    .dashboard-spark { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: #eef2ff; color: #5460e9; font-size: 24px; }
    .growth-metrics { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .growth-metrics > div { border: 1px solid #e8edf6; border-radius: 10px; background: #f8faff; padding: 12px; }
    .growth-metrics span { display: block; font-size: 8px; letter-spacing: .8px; color: #7c8ca6; }
    .growth-metrics strong { display: block; margin-top: 5px; color: #253654; font-size: 15px; font-weight: 600; }.growth-metrics small { color: #05a9c9; }
    .growth-chart { flex: 1; display: flex; flex-direction: column; justify-content: space-between; margin: 14px 0; padding: 14px 10px 10px; border: 1px solid #e8eff9; border-radius: 12px; background: linear-gradient(#f1f8ff, #fff); }
    .chart-caption { display: flex; justify-content: space-between; gap: 8px; font-size: 8px; color: #7285a3; }.chart-legend { color: #455ee0; }
    .growth-chart svg { display: block; width: 100%; height: auto; margin-top: 14px; overflow: visible; }
    .chart-axis { display: flex; justify-content: space-between; margin-top: 5px; color: #92a0b5; font: 7px/1.5 ui-monospace, monospace; }
    .dashboard-channels { display: flex; align-items: center; justify-content: space-between; gap: 5px; margin-top: 18px; padding-top: 14px; border-top: 1px solid #edf1f8; color: #607393; font-size: 8px; font-weight: 500; }
    .dashboard-channels i { flex: 1; max-width: 18px; height: 1px; background: linear-gradient(90deg, #79d2e3, #b6b9f5); }
    .strategy-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-top: 10px; font-size: 9px; color: #7b8ba2; }.strategy-row > span { display: flex; align-items: center; gap: 6px; }.strategy-row i { width: 5px; height: 5px; border-radius: 50%; background: #0bbca1; }.strategy-row strong { font-weight: 500; color: #3e7b90; background: #eefaf7; padding: 3px 6px; border-radius: 4px; }
    .hero-floating-note { position: relative; display: flex; align-items: center; gap: 12px; width: fit-content; max-width: 100%; margin: -1px auto -24px; padding: 14px 20px; border: 1px solid #e5eafa; border-radius: 0 0 14px 14px; background: #fff; box-shadow: 0 10px 25px #273e7708; }.hero-floating-note > span { color: #6758e5; font-size: 25px; }.hero-floating-note strong { display: block; font-size: 10px; color: #334764; }.hero-floating-note small { display: block; margin-top: 3px; font-size: 9px; color: #8a99ae; }
    .hero-visual .hero-floating-note { width: calc(100% - 28px); margin: 0 auto; padding: 12px 16px; justify-content: center; background: #ffffffc9; }
    .hero-inner { align-items: center; }
    .hero-visual { width: 100%; max-width: 470px; justify-self: center; }
    .growth-dashboard { flex: none; padding: 18px; border-radius: 18px; }
    .dashboard-top { padding-bottom: 11px; }
    .dashboard-heading { margin: 15px 0 12px; }
    .growth-metrics > div { padding: 10px; }
    .growth-chart { flex: none; margin: 11px 0; padding: 10px; }
    .growth-chart svg { flex: none; height: 150px; min-height: 0; max-height: 150px; margin-top: 8px; }
    .dashboard-channels { margin-top: 12px; padding-top: 10px; }
    .hero-visual .hero-floating-note {
        position: absolute;
        z-index: 2;
        right: -12px;
        bottom: -26px;
        width: max-content;
        max-width: calc(100% - 24px);
        margin: 0;
        padding: 13px 18px;
        gap: 11px;
        border: 1px solid #e0e7fa;
        border-radius: 16px;
        background: rgba(255, 255, 255, .96);
        backdrop-filter: blur(12px);
        box-shadow: 0 12px 30px #344d7d1a, 0 3px 8px #344d7d08;
    }
    .hero-visual .hero-floating-note > span { display: grid; place-items: center; flex-shrink: 0; width: 33px; height: 33px; border-radius: 10px; background: #f0edff; font-size: 23px; }
    @media (max-width: 800px) { .hero-visual .hero-floating-note { right: 8px; bottom: -26px; } }
    @media (max-width: 440px) { .hero-visual .hero-floating-note { padding: 11px 12px; gap: 8px; }.hero-floating-note strong { font-size: 9px; }.hero-floating-note small { font-size: 8px; } }
    @media (max-width: 1050px) { .hero-inner { gap: 30px; } h1 { letter-spacing: -1.7px; }.hero-actions a { padding-inline: 16px; }.dashboard-top { font-size: 8px; }.preview-label { display: none; } }
    @media (max-width: 800px) { .hero-inner { grid-template-columns: 1fr; padding: 42px 24px 50px; gap: 38px; } h1 { max-width: 650px; font-size: clamp(36px, 6.5vw, 52px); }.hero-visual { width: 100%; max-width: 520px; margin: auto; } }
    @media (max-width: 440px) { .hero-inner { padding-inline: 18px; }.hero-eyebrow { font-size: 7px; letter-spacing: .7px; } h1 { font-size: 36px; }.hero-description { font-size: 13px; }.hero-actions { flex-direction: column; }.growth-dashboard { padding: 15px; }.dashboard-heading h2 { font-size: 16px; }.growth-metrics strong { font-size: 13px; }.strategy-row { font-size: 8px; } }
    .services-section { position: relative; background: radial-gradient(ellipse at 90% 0%, #32306530, transparent 50%), #0c1428; color: #fff; scroll-margin-top: 80px; }
    .services-section, .services-section * { box-sizing: border-box; }
    .services-art {
        position: absolute; top: 0; left: -7%; width: min(58%, 800px); height: auto;
        pointer-events: none; user-select: none; opacity: .2; mix-blend-mode: screen;
        mask-image: radial-gradient(ellipse at 36% 10%, #000 10%, transparent 82%);
    }
    .services-inner { position: relative; max-width: 1440px; margin: auto; padding: 72px 4.4% 32px; }
    .services-heading { display: grid; grid-template-columns: 1.2fr 1fr; align-items: end; gap: 64px; margin-bottom: 36px; }
    .services-eyebrow { display: flex; align-items: center; gap: 9px; color: #67d4ee; font-size: 10px; font-weight: 600; letter-spacing: 2px; }
    .services-eyebrow i { width: 18px; height: 2px; background: #67d4ee; }
    .services-heading h2 { margin: 14px 0 0; font-size: clamp(28px, 3.1vw, 43px); line-height: 1.2; letter-spacing: -1.4px; font-weight: 600; }
    .services-heading h2 > span { color: #79d7f0; }
    .services-heading > p { margin: 0 0 3px; color: #9daec9; font-size: 13px; line-height: 1.9; max-width: 440px; }
    .services-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
    .service-card { position: relative; display: flex; flex-direction: column; padding: 25px 21px 20px; border: 1px solid #ffffff12; border-radius: 18px; background: linear-gradient(145deg, #1a263d, #111b30); overflow: hidden; transition: transform .25s, border-color .25s, box-shadow .25s; }
    .service-card::before { content: ''; position: absolute; top: 0; left: 22px; right: 22px; height: 2px; background: var(--service-accent); opacity: .7; }
    .service-card:hover, .service-card:focus-within { transform: translateY(-6px); border-color: var(--service-accent); box-shadow: 0 18px 35px #00000025; }
    .service-card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 27px; }
    .service-icon { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 13px; border: 1px solid #ffffff12; background: #ffffff05; color: var(--service-accent); }
    .service-icon svg { width: 25px; height: 25px; }
    .service-number { font: 12px/1 ui-monospace, monospace; color: #75849f; letter-spacing: 2px; }
    .service-label { color: var(--service-accent); font-size: 8px; font-weight: 600; letter-spacing: 1.3px; }
    .service-card h3 { margin: 9px 0 12px; color: #f5f8ff; font-size: 19px; font-weight: 600; letter-spacing: -.6px; }
    .service-card > p { color: #9eafc9; font-size: 12px; line-height: 1.85; margin: 0 0 22px; min-height: 67px; }
    .service-card ul { display: grid; gap: 12px; padding: 20px 0 25px; margin: 0; list-style: none; border-top: 1px solid #ffffff0d; }
    .service-card li { display: flex; align-items: baseline; gap: 8px; color: #bdcbe0; font-size: 11px; line-height: 1.7; }
    .service-card li > span { color: var(--service-accent); font-size: 10px; }
    .service-link { display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 16px; border-top: 1px solid #ffffff0d; color: var(--service-accent); font-size: 11px; text-decoration: none; font-weight: 600; }
    .service-link > span:last-child { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #ffffff08; font-size: 18px; }
    .service-link-context { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    .services-section a:focus-visible { outline: 2px solid #75dbef; outline-offset: 5px; border-radius: 4px; }
    .services-bottom { display: flex; align-items: center; gap: 12px; padding-top: 28px; }
    .services-bottom-mark { color: #75dbef; font-size: 23px; }
    .services-bottom p { color: #8395b3; font-size: 11px; line-height: 1.8; margin: 0; }.services-bottom strong { color: #bdcbe0; font-weight: 400; }
    .services-bottom a { margin-left: auto; color: #b8cbe9; font-size: 11px; text-decoration: none; }.services-bottom a:hover { color: #75dbef; }.services-bottom a span { margin-left: 8px; }
    @media (max-width: 1100px) { .services-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }.service-card > p { min-height: 0; }.services-heading { gap: 30px; } }
    @media (max-width: 600px) { .services-inner { padding: 46px 18px 26px; }.services-heading { grid-template-columns: 1fr; gap: 18px; margin-bottom: 26px; }.services-grid { grid-template-columns: 1fr; }.service-card { padding: 24px; }.service-card-top { margin-bottom: 20px; }.services-bottom { flex-wrap: wrap; gap: 10px; }.services-bottom a { width: 100%; margin-left: 0; }.services-bottom p { flex: 1; } }
    .about-section { position: relative; overflow: hidden; scroll-margin-top: 80px; background: radial-gradient(ellipse at 95% 55%, #e9edff, transparent 48%), #f7faff; }
    .about-section, .about-section * { box-sizing: border-box; }
    /* Decorative artwork sits behind the content, fading before the copy. */
    .about-section, .approach-section, .process-section, .contact-section { position: relative; isolation: isolate; overflow: hidden; }
    .about-inner, .approach-inner, .process-inner, .contact-inner { position: relative; z-index: 1; }
    .process-background-art, .contact-background-art {
        width: min(54%, 720px); top: 0; opacity: .2;
        mask-image: linear-gradient(to bottom, #000 40%, transparent 95%);
    }
    .process-background-art { right: 0; }
    .contact-background-art { left: -4%; top: 0; width: min(46%, 615px); transform: translateY(-16%); }
    @media (max-width: 900px) {
        .process-background-art, .contact-background-art { top: 0; width: 76%; opacity: .1; }
        .contact-background-art { transform: translateY(-13%); }
    }
    .section-art { position: absolute; z-index: 0; pointer-events: none; user-select: none; mix-blend-mode: multiply; }
    .section-art img { display: block; width: 100%; height: auto; }
    .about-background-art {
        width: min(78%, 1100px); right: -7%; top: 50%; transform: translateY(-50%); opacity: .3;
        -webkit-mask-image: linear-gradient(90deg, transparent, #000 38%), radial-gradient(ellipse at center, #000 35%, transparent 72%);
        mask-image: linear-gradient(90deg, transparent, #000 38%), radial-gradient(ellipse at center, #000 35%, transparent 72%);
        -webkit-mask-composite: source-in; mask-composite: intersect;
    }
    .approach-background-art {
        width: min(62%, 840px); right: -8%; top: -65px; opacity: .22;
        -webkit-mask-image: radial-gradient(ellipse at 65% 40%, #000 15%, transparent 70%);
        mask-image: radial-gradient(ellipse at 65% 40%, #000 15%, transparent 70%);
    }
    @media (max-width: 850px) {
        .about-background-art { width: 110%; right: -32%; top: auto; bottom: 0; transform: none; opacity: .18; }
        .approach-background-art { width: 100%; right: -35%; top: 0; opacity: .12; }
    }

    .about-inner { max-width: 1440px; margin: auto; padding: 80px 4.4%; display: grid; grid-template-columns: 1.1fr 1fr; align-items: center; gap: 68px; }
    .about-eyebrow { display: flex; align-items: center; gap: 9px; color: #008fb8; font-size: 10px; font-weight: 600; letter-spacing: 1.8px; }
    .about-eyebrow i { width: 7px; height: 7px; border-radius: 50%; background: #00b8d6; box-shadow: 0 0 0 4px #00b8d610; }
    .about-copy h2 { color: #152440; font-size: clamp(28px, 3vw, 42px); font-weight: 600; line-height: 1.22; letter-spacing: -1.5px; margin: 18px 0 24px; }
    .about-copy h2 > span { color: #2864d8; }
    .about-copy > p { color: #637691; font-size: 13px; line-height: 1.95; margin: 0 0 16px; }
    .about-values { display: flex; flex-wrap: wrap; gap: 9px; list-style: none; margin: 26px 0 0; padding: 20px 0 0; border-top: 1px solid #dde6f3; }
    .about-values li { display: flex; align-items: center; gap: 6px; padding: 6px 10px; border: 1px solid #e1eaf4; background: #ffffffb0; border-radius: 20px; font-size: 9px; color: #536985; }
    .about-values li > span { color: #00a7af; }
    .about-purpose { display: grid; grid-template-columns: 1fr 1fr; align-items: start; gap: 17px; }
    .purpose-intro { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; margin-bottom: 5px; color: #8997af; font: 8px/1.5 ui-monospace, monospace; letter-spacing: 1.5px; }
    .purpose-line { height: 1px; width: 30px; background: #a7b8d5; }
    .purpose-card { position: relative; padding: 25px 22px 18px; border-radius: 20px; border: 1px solid #dfe7f6; background: #fff; box-shadow: 0 16px 35px #263e7508; }
    .mission-card { background: linear-gradient(145deg, #17304f, #10213e); color: #fff; border-color: #1b3656; }
    .vision-card { margin-top: 40px; }
    .purpose-card-heading { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-bottom: 24px; }
    .purpose-icon { width: 42px; height: 42px; display: grid; place-items: center; color: #665de7; background: #f0efff; border-radius: 12px; }
    .purpose-icon svg { width: 24px; height: 24px; }
    .mission-card .purpose-icon { color: #6ee0ec; background: #ffffff0a; border: 1px solid #ffffff14; }
    .purpose-index { color: #909bb2; font: 8px/1.5 ui-monospace, monospace; letter-spacing: .6px; }
    .mission-card .purpose-index { color: #91b6d1; }
    .purpose-card h3 { margin: 0 0 13px; font-size: 20px; font-weight: 600; letter-spacing: -.6px; color: #1b2d4c; }
    .mission-card h3 { color: #fff; }
    .purpose-card p { color: #6b7b94; font-size: 12px; line-height: 1.95; margin: 0 0 24px; }
    .mission-card p { color: #b0c5dc; }
    .purpose-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; border-top: 1px solid #e9edf6; padding-top: 14px; font-size: 8px; color: #7b88a4; }
    .purpose-card-foot > span:last-child { font-size: 20px; color: #7465df; }
    .mission-card .purpose-card-foot { border-color: #ffffff12; color: #a5c2da; }
    .mission-card .purpose-card-foot > span:last-child { color: #6ee0ec; }
    @media (max-width: 1050px) { .about-inner { gap: 32px; }.purpose-card { padding: 22px 17px 17px; } }
    @media (max-width: 850px) { .about-inner { grid-template-columns: 1fr; padding: 52px 24px; gap: 35px; }.about-purpose { max-width: 620px; width: 100%; }.purpose-card { padding: 26px; } }
    @media (max-width: 480px) { .about-inner { padding: 44px 18px; }.about-purpose { grid-template-columns: 1fr; }.vision-card { margin-top: 0; }.about-copy h2 { letter-spacing: -1px; }.purpose-card-heading { margin-bottom: 18px; } }
    .difference-section { position: relative; isolation: isolate; overflow: clip visible; background: radial-gradient(ellipse at 50% 0, #f0f8ff, transparent 55%), #fff; }
    .difference-section .difference-art {
        left: 1%; top: 0; width: min(32%, 460px); transform: translateY(-12%);
        opacity: .24; mask-image: linear-gradient(transparent, #000 8%, #000 56%, transparent 100%);
    }
    .difference-inner { position: relative; z-index: 1; }
    @media (max-width: 1050px) { .difference-section .difference-art { width: 30%; opacity: .14; } }
    @media (max-width: 600px) { .difference-section .difference-art { width: 42%; left: -4%; opacity: .22; } }
    .difference-section, .difference-section * { box-sizing: border-box; }
    .difference-inner { max-width: 1440px; margin: auto; padding: 72px 4.4% 80px; }
    .difference-heading { max-width: 720px; margin: 0 auto 38px; text-align: center; }
    .difference-eyebrow { display: inline-block; color: #098fb4; background: #edf9ff; border: 1px solid #dceff9; padding: 7px 13px; border-radius: 20px; font-size: 9px; font-weight: 600; letter-spacing: 1.6px; }
    .difference-heading h2 { color: #152440; font-size: clamp(32px, 3.4vw, 46px); font-weight: 600; letter-spacing: -1.5px; line-height: 1.2; margin: 17px 0; }
    .difference-heading h2 span { color: #3860de; }
    .difference-heading p { font-size: 13px; line-height: 1.9; color: #6b7d96; margin: 0; }
    .difference-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
    .difference-card { --difference-accent: #029fbd; position: relative; overflow: hidden; padding: 26px 28px 30px; border: 1px solid #e4ebf5; border-radius: 18px; background: linear-gradient(135deg, #fff, #f9fbff); box-shadow: 0 6px 24px #263e7504; transition: transform .2s, box-shadow .2s, border-color .2s; }
    .difference-card:nth-child(3n + 2) { --difference-accent: #7560d7; }.difference-card:nth-child(3n) { --difference-accent: #208c83; }
    .difference-card:hover { transform: translateY(-4px); border-color: #bfd1ed; box-shadow: 0 15px 30px #263e750c; }
    .difference-card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
    .difference-icon { display: grid; place-items: center; width: 43px; height: 43px; border: 1px solid #e0eaf6; background: #f2f7fe; border-radius: 12px; color: var(--difference-accent); }
    .difference-icon svg { width: 23px; height: 23px; }
    .difference-number { color: #a8b6cc; font: 11px/1 ui-monospace, monospace; letter-spacing: 2px; }
    .difference-card h3 { margin: 0 0 10px; color: #243756; font-size: 16px; font-weight: 600; letter-spacing: -.4px; }
    .difference-card p { margin: 0; color: #71819a; font-size: 12px; line-height: 1.9; }
    .difference-card-line { position: absolute; bottom: 0; left: 28px; width: 35px; height: 2px; background: var(--difference-accent); transition: width .25s; }
    .difference-card:hover .difference-card-line { width: calc(100% - 56px); }
    @media (max-width: 950px) { .difference-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 600px) { .difference-inner { padding: 46px 18px; }.difference-grid { grid-template-columns: 1fr; gap: 14px; }.difference-heading { margin-bottom: 28px; }.difference-eyebrow { font-size: 8px; letter-spacing: 1px; }.difference-card { padding: 23px; } }
    .approach-section { background: radial-gradient(ellipse at 50% 0, #e9f2ff, transparent 65%), #f5f8fd; border-top: 1px solid #edf2fa; }
    .approach-section, .approach-section * { box-sizing: border-box; }
    .approach-inner { max-width: 1440px; margin: auto; padding: 70px 4.4% 48px; }
    .approach-heading { max-width: 700px; margin: 0 auto 42px; text-align: center; }
    .approach-eyebrow { color: #008fac; font-size: 10px; font-weight: 600; letter-spacing: 2px; }
    .approach-heading h2 { margin: 13px 0 18px; color: #162640; font-size: clamp(32px, 3.4vw, 46px); line-height: 1.2; font-weight: 600; letter-spacing: -1.5px; }
    .approach-heading h2 span { color: #3763dc; }
    .approach-heading p { margin: 0; color: #6e809b; font-size: 13px; line-height: 1.9; }
    .approach-timeline { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px; list-style: none; margin: 0; padding: 0; }
    .approach-step { --step-color: #009ebc; position: relative; display: flex; flex-direction: column; min-width: 0; }
    .approach-step:nth-child(2) { --step-color: #228dd0; }.approach-step:nth-child(3) { --step-color: #4269df; }.approach-step:nth-child(4) { --step-color: #6a5ad7; }.approach-step:nth-child(5) { --step-color: #8b53c5; }
    .approach-step:not(:last-child)::before { content: ''; position: absolute; height: 1px; left: 50%; width: calc(100% + 16px); top: 25px; background: linear-gradient(90deg, var(--step-color), #ccd8ee); opacity: .4; }
    .approach-marker { position: relative; display: grid; place-items: center; width: 50px; height: 50px; margin: 0 auto 23px; border: 1px solid #dce6f5; border-radius: 16px; background: #fff; box-shadow: 0 5px 12px #253e7006; }
    .approach-marker span { color: var(--step-color); font: 600 14px/1 ui-monospace, monospace; }
    .approach-card { position: relative; flex: 1; display: flex; flex-direction: column; padding: 25px 20px 18px; background: #fff; border: 1px solid #e3eaf5; border-radius: 16px; box-shadow: 0 8px 24px #253e7004; transition: transform .2s, box-shadow .2s; }
    .approach-card::before { content: ''; position: absolute; top: -1px; left: 20px; width: 25px; height: 2px; background: var(--step-color); }
    .approach-card:hover { transform: translateY(-4px); box-shadow: 0 14px 28px #253e7010; }
    .approach-phase { font-size: 9px; letter-spacing: 1.5px; text-transform: uppercase; font-weight: 600; color: var(--step-color); }
    .approach-card h3 { margin: 12px 0; min-height: 45px; font-size: 15px; line-height: 1.5; font-weight: 600; letter-spacing: -.3px; color: #223754; }
    .approach-card p { margin: 0 0 22px; font-size: 11px; line-height: 1.9; color: #72839c; }
    .approach-direction { display: grid; place-items: center; align-self: flex-start; margin-top: auto; height: 27px; width: 27px; border: 1px solid #edf1f8; border-radius: 50%; color: var(--step-color); font-size: 17px; }
    .approach-note { display: flex; justify-content: center; align-items: center; gap: 9px; margin-top: 28px; color: #7f8faa; }.approach-note > span { font-size: 22px; color: #627cbb; }.approach-note p { font-size: 10px; line-height: 1.7; margin: 0; }
    @media (max-width: 1050px) { .approach-timeline { grid-template-columns: 1fr; gap: 18px; }.approach-step { display: grid; grid-template-columns: 50px 1fr; gap: 22px; }.approach-marker { margin: 0; }.approach-step:not(:last-child)::before { top: 25px; left: 25px; width: 1px; height: calc(100% + 18px); background: #cbd8ee; }.approach-card { padding: 22px; }.approach-card h3 { min-height: 0; margin-block: 8px; }.approach-card p { margin-bottom: 12px; }.approach-direction { position: absolute; top: 17px; right: 17px; }.approach-phase { padding-right: 32px; } }
    @media (max-width: 600px) { .approach-inner { padding: 46px 18px 32px; }.approach-heading { margin-bottom: 30px; }.approach-step { grid-template-columns: 40px 1fr; gap: 13px; }.approach-marker { width: 40px; height: 40px; border-radius: 12px; }.approach-step:not(:last-child)::before { left: 20px; top: 20px; }.approach-card { padding: 20px 17px; } }
    .team-section { background: #fff; scroll-margin-top: 80px; }
    .team-section, .team-section * { box-sizing: border-box; }
    .team-inner { max-width: 1440px; margin: auto; padding: 72px 4.4% 80px; }
    .team-heading { max-width: 720px; margin: 0 auto 38px; text-align: center; }
    .team-eyebrow { color: #0096b7; font-size: 10px; font-weight: 600; letter-spacing: 1.8px; }
    .team-heading h2 { margin: 14px 0 18px; font-size: clamp(32px, 3.4vw, 46px); line-height: 1.2; letter-spacing: -1.5px; font-weight: 600; color: #172742; }
    .team-heading h2 span { color: #3d62d8; }
    .team-heading > p { margin: 0; font-size: 13px; line-height: 1.9; color: #70819a; }
    .team-empty {
        display: grid; justify-items: center; gap: 12px; padding: 28px 12px 34px;
        color: #435d85; font-size: 15px; font-weight: 500;
    }
    .team-empty svg { width: min(240px, 100%); height: auto; }
    @keyframes profileLift { 50% { transform: translateY(-7px); } }
    @media (prefers-reduced-motion: no-preference) {
        .empty-profile { animation: profileLift 2.8s ease-in-out infinite; filter: drop-shadow(0 4px 3px #325da421); }
        .team-empty svg > g:nth-of-type(2) .empty-profile { animation-delay: -.5s; }
        .team-empty svg > g:nth-of-type(3) .empty-profile { animation-delay: -1s; }
    }
    .team-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
    .team-card { --team-accent: hsl(var(--team-hue) 64% 34%); overflow-wrap: anywhere; overflow: hidden; border: 1px solid #e3eaf5; border-radius: 19px; background: #fff; box-shadow: 0 9px 28px #243d7006; transition: transform .25s, box-shadow .25s; }
    .team-card:hover { transform: translateY(-5px); box-shadow: 0 17px 35px #243d7012; }
    .team-cover { height: 130px; overflow: hidden; background: radial-gradient(ellipse at 15% 10%, #ffffffb0, transparent 60%), linear-gradient(130deg, hsl(var(--team-hue) 78% 79%), hsl(calc(var(--team-hue) + 32) 85% 91%)); border-bottom: 1px solid #e6edf6; }
    .team-cover > img { display: block; width: 100%; height: 100%; object-fit: cover; }
    .team-avatar-wrap { position: relative; width: 112px; height: 112px; margin: -68px auto 0; }
    .team-portrait { position: relative; width: 112px; height: 112px; margin: 0; overflow: hidden; border: 5px solid #fff; border-radius: 50%; background: #edf5fc; box-shadow: 0 6px 20px #243d701c; }
    .team-portrait > img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }
    .team-initials { width: 100%; height: 100%; display: grid; place-items: center; color: var(--team-accent); background: linear-gradient(140deg, #f3f9ff, #e8eefb); }
    .team-initials > span { font-size: 30px; font-weight: 600; letter-spacing: -1px; }
    .team-specialty { display: inline-block; margin-bottom: 8px; padding: 4px 9px; border-radius: 20px; background: #f3f7fc; color: var(--team-accent); font-size: 10px; letter-spacing: .4px; font-weight: 600; }
    .team-details { padding: 12px 18px 18px; text-align: center; }
    .team-details h3 { margin: 0 0 3px; color: #203451; font-family: 'Space Grotesk', 'Trebuchet MS', sans-serif; font-size: 18px; font-weight: 700; letter-spacing: -.6px; }
    .team-role { color: var(--team-accent); font-size: 10px; font-weight: 600; line-height: 1.7; margin: 0; min-height: 30px; }
    .team-linkedin { position: absolute; right: -3px; bottom: 1px; display: grid; place-items: center; width: 34px; height: 34px; border: 3px solid #fff; border-radius: 50%; background: linear-gradient(145deg, #1689df, #0a66c2); color: #fff; box-shadow: 0 3px 9px #0a66c230; text-decoration: none; }
    .team-linkedin svg { width: 18px; height: 18px; }
    a.team-linkedin:hover { background: #084f98; box-shadow: 0 4px 12px #0a66c24d; }
    a.team-linkedin:focus-visible { outline: 2px solid #0a66c2; outline-offset: 3px; }
    .team-description { margin: 0; border-top: 1px solid #edf1f7; padding-top: 11px; color: #72829b; font-size: 12px; line-height: 1.75; }
    @media (max-width: 1000px) { .team-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }.team-role { min-height: 0; } }
    @media (max-width: 540px) { .team-inner { padding: 46px 18px; }.team-grid { grid-template-columns: 1fr; gap: 16px; }.team-heading { margin-bottom: 28px; }.team-eyebrow { font-size: 9px; }.team-cover { height: 124px; } }
    .process-section { background: radial-gradient(ellipse at 0 0, #e7f7ff, transparent 55%), radial-gradient(ellipse at 100% 100%, #eeeaff, transparent 50%), #f5f8fd; border-top: 1px solid #edf2fa; }
    .process-section, .process-section * { box-sizing: border-box; }
    .process-inner { max-width: 1440px; margin: auto; padding: 70px 4.4% 76px; }
    .process-heading { display: grid; grid-template-columns: 1fr 1fr; gap: 65px; align-items: end; margin-bottom: 36px; }
    .process-eyebrow { font-size: 10px; font-weight: 600; letter-spacing: 1.8px; color: #0096b7; }
    .process-heading h2 { margin: 14px 0 0; color: #182b49; font-size: clamp(30px, 3.4vw, 44px); line-height: 1.2; font-weight: 600; letter-spacing: -1.5px; }
    .process-heading h2 span { color: #3e64d9; }
    .process-heading > p { max-width: 460px; margin: 0 0 3px; color: #6c809a; font-size: 13px; line-height: 1.9; }
    .process-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; list-style: none; margin: 0; padding: 0; }
    .process-card { --process-accent: #129fbc; display: flex; flex-direction: column; padding: 26px; border: 1px solid #e0e9f5; border-radius: 18px; background: #ffffffeb; box-shadow: 0 8px 25px #233f6c04; transition: transform .2s, box-shadow .2s; }
    .process-card:nth-child(n + 4) { --process-accent: #7061cf; }
    .process-card:hover { transform: translateY(-4px); box-shadow: 0 16px 30px #233f6c0d; }
    .process-card-top { display: flex; align-items: center; gap: 12px; margin-bottom: 22px; }
    .process-number { display: grid; place-items: center; width: 39px; height: 39px; border-radius: 11px; background: #f1f6fc; color: var(--process-accent); font: 600 12px/1 ui-monospace, monospace; }
    .process-stage { color: #93a2b8; font-size: 8px; letter-spacing: 1px; font-weight: 500; }
    .process-arrow { margin-left: auto; color: var(--process-accent); font-size: 21px; }
    .process-card h3 { color: #243956; font-size: 17px; line-height: 1.5; font-weight: 600; letter-spacing: -.4px; margin: 0 0 12px; }
    .process-card > p { color: #71839c; font-size: 12px; line-height: 1.9; margin: 0 0 26px; }
    .process-track { margin-top: auto; display: flex; gap: 5px; }
    .process-track span { height: 3px; flex: 1; border-radius: 4px; background: #edf1f7; }
    .process-track .is-filled { background: var(--process-accent); opacity: .65; }
    @media (max-width: 950px) { .process-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }.process-heading { gap: 30px; } }
    @media (max-width: 600px) { .process-inner { padding: 46px 18px; }.process-heading { grid-template-columns: 1fr; gap: 18px; margin-bottom: 28px; }.process-grid { grid-template-columns: 1fr; gap: 15px; }.process-card { padding: 23px; } }
    .contact-section { background: #fff; scroll-margin-top: 80px; overflow: clip visible; }
    .contact-section, .contact-section * { box-sizing: border-box; }
    .contact-inner { max-width: 1440px; margin: auto; padding: 65px 4.4% 78px; }
    .contact-heading { text-align: center; margin: 0 auto 38px; max-width: 750px; }
    .contact-heading > span { color: #0099b9; font-size: 10px; letter-spacing: 2px; font-weight: 600; }
    .contact-heading h2 { margin: 14px 0 17px; color: #1b2f4d; font-size: clamp(28px, 3.4vw, 44px); font-weight: 600; letter-spacing: -1.4px; line-height: 1.25; }
    .contact-heading em { font-style: normal; color: #3663d4; }
    .contact-heading p { font-size: 13px; line-height: 1.9; color: #72839b; margin: 0; }
    .contact-layout { display: grid; grid-template-columns: .8fr 1.35fr; gap: 28px; align-items: stretch; }
    .contact-info { position: relative; isolation: isolate; overflow: hidden; padding: 28px; border-radius: 20px; color: #fff; background: radial-gradient(ellipse at 100% 0, #27657e70, transparent 70%), #142740; display: flex; flex-direction: column; }
    .contact-chat-art { position: absolute; z-index: -1; width: 132px; top: 12px; right: -6px; transform: rotate(12deg); color: #81eaff; opacity: .09; pointer-events: none; }
    .contact-info h3 { font-size: 26px; line-height: 1.3; letter-spacing: -.7px; font-weight: 600; margin: 0 0 12px; }
    .contact-info > p { color: #acbfd7; font-size: 12px; line-height: 1.9; margin: 0 0 18px; }
    .contact-detail { padding: 14px 0; border-top: 1px solid #ffffff12; }
    .contact-detail > span { display: block; font-size: 8px; letter-spacing: 1.5px; color: #7f9fbd; margin-bottom: 9px; }
    .contact-detail a { display: flex; justify-content: space-between; gap: 12px; color: #deebfb; font-size: 13px; text-decoration: none; overflow-wrap: anywhere; }
    .contact-detail a:hover { color: #7be1eb; }
    .contact-info-note { padding-top: 14px; margin-top: auto; color: #8da9c7; font-size: 10px; }
    .contact-form { container-type: inline-size; min-width: 0; padding: 24px; border: 1px solid #e3eaf5; border-radius: 20px; background: #fbfdff; }
    .contact-form-intro { display: flex; align-items: center; justify-content: space-between; gap: 15px; margin-bottom: 18px; }
    .contact-form-intro h3 { margin: 0; font-size: 17px; font-weight: 600; color: #233958; letter-spacing: -.4px; }
    .contact-form-intro > span { font-size: 7px; letter-spacing: 1px; color: #748ba9; }
    .contact-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 16px; }
    .contact-form .contact-fields > .select_box { grid-column: 1 / -1; }
    @container (min-width: 540px) {
        .contact-form .contact-fields { grid-template-columns: repeat(6, minmax(0, 1fr)); }
        .contact-form .contact-fields > label:not(.contact-message) { grid-column: span 2; }
        .contact-form .contact-fields > label[for="contact-company"],
        .contact-form .contact-fields > .select_box { grid-column: span 3; }
    }
    .contact-fields label { display: block; min-width: 0; font-size: 11px; font-weight: 500; color: #354c6b; }
    .contact-fields label > span { color: #059eb8; }
    .contact-fields input, .contact-fields select, .contact-fields textarea { display: block; width: 100%; margin-top: 6px; border: 1px solid #dce5f2; border-radius: 9px; padding: 10px 12px; background: #fff; color: #293f5f; font: inherit; font-weight: 400; line-height: 1.7; }
    .contact-fields textarea { resize: none; height: 104px; overflow-y: auto; }
    .contact-fields .select_box { position: relative; min-width: 0; }
    .contact-fields .dropdown_sec { position: relative; margin-top: 6px; }
    .contact-fields .dropdown_btn { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px; border: 1px solid #dce5f2; border-radius: 9px; background: #fff; color: #293f5f; font: inherit; font-size: 11px; line-height: 1.7; text-align: left; cursor: pointer; }
    .contact-fields .dropdown_btn.placeholder { color: #95a2b5; }
    .contact-fields .dropdown_btn svg { width: 16px; height: 16px; flex-shrink: 0; transition: transform .25s ease; }
    .contact-fields .dropdown_btn svg.active { transform: rotate(-180deg); }
    .contact-fields .dropdown_btn:focus-visible, .contact-fields .service-option:focus-visible { outline: 2px solid #45b4df; outline-offset: 2px; }
    .contact-fields .dropdown { position: absolute; top: calc(100% + 6px); left: 0; width: 100%; z-index: 15; border: 1px solid #dce5f2; border-radius: 9px; background: #fff; box-shadow: 5px 8px 20px #23395820; overflow: hidden; }
    .contact-fields .dropdown_inner { padding: 10px; }
    .contact-fields .search_sec { display: flex; align-items: center; border: 1px solid #dce5f2; border-radius: 6px; margin-bottom: 8px; }
    .contact-fields .search_sec svg { width: 32px; height: 16px; flex-shrink: 0; padding: 0 8px; border-right: 1px solid #dce5f2; color: #748ba9; }
    .contact-fields .search_sec input { min-width: 0; margin: 0; padding: 7px 9px; border: 0; border-radius: 6px; font-size: 11px; &:focus { outline: none; outline-offset: 0; } }
    .contact-fields .dropdown ul { list-style: none; padding: 2px; margin: 0; max-height: 160px; overflow-y: auto; scrollbar-width: none; -ms-overflow-style: none; &::-webkit-scrollbar { width: 0; height: 0; display: none; } }
    .contact-fields .service-option { display: block; width: 100%; padding: 9px 10px; border: 0; border-radius: 4px; background: transparent; color: #293f5f; font: inherit; font-size: 11px; text-align: left; cursor: pointer; transition: background .2s, color .2s; }
    .contact-fields .service-option.active { background: #eaf8fc; color: #087f99; }
    .contact-fields .service-option:hover { background: #059eb8; color: #fff; }
    .contact-fields .empty_message { padding: 9px 10px; font-size: 11px; color: #748ba9; }
    .contact-fields .service-validation { position: absolute; width: 1px; height: 1px; padding: 0; margin: 0; border: 0; clip-path: inset(50%); overflow: hidden; }
    .contact-fields .service-error { margin: 6px 0 0; color: #b42318; font-size: 11px; }
    .contact-fields .dropdown_btn[data-invalid="true"] { border-color: #b42318; }
    .contact-fields input::placeholder, .contact-fields textarea::placeholder { color: #95a2b5; }
    .contact-fields input:focus, .contact-fields select:focus, .contact-fields textarea:focus { outline: 2px solid #45b4df; outline-offset: 2px; }
    .contact-message { grid-column: 1 / -1; }
    .contact-demo-note { color: #8593a9; font-size: 10px; line-height: 1.7; margin: 17px 0 12px; }
    .contact-submit { margin-top: 14px; display: flex; justify-content: center; align-items: center; gap: 16px; width: 100%; padding: 10px 20px; border: 0; border-radius: 10px; background: linear-gradient(110deg, #00a9c4, #365bdf); color: #fff; font-size: 12px; font-weight: 600; cursor: pointer; }
    .contact-submit span { font-size: 19px; }.contact-submit:hover { filter: brightness(1.08); }
    .contact-submit:disabled { opacity: .65; cursor: wait; }
    .contact-success { width: min(400px, 92vw); max-height: 90dvh; overflow: auto; padding: 32px; border: 1px solid #daecf8; border-radius: 24px; text-align: center; color: #24415f; background: linear-gradient(150deg, #edfcff, #fff 65%); box-shadow: 0 24px 80px #15335135; }
    .contact-success::backdrop { background: #132c5370; backdrop-filter: blur(5px); }
    .contact-success-icon { margin: 0 auto 18px; width: 72px; height: 72px; padding: 12px; background: #dbf6f1; color: #0ba387; border-radius: 50%; }
    .contact-success-icon svg { width: 100%; height: 100%; }
    .contact-success h2 { font-size: 23px; margin: 0 0 12px; }
    .contact-success p { font-size: 14px; line-height: 1.8; overflow-wrap: anywhere; }
    .contact-success button { width: 100%; margin-top: 10px; padding: 12px; border: 0; border-radius: 10px; background: linear-gradient(110deg, #00a9c4, #365bdf); color: #fff; font: inherit; cursor: pointer; }
    .contact-success button:focus-visible { outline: 2px solid #237bc6; outline-offset: 3px; }
    @media (prefers-reduced-motion: no-preference) {
        .contact-success[open] { animation: feedbackEnter .25s ease-out; }
        .contact-success[open] .contact-success-icon { animation: contactSuccessPop .5s ease-out; }
    }
    @keyframes contactSuccessPop { from { opacity: 0; transform: scale(.65); } 65% { transform: scale(1.08); } to { opacity: 1; transform: scale(1); } }
    .contact-submit:focus-visible, .contact-detail a:focus-visible { outline: 3px solid #6d8feb; outline-offset: 4px; }
    .contact-form-status { margin: 12px 0 0; color: #506788; font-size: 11px; line-height: 1.8; }.contact-form-status:empty { margin: 0; }
    @media (max-width: 850px) { .contact-layout { grid-template-columns: 1fr; }.contact-info { padding: 28px; }.contact-info h3 { margin-top: 18px; }.contact-info > p { margin-bottom: 15px; } }
    @media (max-width: 540px) { .contact-inner { padding: 44px 18px; }.contact-fields { grid-template-columns: 1fr; }.contact-form { padding: 22px; }.contact-form-intro > span { display: none; } }
    .contact-cta-section { background: #f5f8fd; scroll-margin-top: 80px; }
    .contact-cta-section, .contact-cta-section * { box-sizing: border-box; }
    .contact-cta-inner { max-width: 1440px; margin: auto; padding: 0 4.4% 64px; }
    .contact-cta-panel { position: relative; isolation: isolate; overflow: hidden; border-radius: 26px; border: 1px solid #355a83; background: radial-gradient(ellipse at 90% 0, #17668790, transparent 60%), radial-gradient(ellipse at 0 100%, #4945a150, transparent 55%), linear-gradient(120deg, #101f3c, #183e65); box-shadow: 0 18px 38px #183c6114; }
    .contact-cta-panel::before { content: ''; position: absolute; top: 0; left: 15%; right: 15%; height: 1px; background: linear-gradient(90deg, transparent, #8ceafa, transparent); }
    .contact-cta-orbit { position: absolute; z-index: -1; width: 480px; height: 480px; top: -270px; right: -170px; border: 1px solid #9cd8ff15; border-radius: 50%; box-shadow: 0 0 0 45px #9cd8ff05, 0 0 0 90px #9cd8ff04, 0 0 0 135px #9cd8ff03; pointer-events: none; }
    .contact-cta-content { position: relative; max-width: 850px; margin: auto; padding: 58px 30px 60px; text-align: center; }
    .contact-cta-eyebrow { display: inline-flex; align-items: center; gap: 8px; color: #9edce9; font-size: 8px; font-weight: 500; letter-spacing: 1.8px; padding: 7px 12px; border: 1px solid #a5d9f222; border-radius: 30px; background: #ffffff04; }
    .contact-cta-eyebrow i { width: 5px; height: 5px; border-radius: 50%; background: #5de0e2; box-shadow: 0 0 9px #5de0e250; }
    .contact-cta-content h2 { margin: 20px 0; color: #f5f9ff; font-size: clamp(28px, 3.4vw, 46px); line-height: 1.22; font-weight: 600; letter-spacing: -1.5px; }
    .contact-cta-content h2 span { color: #7edce9; }
    .contact-cta-content > p { max-width: 670px; margin: 0 auto 28px; color: #b4c9e0; font-size: 13px; line-height: 1.9; }
    .contact-cta-button { display: inline-flex; align-items: center; justify-content: center; gap: 20px; min-height: 49px; padding: 12px 23px; border: 1px solid #9aeaf480; border-radius: 30px; background: linear-gradient(110deg, #8ce4ef, #b3d9ff); color: #153454; font-size: 12px; font-weight: 600; text-decoration: none; box-shadow: 0 5px 20px #00c5df15; transition: transform .2s, box-shadow .2s; }
    .contact-cta-button > span { font-size: 20px; line-height: 1; }
    .contact-cta-button:hover { transform: translateY(-3px); box-shadow: 0 9px 26px #00c5df30; }
    .contact-cta-button:focus-visible { outline: 3px solid #fff; outline-offset: 5px; }
    @media (max-width: 600px) { .contact-cta-inner { padding: 0 18px 40px; }.contact-cta-panel { border-radius: 20px; }.contact-cta-content { padding: 38px 22px; }.contact-cta-content h2 { letter-spacing: -.8px; }.contact-cta-content > p { font-size: 12px; }.contact-cta-eyebrow { font-size: 7px; letter-spacing: 1px; } }

    /* Small editorial scenes complement the existing background artwork. */
    .home-illustration { display: block; width: 180px; height: auto; flex-shrink: 0; pointer-events: none; }
    .hero-background-art {
        position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
        width: min(90%, 1180px); height: auto; pointer-events: none; opacity: .32;
        mask-image: radial-gradient(ellipse at 50% 96%, #000 8%, transparent 70%);
    }
    .difference-section, .process-section { scroll-margin-top: 80px; }
    .about-copy-footer { display: flex; align-items: center; gap: 22px; margin-top: 24px; padding-top: 12px; border-top: 1px solid #dde6f3; }
    .about-copy-footer .about-values { flex: 1; min-width: 0; margin: 0; padding: 0; border: 0; }
    .about-scene { width: 135px; margin: 0; }
    .difference-heading, .approach-heading, .team-heading { position: relative; }
    .difference-scene { position: absolute; width: 155px; left: calc(100% + 22px); top: 8px; }
    .approach-scene { position: absolute; width: 155px; right: calc(100% + 24px); top: 0; }
    .team-scene { position: absolute; width: 170px; right: calc(100% + 20px); bottom: 0; }
    .process-heading { position: relative; padding-left: 170px; }
    .process-scene { position: absolute; width: 150px; left: 0; bottom: -6px; }
    .contact-scene { width: 148px; max-width: 100%; margin: auto auto 0; }
    .contact-cta-panel { padding-right: 220px; }
    .cta-scene { position: absolute; width: 215px; right: 24px; top: 50%; transform: translateY(-50%); }
    @media (max-width: 1150px) {
        .difference-heading, .approach-heading, .team-heading { max-width: none; padding-inline: 165px; }
        .difference-scene { left: auto; right: 0; }
        .approach-scene, .team-scene { right: auto; left: 0; }
        .services-heading { gap: 22px; }
        .contact-cta-panel { padding-right: 170px; }
        .cta-scene { width: 170px; right: 12px; }
    }
    @media (max-width: 800px) {
        .hero-background-art { width: 140%; bottom: 50%; opacity: .17; }
        .services-heading { grid-template-columns: 1fr; gap: 14px; }
        .services-art { width: 88%; left: -10%; opacity: .15; }
        .services-heading > p { grid-column: 1 / -1; max-width: none; }
        .difference-heading, .approach-heading, .team-heading { padding-inline: 0; }
        .difference-scene, .approach-scene, .team-scene { position: static; width: 130px; margin: 0 auto 12px; }
        .difference-scene { margin-right: 0; }
        .process-heading { padding-left: 0; }
        .process-scene { position: static; width: 130px; grid-column: 1 / -1; margin-bottom: -10px; }
        .contact-cta-panel { padding-right: 0; }
        .cta-scene { position: static; width: 130px; transform: none; margin: 24px auto -28px; }
        .about-scene { width: 115px; }
        .about-copy-footer { gap: 14px; }
    }

    @keyframes home-reveal {
        from { opacity: 0; translate: 0 24px; }
        to { opacity: 1; translate: 0 0; }
    }
    @keyframes process-unstack {
        from { opacity: 0; translate: var(--process-from-x, 0px) var(--process-from-y, 24px); scale: .94; }
        18% { opacity: 1; }
        to { opacity: 1; translate: 0 0; scale: 1; }
    }
    @keyframes dashboard-arrive {
        from { opacity: 0; translate: 22px 12px; scale: .97; }
        to { opacity: 1; translate: 0 0; scale: 1; }
    }
    @keyframes chart-draw {
        from { stroke-dashoffset: 500; }
        to { stroke-dashoffset: 0; }
    }
    @media (prefers-reduced-motion: no-preference) {
        .process-grid { position: relative; isolation: isolate; }
        .process-card.process-waiting { position: relative; z-index: var(--process-layer); opacity: 0; background: #fff; }
        .process-card.process-entering { animation: process-unstack .8s cubic-bezier(.22, 1, .36, 1) both; }
        .hero-copy > * { animation: home-reveal 1.1s cubic-bezier(.22, 1, .36, 1) both; }
        .hero-copy > :nth-child(2) { animation-delay: .1s; }
        .hero-copy > :nth-child(3) { animation-delay: .2s; }
        .hero-copy > :nth-child(4) { animation-delay: .3s; }
        .hero-copy > :nth-child(5) { animation-delay: .4s; }
        .hero-visual { animation: dashboard-arrive 1s cubic-bezier(.22, 1, .36, 1) .22s both; }
        .growth-chart svg path[stroke-width="3.5"] { stroke-dasharray: 500; animation: chart-draw 1.5s cubic-bezier(.22, 1, .36, 1) .65s both; }
        .reveal-pending { opacity: 0; translate: 0 24px; }
        .reveal-visible { animation: home-reveal 1.1s cubic-bezier(.22, 1, .36, 1) var(--reveal-delay, 0ms) both; }
        .approach-step.step-pending .approach-marker,
        .approach-step.step-pending .approach-card { opacity: 0; }
        .approach-step.step-pending::before { scale: 0 1; transform-origin: left center; }
        .approach-step.step-playing .approach-marker { animation: home-reveal .25s ease-out both; }
        .approach-step.step-playing .approach-card { animation: home-reveal .4s cubic-bezier(.22, 1, .36, 1) .25s both; }
        .approach-step.step-playing::before { animation: approach-connect .35s ease-in-out .65s both; }
        .reveal-visible:focus-within { animation: none; opacity: 1; translate: none; }
    }
    @keyframes approach-connect { from { scale: 0 1; } to { scale: 1 1; } }
    @keyframes approach-connect-down { from { scale: 1 0; } to { scale: 1 1; } }
    @media (max-width: 1050px) and (prefers-reduced-motion: no-preference) {
        .approach-step.step-pending::before { scale: 1 0; transform-origin: center top; }
        .approach-step.step-playing::before { animation-name: approach-connect-down; }
    }
    @media (prefers-reduced-motion: reduce) { .hero-actions a, .service-card, .difference-card, .difference-card-line, .approach-card, .team-card, .process-card, .contact-cta-button { transition: none; }.service-card:hover, .service-card:focus-within, .difference-card:hover, .approach-card:hover, .team-card:hover, .process-card:hover, .contact-cta-button:hover { transform: none; } }
    .feedback-launch {
        position: fixed; z-index: 1100; left: 20px; bottom: max(22px, env(safe-area-inset-bottom));
        display: flex; align-items: center; gap: 9px; padding: 13px 19px; border: none; border-radius: 40px;
        background: linear-gradient(115deg,#078fa9,#3959dc); color: white; font: inherit; font-size: 13px; font-weight: 600;
        box-shadow: 0 8px 24px #234ab443; cursor: pointer;
        &:hover { filter: brightness(1.1); }
    }
    @keyframes feedbackFloat { 50% { transform: translateY(-5px); } }
    @keyframes feedbackEnter { from { opacity: 0; transform: translateY(14px) scale(.97); } }
    @keyframes ratingPop {
        0%, 100% { scale: 1; rotate: 0deg; }
        35% { scale: 1.26; rotate: -9deg; filter: drop-shadow(0 0 6px #ffbf37aa); }
        65% { scale: .94; rotate: 5deg; }
    }
    @keyframes ratingBurst {
        0% { opacity: 0; transform: scale(.35) rotate(-15deg); }
        30% { opacity: 1; }
        100% { opacity: 0; transform: scale(1.18) rotate(12deg); }
    }
    @media (prefers-reduced-motion: no-preference) {
        .feedback-launch:not(:hover) { animation: feedbackFloat 3s ease-in-out infinite; }
        .feedback-dialog[open] { animation: feedbackEnter .24s ease-out; }
        .feedback-stars svg { transition: transform .2s, color .2s; }
        .feedback-stars label:hover svg, .feedback-stars input:checked + svg { transform: translateY(-4px) scale(1.13); }
    }
    .feedback-dialog, .feedback-dialog * { box-sizing: border-box; }
    .feedback-dialog {
        /* Native dialogs sit above the site's custom cursor. */
        &, &::backdrop { cursor: default !important; }
        * { cursor: inherit !important; }
        button, .feedback-stars label, .feedback-stars input { cursor: pointer !important; }
        .contact-fields input, .contact-fields textarea { cursor: text !important; }
        .contact-fields textarea { margin-bottom: 18px; }
        width: min(490px, 94vw); max-height: 92dvh; margin: auto; padding: clamp(18px,5vw,32px);
        border: none; border-radius: 24px; color: #20395f; background: linear-gradient(155deg,#e8faff,white 45%);
        box-shadow: 0 28px 90px #10234e42;
        &::backdrop { background: #10234e80; backdrop-filter: blur(6px); }
        h2 { margin: 0 36px 22px 0; font-size: clamp(20px,5vw,25px); }
        .feedback-close { position: absolute; right: 16px; top: 16px; width: 34px; height: 34px; border: none; border-radius: 50%; background: #e3ecfa; color: #294d86; font-size: 23px; cursor: pointer; }
        fieldset { min-width: 0; margin: 0 0 20px; padding: 12px 6px; text-align: center; border: 1px solid #dce9fc; border-radius: 16px; background: linear-gradient(115deg,#e5f7ff,#f1eeff); }
        legend { margin: auto; padding: 0 8px; font-size: 13px; font-weight: 600; }
        strong { color: #3655b5; font-size: 12px; }
        p { text-align: center; font-size: 11px; color: #526480; }
        .feedback-stars { display: flex; justify-content: center; gap: 2px; margin-bottom: 5px; }
        .feedback-stars label { position: relative; display: grid; place-items: center; width: min(14vw,52px); height: 48px; color: #bbc9de; }
        .feedback-stars input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: pointer; }
        .feedback-stars svg { width: 78%; fill: currentColor; stroke: currentColor; stroke-linejoin: round; pointer-events: none; }
        .feedback-stars [data-lit="true"] { color: #ffac14; filter: drop-shadow(0 4px 5px #ed971545); }
        .feedback-stars input:focus-visible + svg { outline: 2px solid #365bdf; border-radius: 6px; }
        @media (prefers-reduced-motion: no-preference) {
            .feedback-stars[data-celebrating="true"] svg {
                animation: ratingPop 440ms ease-out var(--pop-delay);
            }
            .rating-sparkles {
                position: absolute; inset: 0; pointer-events: none; opacity: 0;
                animation: ratingBurst 560ms ease-out calc(var(--pop-delay) + 60ms);
            }
            .rating-sparkles::before, .rating-sparkles::after {
                content: ''; position: absolute; width: 10px; height: 10px;
                clip-path: polygon(50% 0, 63% 36%, 100% 50%, 63% 64%, 50% 100%, 37% 64%, 0 50%, 37% 36%);
            }
            .rating-sparkles::before { top: -5px; left: 0; background: #009ec3; }
            .rating-sparkles::after { bottom: 0; right: 0; background: #7861eb; }
            .feedback-stars label:nth-child(even) .rating-sparkles::before { background: #ffab09; top: 2px; }
        }
        @media (max-width: 540px) { .contact-fields input, .contact-fields textarea { font-size: 16px; padding: 8px; } }
    }
`;
