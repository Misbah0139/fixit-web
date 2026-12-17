import Avatar from './Avatar'
import './ChatListItem.css'

function ChatListItem({ chat, active, onClick }) {
  return (
    <button className={`chat-item ${active ? 'active' : ''}`} onClick={onClick}>
      <Avatar name={chat.name} avatar={chat.avatar} photo={chat.photo} size={50} />

      <span className="chat-item-text">
        <span className="chat-item-name">{chat.name}</span>
        <span className="chat-item-preview">{chat.preview || 'No messages yet'}</span>
      </span>

      <span className="chat-item-meta">
        <span className="chat-item-time">{chat.time}</span>
        {chat.unread > 0 && <span className="chat-item-badge">{chat.unread}</span>}
      </span>
    </button>
  )
}

export default ChatListItem
