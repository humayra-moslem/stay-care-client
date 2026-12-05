import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: `${process.env.NEXT_PUBLIC_APP_URL || "https://staycare-client.vercel.app"}/api/auth`,

  plugins: [jwtClient()],
});

export const { signIn, signUp, signOut, updateUser, useSession } = authClient;
