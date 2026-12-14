import { createContext, useContext, useEffect, useState } from "react";
import { getApiEndpoints } from "../../Services/Api/ApiConfig";
import axiosInstance from "../../Services/Middleware/AxiosInstance";
import { toast } from "react-toastify";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const { checkAuth: checkAuthUrl } = getApiEndpoints();
    const [authToken, setAuthToken] = useState('');
    const [userDetails, setUserDetails] = useState({});

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await axiosInstance.get(checkAuthUrl);
                if (response?.data?.status === 200) {
                    setUserDetails(response.data.user);
                }
            } catch (error) {
                const message = error.response?.data?.message || error.message;
                toast.error(message);
            }
        };

        const savedToken = localStorage.getItem("authToken");
        if (!savedToken) return;
        setAuthToken(savedToken);
        checkAuth();
    }, [checkAuthUrl]);

    return (
        <UserContext.Provider value={{ authToken, setAuthToken, userDetails, setUserDetails }}>
            {children}
        </UserContext.Provider>
    );
}

export const UserData = () => useContext(UserContext);
