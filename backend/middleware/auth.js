// Import necessary libraries for JWT verification
import jwt from "jsonwebtoken";
import jwksClient from "jwks-rsa";

// --- 1. JWKS Client Setup ---
// Create a client to fetch the JSON Web Key Set (JWKS) from the Auth0 domain.
// This is used to get the public key required to verify the JWT signature.
const client = jwksClient({
  jwksUri: `https://${process.env.AUTH0_DOMAIN}/.well-known/jwks.json`,
});

// --- 2. Get Public Key Function ---
// This function retrieves the public key from the JWKS endpoint.
// The `kid` (Key ID) from the JWT header is used to find the corresponding key.
function getKey(header, callback) {
  client.getSigningKey(header.kid, (err, key) => {
    const signingKey = key.publicKey || key.rsaPublicKey;
    callback(null, signingKey);
  });
}

// --- 3. Authentication Middleware ---
// This middleware function is used to protect routes by verifying the JWT.
export const authenticateToken = (req, res, next) => {
  // a. Extract the token from the Authorization header.
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  // b. If no token is provided, send a 401 Unauthorized response.
  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }

  // c. Verify the JWT.
  jwt.verify(
    token,
    getKey, // Use the getKey function to fetch the public key
    {
      // d. Specify the expected audience and issuer for additional security.
      audience: process.env.AUTH0_AUDIENCE,
      issuer: `https://${process.env.AUTH0_DOMAIN}/`,
      algorithms: ["RS256"], // Specify the expected signing algorithm
    },
    (err, decoded) => {
      // e. If verification fails, send a 403 Forbidden response.
      if (err) {
        console.error("Token verification failed:", err);
        return res.status(403).json({ error: "Invalid or expired token" });
      }

      // f. If verification is successful, attach the decoded user info to the request object.
      req.user = decoded;
      // g. Pass control to the next middleware or route handler.
      next();
    }
  );
};

