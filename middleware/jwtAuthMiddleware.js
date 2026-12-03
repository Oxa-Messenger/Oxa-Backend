import jwt from "jsonwebtoken";
import User from "./../model/User.js";
import config from "../config/config.js";

// Middleware to protect routes
const JWT_REGEX = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

async function authmiddleware(req, res, next) {
	const authHeader = req.headers.authorization;

	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		return res.status(401).json({ error: "Authorization token required" });
	}

	const rawToken = authHeader.slice(7);
	if (rawToken !== rawToken.trim() || !JWT_REGEX.test(rawToken)) {
		return res.status(401).json({ error: "Invalid token format" });
	}

	const token = rawToken;

	try {
		const decoded = jwt.verify(token, config.JWT_SECRET);

		const user = await User.findOne({ _id: decoded.id });

		if (!user || user.token !== token) {
			return res.status(401).json({ error: "Unauthorized" });
		}

		req.user = user;
		return next();
	} catch (error) {
		if (
			error.name === "JsonWebTokenError" ||
			error.name === "TokenExpiredError" ||
			error.name === "NotBeforeError"
		) {
			return res.status(401).json({ error: "Invalid or expired token" });
		}

		console.error("Auth middleware error:", error);
		return res.status(500).json({ error: "Internal server error" });
	}
}

const generateToken = (userData) => {
	return jwt.sign(userData, config.JWT_SECRET);
};

function jwtAuthSocket(socket, next) {
	try {
		const token = socket.handshake.auth?.token;
		if (!token) return next(new Error("No token"));

		const decoded = jwt.verify(token, config.JWT_SECRET);
		socket.data.userId = decoded.id;
		next();
	} catch (err) {
		next(new Error("Auth failed"));
	}
}

export { authmiddleware, generateToken, jwtAuthSocket };
