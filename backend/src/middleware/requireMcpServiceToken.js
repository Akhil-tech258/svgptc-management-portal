const crypto = require("node:crypto");

function requireMcpServiceToken(req, res, next) {
  const expectedToken = process.env.MCP_STATS_TOKEN;

  if (!expectedToken) {
    return res.status(503).json({
      success: false,
      error: "MCP authentication is not configured."
    });
  }

  const authHeader = req.headers.authorization || "";

  const suppliedToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : "";

  const expected = Buffer.from(expectedToken);
  const supplied = Buffer.from(suppliedToken);

  const valid =
    expected.length === supplied.length &&
    crypto.timingSafeEqual(expected, supplied);

  if (!valid) {
    return res.status(401).json({
      success: false,
      error: "Invalid or missing service token."
    });
  }

  next();
}

module.exports = requireMcpServiceToken;
