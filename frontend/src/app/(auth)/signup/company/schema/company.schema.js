
import * as zod from 'zod'

export const companySchema = zod.object({
    companyName: zod.string()
        .nonempty('This field is required')
        .min(3, 'Invalid name'),

    email: zod.string()
        .nonempty('This field is required')
        .email('Invalid email'),

   description: zod.string()
        .nonempty('This field is required')
        .max(300 ,'Description must be shorter than or equal to 300 characters'),

 address: zod.string()
        .nonempty('This field is required')
    ,
    password: zod.string()
        .nonempty('This field is required')
        .regex(
            /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
            'At least 8 characters, with an uppercase letter, a lowercase letter and a number'
        ),

    confirmPassword: zod.string()
        .nonempty('This field is required'),

}).refine(
    (data) => data.password === data.confirmPassword,
    {
        message: "The passwords don't match",
        path: ['confirmPassword']
    }
)
