import { BaseSeeder } from '@adonisjs/lucid/seeders'
import CampPricing from '#models/camp_pricing'
import { DateTime } from 'luxon'

export default class CampPricingSeeder extends BaseSeeder {
  async run() {
    // Define your early bird period
    const earlyBirdStartDate = DateTime.fromISO('2025-09-01T00:00:00')
    const earlyBirdEndDate = DateTime.fromISO('2025-10-15T23:59:59')

    await CampPricing.createMany([
      {
        id: 1,
        category: 'kiddies',
        earlyBirdPrice: 4000,
        earlyBirdStartDate: earlyBirdStartDate,
        campSitePrice: 5000,
        earlyBirdEndDate: earlyBirdEndDate,
      },
      {
        id: 2,
        category: 'secondary',
        earlyBirdPrice: 5000,
        campSitePrice: 6000,
        earlyBirdStartDate: earlyBirdStartDate,
        earlyBirdEndDate: earlyBirdEndDate,
      },
      {
        id: 3,
        category: 'others',
        campSitePrice: 7000,
        earlyBirdPrice: 6000,
        earlyBirdStartDate: earlyBirdStartDate,
        earlyBirdEndDate: earlyBirdEndDate,
      },
    ])
  }
}
