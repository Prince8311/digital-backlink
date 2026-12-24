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

        // Connect
        connectUs: `${baseURL}/api/service/contact.php`,

        // Users
        users: `${baseURL}/api/user/list.php`,
        insertUsers: `${baseURL}/api/user/insert.php`,
        deleteUsers: `${baseURL}/api/user/delete.php`, 

        // Feedbacks
        feedbacks: `${baseURL}/api/feedback/list.php`,
        addFeedback: `${baseURL}/api/feedback/create.php`,
        deleteFeedback: `${baseURL}/api/feedback/delete.php`, 
        updateFeedbackStatus: `${baseURL}/api/feedback/update-status.php`, 

        // Account
        changePassword: `${baseURL}/api/account/change-password.php`,
    };
}