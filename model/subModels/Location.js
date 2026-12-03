import mongoose from "mongoose";

const locationSchema = new mongoose.Schema(
	{
		country: { type: String, default: null },
		city: { type: String, default: null },
	},
	{ _id: false },
);

export default locationSchema;
