import { useEffect } from 'react'
import Icon from './ChatIcon'
import './BlockModal.css'

function BlockModal({ onCancel, onConfirm }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onCancel()
    }

    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onCancel])

  return (
    <div className="block-back" onClick={onCancel}>
      <div className="block-modal" onClick={(e) => e.stopPropagation()}>
        <button className="block-close" onClick={onCancel} aria-label="Close">
          <Icon name="close" size={16} tint="var(--dark)" />
        </button>

        <Icon name="block-user" size={80} />

        <h2>Block User?</h2>
        <p>Are you sure you want to block this user?</p>

        <div className="block-actions">
          <button className="block-cancel" onClick={onCancel}>
            Cancel
          </button>
          <button className="block-confirm" onClick={onConfirm}>
            Block
          </button>
        </div>
      </div>
    </div>
  )
}

export default BlockModal
