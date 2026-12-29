import * as zod from 'zod'

// Login only checks that the fields are filled: the password rules belong to
// sign up. A stricter rule here would lock out accounts whose password was
// valid when they signed up.
export const loginSchema = zod.object({
    email: zod.string().nonempty('This field is required').email('Invalid email'),
    password: zod.string().nonempty('This field is required'),
})
