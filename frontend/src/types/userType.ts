export interface UserType {
    user: {
        firstName: string;
        lastName: string;
        email: string;
        role:  "ADMIN" | "EMPLOYEE";
    }
}