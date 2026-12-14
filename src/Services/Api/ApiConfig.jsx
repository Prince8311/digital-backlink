export const baseURL = 'https://api.digitalbacklink.com';

export const getApiEndpoints = () => {
    return {
        // Auth 
        loginStep1: `${baseURL}/auth/login-step-1.php`,
        loginStep2: `${baseURL}/auth/login-step-2.php`,
        refreshToken: `${baseURL}/auth/refresh-token.php`,
        checkAuth: `${baseURL}/auth/check-auth.php`,

        // Services 
        services: `${baseURL}/api/service/list.php`,
        insertService: `${baseURL}/api/service/insert.php`,
        deleteService: `${baseURL}/api/service/delete.php`,

        // Members
        members: `${baseURL}/api/member/list.php`,
        insertMember: `${baseURL}/api/member/insert.php`,
        deleteMember: `${baseURL}/api/member/delete.php`, 
        deleteMember: `${baseURL}/api/member/delete.php`, 

        // Connect
        connectUs: `${baseURL}/api/service/contact.php`,
    };
}