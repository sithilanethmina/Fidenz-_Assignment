import { useUser } from "@auth0/nextjs-auth0/";
import { useState, useEffect } from "react";

export const useAuth0Token = () => {
  const { user, isLoading } = useUser();
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [tokenLoading, setTokenLoading] = useState(true); // Start as true
  const [tokenError, setTokenError] = useState<string | null>(null);

  useEffect(() => {
    const getAccessToken = async () => {
      if (isLoading) return; // Still loading auth

      if (!user) {
        // No user, auth is complete
        setTokenLoading(false);
        setTokenError(null);
        setAccessToken(null);
        return;
      }

      // User exists, fetch token
      setTokenLoading(true);
      setTokenError(null);

      try {
        const response = await fetch("/api/auth/token");
        if (!response.ok) {
          throw new Error("Failed to get access token");
        }
        const { accessToken } = await response.json();
        setAccessToken(accessToken);
      } catch (error) {
        setTokenError(error instanceof Error ? error.message : "Unknown error");
      } finally {
        setTokenLoading(false);
      }
    };

    getAccessToken();
  }, [user, isLoading]);

  return {
    accessToken,
    tokenLoading,
    tokenError,
    isAuthenticated: !!user && !!accessToken,
  };
};
