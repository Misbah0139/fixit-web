const KEY = 'accounts'

function read(key) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export function cleanContact(method, contact) {
  const text = String(contact || '')
  return method === 'email' ? text.trim().toLowerCase() : text.replace(/\D/g, '')
}

export function loadAccounts() {
  const list = read(KEY)
  const accounts = Array.isArray(list) ? list : []
  const legacy = read('account')

  if (legacy && legacy.method && legacy.contact) {
    const exists = accounts.some(
      (a) =>
        a.method === legacy.method &&
        cleanContact(a.method, a.contact) === cleanContact(legacy.method, legacy.contact)
    )
    if (!exists) accounts.push(legacy)
  }

  return accounts
}

export function findAccount(method, contact) {
  const wanted = cleanContact(method, contact)

  return loadAccounts().find(
    (a) => a.method === method && cleanContact(a.method, a.contact) === wanted
  )
}

export function saveAccount(account) {
  const others = loadAccounts().filter(
    (a) =>
      !(
        a.method === account.method &&
        cleanContact(a.method, a.contact) === cleanContact(account.method, account.contact)
      )
  )

  localStorage.setItem(KEY, JSON.stringify([...others, account]))
}
