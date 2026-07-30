module.exports = {
    httpOnly: true,
    secure: process.env.NODE_SECRET === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
};