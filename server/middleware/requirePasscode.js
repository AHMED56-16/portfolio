// Very simple passcode check for a personal single-admin portfolio.
// The client sends the passcode in the "x-admin-passcode" header for
// any write operation (create / update / delete).
export default function requirePasscode(req, res, next) {
  const provided = req.header("x-admin-passcode");
  if (!provided || provided !== process.env.ADMIN_PASSCODE) {
    return res.status(401).json({ error: "Incorrect passcode." });
  }
  next();
}
