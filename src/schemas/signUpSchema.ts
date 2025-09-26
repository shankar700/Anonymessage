import { z } from "zod";

export const userNameValidation = z
  .string()
  .min(3, "Username must be atleast 3 characters")
  .max(25, "Name cannot be longer than 25 characters")
  .regex(
    /(?!.*[\.\-\_]{2,})^[a-zA-Z0-9\.\-\_]{3,24}$/,
    "No special characters in username"
  );

export const signUpSchema = z.object({
  username: userNameValidation,
  email: z.email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(8, { message: "password should be minimum 6 characters" }),
});
