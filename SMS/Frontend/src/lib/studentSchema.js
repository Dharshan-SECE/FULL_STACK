import { z } from "zod";

const clean = (text) => text.replace(/[<>]/g, "");

export const studentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(4, "Minimum character is 4")
    .max(20, "Maximum character is 20")
    .regex(/^[A-Za-z ]+$/, "Invalid Name")
    .transform(clean),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter valid email"),

  age: z
    .coerce.number()
    .min(18, "Minimum age should be 18!")
    .max(50, "Maximum age should not be more than 50!"),

   department: z.enum(["CSE", "IT", "ECE", "CSBS"], {
    message: "Please select a course",
  }),
});

export default studentSchema;