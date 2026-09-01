import { useEffect, useRef, useState } from 'react'
import { CloseIcon, MessageIcon } from './Icons'
import { business, services } from '../data/site'

const quickQuestions = [
  { label: 'What do you print?', key: 'services' },
  { label: 'How do I get a quote?', key: 'quote' },
  { label: 'Where are you located?', key: 'location' },
  { label: 'What are your hours?', key: 'hours' },
  { label: 'How fast can you print?', key: 'turnaround' },
  { label: 'Can you print custom designs?', key: 'custom' },
  { label: 'What do I need to send?', key: 'files' },
  { label: 'Do you deliver?', key: 'delivery' },
]

const answers = {
  services: {
    text: `We print ${services.slice(0, 4).map(({ title }) => title.toLowerCase()).join(', ')}, and more. Tell us what you have in mind and we will guide you.`,
  },
  quote: {
    text: `Tell us the product, quantity and preferred deadline. Call us on ${business.phonePrimary.display} or email ${business.email.display} for a quick quote.`,
  },
  location: {
    text: `We are at ${business.address}. You can use the Google Maps button in the location section below for directions from your area.`,
  },
  hours: {
    text: 'We are open Monday to Saturday, from 10:00 am to 6:00 pm.',
  },
  turnaround: {
    text: 'Turnaround depends on the product and quantity. Share your deadline with us and we will suggest the quickest available option.',
  },
  custom: {
    text: 'Yes. We can print your logo, artwork, name or custom design on T-shirts, mugs, pens, stickers and more.',
  },
  files: {
    text: 'You can share a clear PDF, PNG, JPG, AI or CorelDRAW file. If you are unsure, send what you have and our team will check it.',
  },
  delivery: {
    text: 'Delivery options depend on your order size and location in Mumbai. Tell us your area and deadline so we can confirm availability.',
  },
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I can help you find the right printing service.' },
  ])
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages])

  const selectQuestion = (key) => {
    const answer = answers[key]
    const question = quickQuestions.find((item) => item.key === key)
    setMessages((current) => [
      ...current,
      { from: 'user', text: question.label },
      { from: 'bot', text: answer.text },
    ])
  }

  return (
    <aside className="chatbot fixed bottom-20 right-5 z-40 sm:bottom-24 sm:right-7" aria-label="Perfect Prints assistant">
      {open && (
        <div className="chatbot-panel mb-3 flex w-[min(360px,calc(100vw-1rem))] flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_18px_60px_rgba(20,21,43,0.2)] ring-1 ring-black/5">
          <div className="gradient-bg flex items-start justify-between gap-4 px-5 py-5 text-white">
            <div>
              <p className="font-display text-[19px] font-bold">Print assistant</p>
              <p className="mt-0.5 text-[13px] text-white/75">Quick answers from Perfect Prints</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid h-8 w-8 place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[360px] space-y-3 overflow-y-auto bg-[#fbfaff] px-4 py-5" aria-live="polite">
            {messages.map(({ from, text }, index) => (
              <div key={`${from}-${index}`} className={from === 'user' ? 'flex justify-end' : ''}>
                <div className={`max-w-[95%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${from === 'user' ? 'rounded-br-sm bg-purple-brand text-white' : 'rounded-bl-sm bg-white text-textdark shadow-sm ring-1 ring-black/5'}`}>
                  {text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} aria-hidden="true" />
          </div>

          <div className="border-t border-gray-100 bg-white px-4 py-4">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-textmuted">Choose a question</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map(({ label, key }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectQuestion(key)}
                  className="rounded-full border border-purple-brand/25 px-4 py-2.5 text-left text-[12px] font-medium text-purple-brand transition-colors hover:bg-purple-brand hover:text-white active:scale-95 min-h-[36px]"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-label={open ? 'Close print assistant' : 'Open print assistant'}
        className="chatbot-trigger group relative ml-auto flex h-14 items-center gap-2 rounded-full bg-purple-brand px-5 text-white shadow-[0_10px_26px_rgba(108,78,227,0.4)] transition-transform duration-200 hover:-translate-y-1 hover:bg-purple-dark"
      >
        {open ? <CloseIcon className="h-6 w-6" /> : <MessageIcon className="h-6 w-6" />}
        <span className="font-display text-[14px] font-bold">{open ? 'Close' : 'Ask us'}</span>
        {!open && <span className="chatbot-ping absolute inset-0 -z-10 rounded-full bg-purple-brand" aria-hidden="true" />}
      </button>
    </aside>
  )
}