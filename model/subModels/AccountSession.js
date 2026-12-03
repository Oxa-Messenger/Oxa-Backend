import mongoose from "mongoose";

const accountSessionSchema = new mongoose.Schema(
	{
		deviceId: { type: String, required: true },
		lastActive: { type: Date, default: Date.now },
	},
	{
		_id: false,
	},
);

export default accountSessionSchema;
