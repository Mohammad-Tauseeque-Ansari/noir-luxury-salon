export const environment = {
  production: false,
  notifications: {
    /** Get free key at https://web3forms.com — sends instant email to salon on booking */
    web3formsAccessKey: '',
    /** Optional backend URL for MSG91 SMS / WhatsApp Business API (see BOOKING_SETUP.md) */
    webhookUrl: '',
    /** Salon email for Web3Forms notifications */
    salonEmail: 'hello@noirtheluxurysalon.com',
  },
};
