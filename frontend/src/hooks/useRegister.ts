import { useMutation } from "@tanstack/react-query"

import type { RegisterDto } from "../types"
import { createUser } from "@/services/api/auth.api"

export const useRegister = () => {
    return useMutation({
        mutationFn:(data: RegisterDto ) => createUser(data)
    })
}