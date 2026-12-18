import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from '../../config.js'
import './WhatsAppButton.css'

const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export default function WhatsAppButton() {
  if (!WHATSAPP_NUMBER) return null

  return (
    <a
      className="whatsapp"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg className="whatsapp__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z" />
        <circle className="whatsapp__dot" cx="8" cy="12" r="1.3" />
        <circle className="whatsapp__dot" cx="12" cy="12" r="1.3" />
        <circle className="whatsapp__dot" cx="16" cy="12" r="1.3" />
      </svg>
      <span className="whatsapp__text">Chat on WhatsApp</span>
    </a>
  )
}
