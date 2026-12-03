import { body } from "express-validator";

export const signupValidator = [
	body("email").isEmail().toLowerCase().notEmpty(),
	body("password")
		.isString()
		.isLength({ min: 8 })
		.notEmpty()
		.matches(/^[\x20-\x7E]+$/),
	body("password")
		.isString()
		.isLength({ min: 8 })
		.notEmpty()
		.matches(/^[\x20-\x7E]+$/),
	body("username").optional().isString().isLength({ min: 5, max: 20 }),
];

export const loginValidator = [
	body("identifier").isString().notEmpty(),
	body("password")
		.isString()
		.isLength({ min: 8 })
		.notEmpty()
		.matches(/^[\x20-\x7E]+$/),
	body("password")
		.isString()
		.isLength({ min: 8 })
		.notEmpty()
		.matches(/^[\x20-\x7E]+$/),
];

export const forgotPasswordValidator = [
	body("email").isEmail().toLowerCase().notEmpty(),
];

export const resetPasswordValidator = [
	body("resetPin").isNumeric().isLength({ min: 5, max: 5 }).notEmpty(),
	body("password")
		.isString()
		.isLength({ min: 8 })
		.notEmpty()
		.matches(/^[\x20-\x7E]+$/),
	body("password")
		.isString()
		.isLength({ min: 8 })
		.notEmpty()
		.matches(/^[\x20-\x7E]+$/),
];
