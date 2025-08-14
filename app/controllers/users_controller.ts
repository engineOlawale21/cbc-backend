import CampPricing from '#models/camp_pricing'
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import { createUserValidator } from '#validators/create_user'

export default class UsersController {
  /**
   * Handle form submission to create a new user
   */
  async store({ request, response }: HttpContext) {
    const data = request.all()
    const payload = await createUserValidator.validate(data)
    return response.created(payload)
    // Optional: You can also use a validator for more robust validation.
    // For this example, we'll assume the data is valid.
    // try {
    //   const campPricing = await CampPricing.findOrFail(data.campPricingId)

    //   const now = DateTime.local()
    //   const isEarlyBirdPeriod =
    //     now >= campPricing.earlyBirdStartDate && now <= campPricing.earlyBirdEndDate

    //   const price = isEarlyBirdPeriod ? campPricing.earlyBirdPrice : campPricing.campSitePrice

    //   // 📝 At this point, you would typically process a payment for the `price`
    //   // For this example, we'll just create the user.

    //   const user = await User.create({
    //     fullName: data.fullName,
    //     phoneNumber: data.phoneNumber,
    //     email: data.email,
    //     category: data.category,
    //     campPricingId: data.campPricingId,
    //   })

    //   return response.created({
    //     user,
    //     price,
    //     earlyBirdApplied: isEarlyBirdPeriod,
    //     category: campPricing.category,
    //   })
    // } catch (error) {
    //   if (error.code === 'E_ROW_NOT_FOUND') {
    //     return response.notFound({ message: 'Camp pricing tier not found' })
    //   }
    //   return response.badRequest({ message: 'User creation failed', error: error.message })
    // }
  }
}
