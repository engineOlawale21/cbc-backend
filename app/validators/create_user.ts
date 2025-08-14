// app/Validators/CreateUserValidator.ts (recommended)
import vine from '@vinejs/vine'

export const createUserValidator = vine.compile(
  vine.object({
    full_name: vine.string().trim(),
    phone_number: vine.string().mobile(),
    email: vine.string().email(),
    camp_pricing_id: vine.number().positive(),
    category: vine.string().trim(),
  })
)
