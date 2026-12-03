import mongoose from "mongoose";

const deviceInfoSchema = new mongoose.Schema(
	{
		model: { type: String, required: true },
		isRooted: { type: Boolean, default: false },
		isEmulator: { type: Boolean, default: false },
	},
	{
		_id: false,
	},
);

export default deviceInfoSchema;
