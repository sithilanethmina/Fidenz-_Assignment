import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import { expressjwt as jwt } from "express-jwt";
import jwksRsa from "jwks-rsa";

dotenv.config({ path: "./.env.local" });

const app = express();
const port = process.env.API_PORT || 3003;
const baseUrl = process.env.APP_BASE_URL;
const domain = process.env.AUTH0_DOMAIN;
const issuerBaseUrl = `https://sithila.jp.auth0.com`; // Fixed template literal
const audience = process.env.AUTH0_AUDIENCE;

if (!baseUrl || !domain) {
  throw new Error(
    "Please make sure that the file .env.local is in place and populated"
  );
}

if (!audience) {
  console.log(
    "AUTH0_AUDIENCE not set in .env.local. Shutting down API server."
  );
  process.exit(1);
}

// Middleware
app.use(morgan("dev"));
app.use(helmet());
app.use(cors({ origin: baseUrl }));

// JWT Configuration
const checkJwt = jwt({
  secret: jwksRsa.expressJwtSecret({
    cache: true,
    rateLimit: true,
    jwksRequestsPerMinute: 5,
    jwksUri: `${issuerBaseUrl}/.well-known/jwks.json`,
  }),
  audience: audience,
  issuer: `${issuerBaseUrl}/`,
  algorithms: ["RS256"],
});

// Routes
app.get("/api/shows", checkJwt, (req, res) => {
  res.send({
    msg: "Your access token was successfully validated!",
  });
});

// Server
const server = app.listen(port, () =>
  console.log(`API Server listening on port ${port}`)
);

// Shutdown handling
process.on("SIGINT", () => server.close());
