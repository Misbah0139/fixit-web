import { seedChats } from '../data/chats'

const CHATS_KEY = 'chats'
const BLOCKED_KEY = 'blockedChats'

function read(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    const data = saved ? JSON.parse(saved) : fallback
    return Array.isArray(data) ? data : fallback
  } catch {
    return fallback
  }
}

export function loadChats() {
  return read(CHATS_KEY, seedChats)
}

export function saveChats(chats) {
  localStorage.setItem(CHATS_KEY, JSON.stringify(chats))
}

export function loadBlocked() {
  return read(BLOCKED_KEY, [])
}

export function saveBlocked(list) {
  localStorage.setItem(BLOCKED_KEY, JSON.stringify(list))
}

export function formatTime(date) {
  const hours = date.getHours()
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const period = hours >= 12 ? 'PM' : 'AM'
  return `${hours % 12 || 12}:${minutes}${period}`
}

export function openChatWith(contact) {
  const chats = loadChats()
  const existing = chats.find((chat) => chat.contractorId === contact.id)

  if (existing) return existing.id

  const chat = {
    id: `contractor-${contact.id}`,
    contractorId: contact.id,
    name: contact.name,
    photo: contact.photo || '',
    avatar: '',
    online: contact.online !== false,
    unread: 0,
    time: '',
    preview: '',
    messages: [],
  }

  saveChats([chat, ...chats])
  return chat.id
}
