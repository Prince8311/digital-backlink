import { styled } from "@mui/material";

export const UserStatusDropdownWrapper = styled('div')`
    .select_box { position: relative; min-width: 0; }
    .dropdown_sec { position: relative; margin-top: 6px; }
    .dropdown_btn { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px; border: 1px solid #dce5f2; border-radius: 9px; background: #fff; color: #293f5f; font: inherit; font-size: 11px; line-height: 1.7; text-align: left; cursor: pointer; }
    .dropdown_btn.placeholder { color: #95a2b5; }
    .dropdown_btn svg { width: 16px; height: 16px; flex-shrink: 0; transition: transform .25s ease; }
    .dropdown_btn svg.active { transform: rotate(-180deg); }
    .dropdown_btn:focus-visible, .service-option:focus-visible { outline: 2px solid #45b4df; outline-offset: 2px; }
    .dropdown { position: absolute; top: calc(100% + 6px); left: 0; width: 100%; z-index: 15; border: 1px solid #dce5f2; border-radius: 9px; background: #fff; box-shadow: 5px 8px 20px #23395820; overflow: hidden; }
    .dropdown_inner { padding: 10px; }
    .dropdown ul { list-style: none; padding: 2px; margin: 0; max-height: 160px; overflow-y: auto; scrollbar-width: none; -ms-overflow-style: none; &::-webkit-scrollbar { width: 0; height: 0; display: none; } }
    .service-option { display: block; width: 100%; padding: 9px 10px; border: 0; border-radius: 4px; background: transparent; color: #293f5f; font: inherit; font-size: 11px; text-align: left; cursor: pointer; transition: background .2s, color .2s; }
    .service-option.active { background: #eaf8fc; color: #087f99; }
    .service-option:hover { background: #059eb8; color: #fff; }
    .dropdown_btn[data-invalid="true"] { border-color: #b42318; }
`;
