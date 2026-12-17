import ChatListItem from './ChatListItem'
import Icon from './ChatIcon'
import './ChatList.css'

function ChatList({ chats, activeId, search, onSearch, onSelect, onNewChat, searchRef }) {
  return (
    <aside className="chat-list">
      <div className="chat-list-head">
        <h2>Chats</h2>
        <button className="chat-icon-btn" onClick={onNewChat} aria-label="New chat">
          <Icon name="edit" size={22} tint="var(--primary)" />
        </button>
      </div>

      <label className="chat-search">
        <input
          ref={searchRef}
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search"
        />
        <Icon name="search" size={20} tint="var(--dark)" />
      </label>

      <div className="chat-items">
        {chats.length === 0 && <p className="chat-list-empty">No chats found</p>}

        {chats.map((chat) => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            active={chat.id === activeId}
            onClick={() => onSelect(chat)}
          />
        ))}
      </div>
    </aside>
  )
}

export default ChatList
