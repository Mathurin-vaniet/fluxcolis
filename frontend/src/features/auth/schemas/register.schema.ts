
import { z } from "zod";
export const registerSchema = z.object({
    firstName: z
        .string()
        .trim()
        .min(2, "Le prénom est requis"),
        
    lastName: z
        .string()
        .trim()
        .min(2, "Le nom est requis"),
       
    email: z.email("Email invalide"),

    password: z
        .string()
        .min(12, "Minimum 8 caractères")
        .max(128, "maximum 128 caractères")
        .regex(/[A-Z]/, "Une majuscule est requise")
        .regex(/[a-z]/, "Une minuscule est requise")
        .regex(/[0-9]/, "Un chiffre  est requis")
        .regex(
            /[!@#$%^&*(),.?":{}|<>]/,
            "Au moins un caractère spécial est requis"
        ),
    
    confirmPassword: z
        .string()
        .min(1, "Veuillez confirmer votre mot de passe"),
})
    .refine((data) => data.password === data.confirmPassword, {
        message: "Mot de passe non conforme",
        path: ["confirmPassword"],
    })

export type RegisterFormData = z.infer<typeof registerSchema>;
