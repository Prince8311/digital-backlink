import styled from '@emotion/styled';
import { TermsConditionsPageWrapper } from './TermsConditionStyle';

export const PrivacyPolicyPageWrapper = styled(TermsConditionsPageWrapper)`
    .legal-hero { background: radial-gradient(ellipse at 90% 0, #197c8055, transparent 65%), linear-gradient(120deg, #101d36, #153b4c); }
    .legal-hero h1 span { color: #8fe3dc; }
    .legal-welcome { border-left-color: #26b5a8; background: #f3fbfa; border-top-color: #dcefe9; border-right-color: #dcefe9; border-bottom-color: #dcefe9; }
    .privacy-information-list { margin-top: 15px !important; }
    .privacy-information-list strong { color: #365475; font-weight: 600; }
`;
