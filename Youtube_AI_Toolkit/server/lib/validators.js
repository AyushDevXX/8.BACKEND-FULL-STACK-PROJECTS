import { validationResult, body } from "express-validator";

export const validateHandler = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}

export const registerValidator = () => [
    body("email").isEmail().withMessage("Email is invalid"),
    body("password").notEmpty().isLength({ min: 5 }).withMessage("Password must be at least 5 chars long"),
    body("name").notEmpty().isLength({ min: 2, max: 20 }).withMessage("Username is required")
];

export const loginValidator = () => [
    body("email").isEmail().withMessage("Email is invalid"),
    body("password").notEmpty().isLength({ min: 5 }).withMessage("Password must be at least 5 chars long"),
];
