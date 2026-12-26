import { Bot } from '@maxhub/max-bot-api'
import { defineEventHandler, readBody } from 'h3'

export default defineEventHandler(async (event) => {
  const { phone, text } = await readBody(event) || {}

  if (!phone) {
    return { error: 'Телефон обязательный' }
  }

  const token = process.env.MAX_BOT_ACCESS_TOKEN?.trim()
  const chatId = Number(process.env.MAX_CHAT_ID)
  if (!token || !Number.isSafeInteger(chatId) || chatId === 0) {
    return {
      error: 'Сервис временно недоступен. Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.',
      details: 'Проверьте настройки уведомлений у администратора'
    }
  }

  const message = `📩 Новая заявка:
Телефон: ${phone}
Текст: ${text || '—'}`

  try {
    const bot = new Bot(token)
    const result = await bot.api.sendMessageToChat(chatId, message, {
      signal: AbortSignal.timeout(10000)
    })
    return { success: true, messageId: result.body.mid }
  } catch (error) {
    const cause = error instanceof Error ? error.cause : undefined
    const code = cause instanceof Error && 'code' in cause ? cause.code : undefined
    console.error('Ошибка отправки заявки в MAX:', error instanceof Error ? error.name : 'UnknownError', code ?? '')
    return { error: 'Не удалось отправить уведомление. Пожалуйста, попробуйте позже.' }
  }
})
