import axios from 'axios'
import { EmailAdapter, SendEmailOptions } from 'payload'

const resendAdapter = (): EmailAdapter => {
  const adapter = () => ({
    name: 'resend',
    defaultFromName: process.env.RESEND_SENDER_NAME as string,
    defaultFromAddress: process.env.RESEND_SENDER_EMAIL as string,

    sendEmail: async (message: SendEmailOptions): Promise<unknown> => {
      if (process.env.RESEND_EMAIL_ACTIVE !== 'true') {
        console.log('[FAKE EMAIL]', message)
        return
      }

      console.log('Sending via Resend:', message)

      try {
        const res = await axios({
          method: 'post',
          url: 'https://api.resend.com/emails',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          data: {
            from: `${process.env.RESEND_SENDER_NAME} <${process.env.RESEND_SENDER_EMAIL}>`,
            to: Array.isArray(message.to) ? message.to : [message.to],
            subject: message.subject,
            html: message.html,
          },
        })

        return res.data
      } catch (error) {
        console.error('Error sending email via Resend:', error)
      }
    },
  })

  return adapter
}

export default resendAdapter
