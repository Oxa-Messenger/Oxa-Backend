import mongoose from "mongoose";
import DeviceInfo from "./subModels/DeviceInfo.js";
import AccountSession from "./subModels/AccountSession.js";
import Settings from "./subModels/Settings.js";
import ReportedUser from "./subModels/ReportedUser.js";
import Contact from "./subModels/Contact.js";
import bcrypt from "bcrypt";
import config from "./../config/config.js";

const userSchema = new mongoose.Schema(
	{
		name: { type: String, trim: true },
		username: {
			type: String,
			unique: true,
			sparse: true,
			immutable: true,
			match: [/^[a-zA-Z0-9_]+$/, "Invalid username format"],
			trim: true,
			minLength: 5,
			maxLength: 20,
		},
		email: {
			type: String,
			required: true,
			unique: true,
			immutable: true,
			lowercase: true,
			match: [
				/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/,
				"Please fill a valid email address",
			],
			trim: true,
		},
		password: { type: String, required: true, minlength: 8, select: false },
		country: { type: String, default: null, trim: true },
		city: { type: String, default: null, trim: true },
		token: { type: String, default: null },
		joinedCommunities: {
			type: [mongoose.Schema.Types.ObjectId],
			ref: "Community",
			validate: [
				(val) => {
					return val.length <= 100;
				},
				"Upto 100 communities can be joined",
			],
		},
		joinedGroups: {
			type: [mongoose.Schema.Types.ObjectId],
			ref: "Group",
			validate: [
				(val) => {
					return val.length <= 200;
				},
				"Upto 200 groups can be joined",
			],
		},
		deviceInfo: DeviceInfo,
		accountSession: AccountSession,
		settings: Settings,
		reportBlacklist: ReportedUser,
		contact: [Contact],
	},
	{ collection: "users" },
);

// Middleware to hash password before saving
userSchema.pre("save", async function () {
	try {
		if (this.isModified("password")) {
			const saltRounds = parseInt(config.SALT_ROUNDS);
			this.password = await bcrypt.hash(this.password, saltRounds);
		}
	} catch (err) {
		throw err;
	}
});

// Method to compare a given password with the stored hashed password
userSchema.methods.comparePassword = async function (candidatePassword) {
	try {
		const isMatch = await bcrypt.compare(candidatePassword, this.password);
		return isMatch;
	} catch (err) {
		throw err;
	}
};

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
