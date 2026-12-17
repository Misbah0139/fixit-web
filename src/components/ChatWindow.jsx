import { useRef, useEffect } from 'react'
import ChatHeader from './ChatHeader'
import MessageBubble from './MessageBubble'
import MessageInput from './MessageInput'
import './ChatWindow.css'

function ChatWindow({ chat, onSend, onViewProfile, onClear, onBlock }) {
  const listRef = useRef(null)
  const count = chat.messages.length

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [chat.id, count])

  return (
    <section className="chat-window">
      <ChatHeader
        chat={chat}
        onViewProfile={onViewProfile}
        onClear={onClear}
        onBlock={onBlock}
      />

      <div className="chat-messages" ref={listRef}>
        {count === 0 && (
          <p className="chat-no-messages">No messages yet. Say hello!</p>
        )}

        {chat.messages.map((message, index) => {
          const newDay = index === 0 || chat.messages[index - 1].day !== message.day

          return (
            <div className="chat-group" key={message.id}>
              {newDay && (
                <div className="chat-day">
                  <span>{message.day}</span>
                </div>
              )}
              <MessageBubble message={message} />
            </div>
          )
        })}
      </div>

      <MessageInput key={chat.id} onSend={onSend} />
    </section>
  )
}

export default ChatWindow
