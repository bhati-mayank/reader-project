const crypto = require("node:crypto");
const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
const jwk = { ...publicKey.export({ format: "jwk" }), kid: "test-key" };
const sms = new Map();

global.fetch = async (url, { body } = {}) => {
  if (url === "https://www.googleapis.com/oauth2/v3/certs") {
    return Response.json({ keys: [jwk] });
  }
  if (url === "https://oauth2.googleapis.com/token") {
    const { verifierHash, tamper, claims } = JSON.parse(body.get("code"));
    const pkce = crypto.createHash("sha256").update(body.get("code_verifier")).digest("base64url");
    if (pkce !== verifierHash || body.get("redirect_uri") !== process.env.APP_URL + "/auth/google/callback") {
      return Response.json({}, { status: 400 });
    }
    const now = Math.floor(Date.now() / 1000);
    const encode = (object) => Buffer.from(JSON.stringify(object)).toString("base64url");
    const header = encode({ alg: "RS256", kid: jwk.kid });
    const payload = encode({
      iss: "https://accounts.google.com", aud: process.env.GOOGLE_CLIENT_ID,
      iat: now, exp: now + 300, email_verified: true,
      sub: "google-reader", email: "google-reader@gmail.com", ...claims,
    });
    const signed = header + "." + payload;
    const signature = crypto.sign("RSA-SHA256", Buffer.from(signed), privateKey).toString("base64url");
    return Response.json({ id_token: signed + "." + (tamper ? "invalid-signature" : signature) });
  }
  if (url.endsWith("/Verifications")) {
    const sid = crypto.randomUUID();
    sms.set(sid, body.get("To"));
    return Response.json({ status: "pending", sid });
  }
  if (url.endsWith("/VerificationChecks")) {
    const sid = body.get("VerificationSid");
    if (body.get("Code") === "123456" && sms.delete(sid)) {
      return Response.json({ status: "approved" });
    }
    return Response.json({ status: "pending" });
  }
  throw new Error("Unexpected provider URL");
};
