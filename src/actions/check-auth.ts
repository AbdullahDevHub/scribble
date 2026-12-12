"use server";

import axios from "axios";
import { cookies } from "next/headers";

export async function checkAuthentication() {
  const cookieStore = await cookies();

  const response = await axios.get(
    process.env.BACKEND_URL! + "/users/check-auth",
    {
      headers: {
        "x-api-key": process.env.API_KEY!,
        Cookie: cookieStore.toString(),
      },
    },
  );

  return response.data.authenticated;
}
