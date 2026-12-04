import { styled } from "@mui/material";
import { UsersPageWrapper } from './UsersStyle';

export const MembersPageWrapper = styled(UsersPageWrapper)`
    .members-table { table-layout: fixed; min-width: 970px; }
    .member-name-col { width: 22%; }
    .member-role-col { width: 19%; }
    .member-specialty-col { width: 17%; }
    .member-description-col { width: 27%; }
    .member-actions-col { width: 15%; }
    .members-table td { padding-block: 24px; vertical-align: middle; }
    .members-table th, .members-table td { padding-inline: 20px; }
    .member-photo { display: block; flex-shrink: 0; width: 42px; height: 42px; border-radius: 12px; object-fit: cover; border: 1px solid #e0eaf5; background: #edf5fc; }
    .members-table .users-name { min-width: 0; max-width: 100%; font-size: 12px; }
    .member-role { display: block; color: #617692; font-size: 12px; line-height: 1.8; overflow-wrap: anywhere; }
    .member-specialty { display: inline-block; max-width: 100%; padding: 5px 9px; border-radius: 7px; font-size: 10px; line-height: 1.7; font-weight: 500; overflow-wrap: anywhere; }
    .specialty-0 { color: #7162b5; background: #f2efff; }
    .specialty-1 { color: #278ba6; background: #eaf8fc; }
    .specialty-2 { color: #597ab9; background: #edf3ff; }
    .specialty-3 { color: #35947f; background: #eaf8f2; }
    .member-description { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; line-clamp: 3; overflow: hidden; text-overflow: ellipsis; max-height: 5.4em; margin: 0; font-size: 11px; line-height: 1.8; color: #8997ac; overflow-wrap: anywhere; white-space: pre-wrap; }
    .members-table .users-actions { gap: 6px; }
    .members-table .users-actions button { flex-shrink: 0; width: 29px; height: 31px; }
    .members-table .users-actions button:first-child { color: #4a94a7; background: #f5fbfc; border-color: #e0eff3; }
    .members-table .users-actions button:first-child:hover { background: #eaf7fa; border-color: #bfe5ed; }
    @media (max-width: 1100px) { .users-toolbar > .users-search { width: 100%; }.users-toolbar > .users-search input { width: 100%; } }
`;
