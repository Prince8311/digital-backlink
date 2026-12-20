import { styled } from "@mui/material";
import { UsersPageWrapper } from './UsersStyle';

export const FeedbackDetails = styled('div')`
    header { display: flex; align-items: center; gap: 14px; padding: 18px; border-radius: 14px; background: linear-gradient(110deg, #e8f9fb, #eef3ff); font-size: 12px; color: #526987; }
    .initials { display: grid; place-items: center; flex: 0 0 46px; height: 46px; border-radius: 50%; background: linear-gradient(125deg, #059eb8, #365bdf); color: white; font-size: 16px; font-weight: 600; }
    h3 { margin: 0; font-size: 16px; font-weight: 600; color: #19314f; }
    dl { display: flex; flex-wrap: wrap; gap: 16px 40px; margin: 20px 0; }
    dt, h4 { margin: 0 0 5px; color: #5d718d; font-size: 11px; font-weight: 600; }
    dd { margin: 0; font-size: 13px; font-variant-numeric: tabular-nums; }
    .feedback-rating { display: flex; align-items: center; min-height: 22px; }
    blockquote { margin: 0; padding: 14px 16px; border-left: 3px solid #059eb8; border-radius: 0 10px 10px 0; background: #f6f8fc; white-space: pre-wrap; line-height: 1.8; max-height: 35vh; overflow-y: auto; }
`;

export const FeedbackPageWrapper = styled(UsersPageWrapper)`
    .feedback-table { table-layout: fixed; min-width: 1050px; }
    .feedback-name-col { width: 21%; }
    .feedback-rating-col { width: 14%; }
    .feedback-message-col { width: 43%; }
    .feedback-display-col { width: 11%; }
    .feedback-actions-col { width: 11%; }
    .feedback-table td { padding-block: 24px; vertical-align: middle; }
    .feedback-table th, .feedback-table td { padding-inline: 20px; }
    .feedback-table .users-name { min-width: 0; max-width: 100%; font-size: 12px; }
    .feedback-message { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; overflow: hidden; text-overflow: ellipsis; max-height: 3.6em; margin: 0; font-size: 11px; line-height: 1.8; color: #8997ac; overflow-wrap: anywhere; white-space: pre-wrap; }
    .feedback-rating { display: flex; align-items: center; gap: 8px; white-space: nowrap; }
    .feedback-rating .MuiRating-root { color: #e9ad42; }
    .feedback-rating .MuiRating-icon svg { width: 16px; height: 16px; }
    .feedback-display-toggle .MuiSwitch-switchBase.Mui-checked { color: #059eb8; }
    .feedback-display-toggle .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track { background-color: #059eb8; }
    .feedback-display-toggle .MuiSwitch-switchBase.Mui-focusVisible { outline: 2px solid #218fc9; outline-offset: 2px; }
    .users-overview strong small { font-size: 13px; font-weight: 400; color: #8897ac; }
    .feedback-table .users-actions { gap: 6px; }
    .feedback-table .users-actions button { flex-shrink: 0; width: 29px; height: 31px; }
    .feedback-table .users-actions button:first-child { color: #4a94a7; background: #f5fbfc; border-color: #e0eff3; }
    .feedback-table .users-actions button:first-child:hover { background: #eaf7fa; border-color: #bfe5ed; }
    .users-toolbar > .users-search input { width: 215px; }
    @media (max-width: 1100px) { .users-toolbar > .users-search { width: 100%; }.users-toolbar > .users-search input { width: 100%; } }
`;
