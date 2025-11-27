import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserApi } from "../api/apis/UserApi";
import { LoginRequest } from "../api/models";
import { apiConfiguration } from "../config/apiConfigurations";
import { localStorageUtil } from "../utils/localStorage";
import { AuthContext } from "../contexts/AuthContext";
import { alerts } from "../utils/alertUtils";

export const useAuthService = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const authContext = useContext(AuthContext);

  if (!authContext) {
    throw new Error("useAuthService must be used within AuthProvider");
  }

  const { login: setAuthLogin, logout: setAuthLogout } = authContext;

  // Create UserApi instance with configuration
  const userApi = new UserApi(apiConfiguration);

  const login = async (credentials: LoginRequest) => {
    setLoading(true);
    try {
      const response = await userApi.login({
        loginRequest: credentials,
      });

      // Check if response has error message
      if (response.errorMessage) {
        throw new Error(response.errorMessage);
      }

      if (response.token) {
        // Store token and user data
        localStorageUtil.setToken(response.token);

        const userData = {
          id: response.id!,
          email: response.email!,
          name: response.name!,
          role: response.role!,
        };

        localStorageUtil.setUser(userData);
        setAuthLogin(response.token, userData);
        await alerts.loginSuccess(response.name!);
        navigate("/dashboard");
        return response;
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    const confirmed = await alerts.logoutConfirm();
    if (!confirmed) return;

    localStorageUtil.clearAll();
    setAuthLogout();
    navigate("/login");
  };

  return {
    login,
    logout,
    loading,
  };
};
