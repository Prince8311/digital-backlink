import { styled } from '@mui/material';

export const DashboardPageWrapper = styled('div')`
    height: 100%; overflow: auto; container-type: inline-size;
    background: radial-gradient(ellipse at top right,#e9f3ff,transparent 48%),#f5f8fc;
    color: #1c3355; font-size: 12px; font-variant-numeric: tabular-nums;
    &, * { box-sizing: border-box; }
    .overview { max-width: 1440px; margin: auto; padding: clamp(16px,3.3cqw,48px); display: grid; gap: 20px; grid-template-columns: minmax(0,1fr); }
    header, .metrics a > div, .legend > div { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
    .overview > header { margin-bottom: 6px; }
    .eyebrow { color: #187c9c; font-size: 10px; text-transform: uppercase; letter-spacing: 1.9px; font-weight: 600; }
    h1, h2, strong { margin: 0; font-weight: 600; }
    h1 { font-size: clamp(24px,3.2cqw,36px); line-height: 1.25; margin-top: 7px; letter-spacing: -1px; overflow-wrap: anywhere; }
    em { color: #00aec4; font-style: normal; }
    h2 { font-size: 16px; letter-spacing: -.35px; }
    a { text-decoration: none; color: #1569bd; font-weight: 500; }
    button { display: flex; align-items: center; gap: 8px; border-radius: 11px; border: 1px solid #dce6f5; background: white; padding: 10px 16px; color: #365378; font: inherit; cursor: pointer; }
    button:disabled { opacity: .7; cursor: wait; }
    button:hover, section a:hover { color: #007e9b; }
    button svg, .metrics svg { width: 16px; height: 16px; }
    [role=alert] { color: #a33d40; }
    .metrics, .charts { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 16px; }
    section, .metrics a { background: white; border: 1px solid #e3ebf6; border-radius: 19px; box-shadow: 0 6px 20px #233f7306; padding: clamp(16px,2.2cqw,28px); min-width: 0; }
    .metrics a { color: #627694; transition: transform .2s, box-shadow .2s; }
    .metrics a:hover { transform: translateY(-3px); box-shadow: 0 10px 20px #25467515; }
    .metrics strong { display: block; font-size: 32px; color: #193458; margin: 14px 0 2px; line-height: 1.2; }
    .metrics i, .customer b { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: #e5f8f5; color: #008773; }
    .metrics i svg { width: 21px; height: 21px; }
    .metrics a:first-child { background: repeating-radial-gradient(circle at 115% 115%, transparent 0 10px,#ffffff14 11px,transparent 12px 16px),linear-gradient(115deg,#214dd0,#148ad9); color: white; border-color: transparent; }
    .metrics a:first-child strong, .metrics a:first-child i { color: white; }
    .metrics a:first-child i { background: #ffffff25; }
    .metrics a:nth-child(3) i { background: #f0edff; color: #7051cb; }
    .metrics a:last-child i { background: #fff4dd; color: #cc8313; }
    .charts { grid-template-columns: 1.45fr 1fr; }
    .distribution, .access { display: flex; align-items: center; gap: 8%; min-height: 152px; margin-top: 16px; }
    .score { display: grid; justify-items: start; gap: 7px; font-size: 11px; color: #627694; }
    .score strong { color: #193458; font-size: 38px; letter-spacing: -1px; line-height: 1.15; }
    small { font-size: 14px; color: #627694; }
    .bars, .legend { flex: 1; display: grid; gap: 10px; }
    .bars > div { display: grid; grid-template-columns: 24px 1fr minmax(18px,auto); align-items: center; gap: 9px; font-size: 11px; color: #576d8e; }
    .bars i, .bars b { height: 8px; background: #edf2fa; border-radius: 8px; }
    .bars b { display: block; background: linear-gradient(90deg,#3169ea,#13b6d0); }
    .bars strong { text-align: right; }
    .ring { width: clamp(118px,13cqw,148px); aspect-ratio: 1; padding: 14px; background: conic-gradient(#0daea2 var(--active),#e4ebf6 0); }
    .ring, .ring div { border-radius: 50%; }
    .ring div { background: white; height: 100%; display: grid; place-content: center; text-align: center; color: #627694; font-size: 11px; }
    .ring strong { font-size: 23px; color: #193458; }
    .legend > div { flex-wrap: nowrap; color: #526b8a; }
    .legend > div::before { content: ''; width: 9px; height: 9px; background: #0daea2; border-radius: 50%; }
    .legend > div:last-child::before { background: #e4ebf6; }
    .legend strong { margin-left: auto; color: #193458; }
    section header { margin-bottom: 14px; }
    article { display: grid; grid-template-columns: 24% 100px 1fr auto; gap: 20px; align-items: center; border-top: 1px solid #edf1f8; padding: 15px 0; }
    article:last-child { padding-bottom: 0; }
    .customer { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .customer b { flex: none; width: 34px; height: 34px; border-radius: 50%; color: #3268bb; background: #eaf2ff; }
    article > span:last-of-type, .customer strong { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    article > span:last-of-type, time, p { color: #607490; }
    time { font-size: 11px; }
    @container (max-width: 810px) {
        .charts { grid-template-columns: 1fr; }
        .access { justify-content: center; }
        .legend { max-width: 210px; }
        .metrics { grid-template-columns: repeat(2,minmax(0,1fr)); }
        article { grid-template-columns: 1fr auto; gap: 10px; }
    }
    @container (max-width: 450px) {
        .overview, .metrics { gap: 10px; }
        .metrics a { padding: 12px; font-size: 11px; }
        .metrics strong { font-size: 26px; }
        .distribution, .access { flex-direction: column; gap: 20px; }
        .score { justify-items: center; }
        .bars, .legend { width: 100%; }
        article { grid-template-columns: minmax(0,1fr); }
    }
`;
