import { DateTime } from 'luxon'
import { BaseModel, beforeSave, column, hasOne } from '@adonisjs/lucid/orm'
import type { HasOne } from '@adonisjs/lucid/types/relations'
import CampPricing from './camp_pricing.js'
// import { DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'

export default class User extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare fullName: string

  @column()
  declare email: string

  @column()
  declare phoneNumber: string

  @column()
  declare campPricingId: Number

  @column()
  declare category: string

  @column.dateTime({
    serialize: (value: DateTime | null) => {
      // Casts the DateTime object to an ISO 8601 string
      return value ? value.toISO() : value
    },
  })
  declare paidAt: DateTime

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  @hasOne(() => CampPricing)
  declare camp: HasOne<typeof CampPricing>

  @beforeSave()
  public static async validateEmail(user: User) {
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(user.email)) {
      throw new Error('Invalid email address')
    }
  }
}
