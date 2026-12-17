import { useState, useRef } from 'react'
import Icon from './ChatIcon'
import './MessageInput.css'

const emojis = ['😀', '😂', '😊', '😍', '😉', '😎', '🤔', '😢', '😡', '👍', '👏', '🙏', '🔥', '🎉', '❤️', '✅', '👌', '🙌', '💪', '😅', '🤝', '👋', '⭐', '💯']

function MessageInput({ onSend }) {
  const [text, setText] = useState('')
  const [emojiOpen, setEmojiOpen] = useState(false)
  const inputRef = useRef(null)

  function submit() {
    const clean = text.trim()
    if (!clean) return

    onSend(clean)
    setText('')
    setEmojiOpen(false)
    inputRef.current.focus()
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }

  function addEmoji(emoji) {
    setText(text + emoji)
    inputRef.current.focus()
  }

  return (
    <div className="chat-input-area">
      {emojiOpen && (
        <div className="chat-emoji-panel">
          {emojis.map((emoji) => (
            <button key={emoji} onClick={() => addEmoji(emoji)}>
              {emoji}
            </button>
          ))}
        </div>
      )}

      <div className="chat-input-bar">
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
        />

        <button
          className="chat-emoji-btn"
          onClick={() => setEmojiOpen(!emojiOpen)}
          aria-label="Emoji"
        >
          <Icon name="emoji" size={22} tint="var(--dark)" />
        </button>

        <button className="chat-send-btn" onClick={submit} aria-label="Send">
          <Icon name="send" size={20} tint="var(--white)" />
        </button>
      </div>
    </div>
  )
}

export default MessageInput
