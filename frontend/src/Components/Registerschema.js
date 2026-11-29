import z from "zod";

export const Registerschema = z.object({
    name: z.string().min(3, "Name must contain 3 letters"),
    email: z.string().email("Enter a valid email"),
    mobile: z.string().min(10, "Mobile number must contain 10 digits"),
    password: z.string().min(8, "Password must contain 8 characters"),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
})
