import { createAuthClient } from "better-auth/react";

export const createWebAuthClient = (baseURL: string) => {
  return createAuthClient({
    baseURL,
  });
};
