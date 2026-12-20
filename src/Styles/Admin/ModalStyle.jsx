import { styled } from "@mui/material";

export const ModalForm = styled('form')`
    &, * { box-sizing: border-box; }
    .MuiDialogTitle-root { font-family: 'Poppins', sans-serif; font-size: 20px; font-weight: 600; line-height: 1.4; letter-spacing: -.4px; color: #19314f; }
    .delete-message { font-size: 14px; line-height: 1.7; color: #354c6b; overflow-wrap: anywhere; }
    .delete-message strong { font-weight: 600; }
    label { display: block; min-width: 0; font-size: 11px; font-weight: 500; color: #354c6b; }
    label > span { color: #059eb8; }
    input, textarea, select { display: block; width: 100%; margin-top: 8px; border: 1px solid #dce5f2; border-radius: 9px; padding: 12px 13px; background: #fff; color: #293f5f; font: inherit; font-weight: 400; line-height: 1.7; }
    textarea { resize: vertical; min-height: 125px; }
    input::placeholder, textarea::placeholder { color: #95a2b5; }
    input:focus, textarea:focus, select:focus { outline: 2px solid #45b4df; outline-offset: 2px; }
    .field-help { margin: 8px 0 0; color: #8593a9; font-size: 10px; line-height: 1.7; }
    .editor-actions { gap: 12px; }
    .editor-actions > button { display: flex; justify-content: center; align-items: center; gap: 16px; margin: 0; padding: 13px 20px; border: 0; border-radius: 10px; font-family: inherit; font-size: 12px; font-weight: 600; cursor: pointer; }
    .editor-save { flex: 1; background: linear-gradient(110deg, #00a9c4, #365bdf); color: #fff; }
    .editor-save.editor-delete { background: linear-gradient(110deg, #dc2626, #b91c1c); }
    .editor-save span { font-size: 19px; }
    .editor-save:hover:not(:disabled) { filter: brightness(1.08); }
    .editor-actions > .editor-save:disabled { opacity: .5; cursor: not-allowed; }
    .editor-actions > .editor-cancel { align-self: stretch; border: 1px solid #dce5f2; background: #fff; color: #354c6b; }
    .editor-cancel:hover { background: #eaf8fc; }
    .editor-actions > button:focus-visible { outline: 3px solid #6d8feb; outline-offset: 4px; }
    .editor-actions > .editor-delete:focus-visible { outline-color: #f87171; }
`;
