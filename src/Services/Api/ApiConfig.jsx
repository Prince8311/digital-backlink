export const baseURL = 'https://api.digitalbacklink.com';

export const getApiEndpoints = () => {
    return {
        // Auth 
        loginStep1: `${baseURL}/auth/login-step-1.php`,
        loginStep2: `${baseURL}/auth/login-step-2.php`,
        refreshToken: `${baseURL}/auth/refresh-token.php`,
    };
}