import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import ChatList from '../components/ChatList'
import ChatWindow from '../components/ChatWindow'
import BlockModal from '../components/BlockModal'
import { DEFAULT_CHAT_ID, FALLBACK_PROFILE_ID } from '../data/chats'
import {
  loadChats,
  saveChats,
  loadBlocked,
  saveBlocked,
  formatTime,
} from '../utils/chatStore'
import './Chats.css'

function Chats() {
  const { id } = useParams()
  const navigate = useNavigate()
  const searchRef = useRef(null)
  const [chats, setChats] = useState(loadChats)
  const [search, setSearch] = useState('')
  const [blockOpen, setBlockOpen] = useState(false)

  useEffect(() => {
    saveChats(chats)
  }, [chats])

  useEffect(() => {
    if (!id) return

    setChats((prev) =>
      prev.some((chat) => chat.id === id && chat.unread > 0)
        ? prev.map((chat) => (chat.id === id ? { ...chat, unread: 0 } : chat))
        : prev
    )
  }, [id])

  const active =
    chats.find((chat) => chat.id === (id || DEFAULT_CHAT_ID)) || chats[0]

  const visibleChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search.trim().toLowerCase())
  )

  function handleSelect(chat) {
    navigate(`/chats/${chat.id}`)
  }

  function handleNewChat() {
    setSearch('')
    searchRef.current.focus()
  }

  function handleSend(text) {
    const message = {
      id: `m-${Date.now()}`,
      from: 'me',
      text,
      time: formatTime(new Date()),
      day: 'Today',
    }

    setChats((prev) => {
      const updated = prev.map((chat) =>
        chat.id === active.id
          ? { ...chat, messages: [...chat.messages, message], preview: text, time: 'now' }
          : chat
      )
      const current = updated.find((chat) => chat.id === active.id)
      return [current, ...updated.filter((chat) => chat.id !== active.id)]
    })
  }

  function handleClear() {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === active.id
          ? { ...chat, messages: [], preview: '', time: '' }
          : chat
      )
    )
  }

  function handleViewProfile() {
    const profileId =
      active.contractorId !== undefined ? active.contractorId : FALLBACK_PROFILE_ID
    navigate(`/contractors/${profileId}`)
  }

  function handleBlock() {
    saveBlocked([...loadBlocked(), active])
    setChats((prev) => prev.filter((chat) => chat.id !== active.id))
    setBlockOpen(false)
    navigate('/chats')
  }

  return (
    <AppLayout title="Chats" hideTopbar>
      <div className="chats">
        <ChatList
          chats={visibleChats}
          activeId={active ? active.id : null}
          search={search}
          onSearch={setSearch}
          onSelect={handleSelect}
          onNewChat={handleNewChat}
          searchRef={searchRef}
        />

        {active ? (
          <ChatWindow
            chat={active}
            onSend={handleSend}
            onViewProfile={handleViewProfile}
            onClear={handleClear}
            onBlock={() => setBlockOpen(true)}
          />
        ) : (
          <div className="chats-empty">
            <p>No chats yet</p>
          </div>
        )}
      </div>

      {blockOpen && (
        <BlockModal
          onCancel={() => setBlockOpen(false)}
          onConfirm={handleBlock}
        />
      )}
    </AppLayout>
  )
}

export default Chats
