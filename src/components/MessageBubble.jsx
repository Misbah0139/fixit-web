import Icon from './ChatIcon'
import './MessageBubble.css'

function MessageBubble({ message }) {
  const mine = message.from === 'me'

  return (
    <div className={`chat-row ${mine ? 'mine' : 'theirs'}`}>
      <div className="chat-bubble">
        <span className="chat-text">{message.text}</span>
        <span className="chat-meta">
          {mine && <Icon name="check-double" size={12} tint="var(--online)" />}
          {message.time}
        </span>
      </div>
    </div>
  )
}

export default MessageBubble
