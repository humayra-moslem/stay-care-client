import { headers } from "next/headers";
import { auth } from "./auth";

export const getTokenFromServer = async () => {
  try {
    const jwtToken = await auth.api.getToken({
      headers: await headers(),
    });

    return jwtToken?.token;
  } catch {
    // Public pages can be rendered without an authenticated session.
    return undefined;
  }
};
