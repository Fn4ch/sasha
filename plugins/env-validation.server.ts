export default defineNuxtPlugin(() => {
  if (!process.env.MAX_BOT_ACCESS_TOKEN?.trim()) {
    console.warn('Уведомления MAX недоступны: не задан MAX_BOT_ACCESS_TOKEN')
  }

  const chatId = Number(process.env.MAX_CHAT_ID)
  if (!Number.isSafeInteger(chatId) || chatId === 0) {
    console.warn('Уведомления MAX недоступны: укажите корректный числовой MAX_CHAT_ID')
  }
})