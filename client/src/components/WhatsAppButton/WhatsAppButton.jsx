import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from '../../config.js'
import './WhatsAppButton.css'

const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export default function WhatsAppButton() {
  if (!WHATSAPP_NUMBER) return null

  return (
    <a className="whatsapp" href={href} target="_blank" rel="noopener noreferrer">
      <span aria-hidden="true">💬</span>
      <span className="whatsapp__text">Chat on WhatsApp</span>
    </a>
  )
}
