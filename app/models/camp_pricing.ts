import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class CampPricing extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare category: string

  @column()
  declare campSitePrice: Number

  @column()
  declare earlyBirdPrice: Number

  @column.dateTime({
    serialize: (value: DateTime | null) => {
      // Casts the DateTime object to an ISO 8601 string
      return value ? value.toISO() : value
    },
  })
  declare earlyBirdStartDate: DateTime // Corrected type

  @column.dateTime({
    serialize: (value: DateTime | null) => {
      // Casts the DateTime object to an ISO 8601 string
      return value ? value.toISO() : value
    },
  })
  declare earlyBirdEndDate: DateTime // Added serialize hook

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
