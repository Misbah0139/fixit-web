import { useState, useRef, useEffect } from 'react'
import Avatar from './Avatar'
import Icon from './ChatIcon'
import './ChatHeader.css'

function ChatHeader({ chat, onViewProfile, onClear, onBlock }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open) return

    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    function handleKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey)

    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  function choose(action) {
    setOpen(false)
    action()
  }

  return (
    <header className="chat-header">
      <div className="chat-header-user">
        <Avatar name={chat.name} avatar={chat.avatar} photo={chat.photo} size={54} />

        <div>
          <h3>{chat.name}</h3>
          <p className="chat-status">
            <span className={`chat-dot ${chat.online ? 'on' : ''}`}></span>
            {chat.online ? 'Online' : 'Offline'}
          </p>
        </div>
      </div>

      <div className="chat-menu" ref={menuRef}>
        <button
          className="chat-icon-btn"
          onClick={() => setOpen(!open)}
          aria-label="Options"
        >
          <Icon name="more" size={20} tint="var(--dark)" />
        </button>

        {open && (
          <ul className="chat-dropdown">
            <li>
              <button onClick={() => choose(onViewProfile)}>View Profile</button>
            </li>
            <li>
              <button onClick={() => choose(onClear)}>Clear Chat</button>
            </li>
            <li>
              <button onClick={() => choose(onBlock)}>Block</button>
            </li>
          </ul>
        )}
      </div>
    </header>
  )
}

export default ChatHeader
