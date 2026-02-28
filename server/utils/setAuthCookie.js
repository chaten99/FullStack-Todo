import { env } from "../config/env.js";
const setAuthCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: env.NODE_ENV === "production" ? true : false,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export default setAuthCookie;
