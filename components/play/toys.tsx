import type { TaskId } from './shift-flow'

/* Vier Gegenstände, die man L.U.K.A.S. geben kann. Gezeichnet statt geladen. */
export function Toy({ id }: { id: TaskId }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false">
      {id === 'mail' && <g transform="rotate(-7 48 48)">
        <rect x="8" y="20" width="80" height="58" rx="11" fill="#ff6a3d" />
        <path d="M8 66 36 47h24l28 19v1a11 11 0 0 1-11 11H19A11 11 0 0 1 8 67Z" fill="#e24e24" />
        <path d="M9 27a11 11 0 0 1 10-7h58a11 11 0 0 1 10 7L55 53a12 12 0 0 1-14 0Z" fill="#ffd9c9" />
        <circle cx="75" cy="24" r="13" fill="#12180f" /><path d="M72.5 19.5 76 17.6v12.6" stroke="#c9f158" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>}
      {id === 'offers' && <>
        <g transform="rotate(-11 40 50)"><rect x="12" y="14" width="48" height="66" rx="8" fill="#ffd34f" /><path d="M21 28h22M21 38h30M21 48h16" stroke="#8a6500" strokeWidth="4.4" strokeLinecap="round" /><path d="M21 66h12" stroke="#12180f" strokeWidth="6" strokeLinecap="round" /></g>
        <g transform="rotate(8 62 52)"><rect x="38" y="20" width="48" height="66" rx="8" fill="#fff" /><path d="M47 34h26M47 44h18M47 54h28" stroke="#b9c2a6" strokeWidth="4.4" strokeLinecap="round" /><path d="M62 72h15" stroke="#12180f" strokeWidth="6" strokeLinecap="round" /></g>
      </>}
      {id === 'call' && <g transform="rotate(-18 48 48)">
        <path d="M15 31c0-9 6-15 14-15 6 0 9 4 9 10v9c0 5-3 8-8 8 3 9 9 15 18 18 0-5 3-8 8-8h9c6 0 10 3 10 9 0 8-6 14-15 14C35 76 15 56 15 31Z" transform="rotate(-8 48 48)" fill="#7c5cff" />
        <path d="M22 30c1-5 4-7 7-7" stroke="#d6ccff" strokeWidth="4" strokeLinecap="round" />
        <path d="M58 32a15 15 0 0 1 9 12M61 18a29 29 0 0 1 20 25" stroke="#12180f" strokeWidth="5" strokeLinecap="round" />
      </g>}
      {id === 'post' && <g transform="rotate(7 48 48)">
        <rect x="14" y="8" width="68" height="80" rx="9" fill="#fff" />
        <rect x="21" y="15" width="54" height="50" rx="5" fill="#9ad7ff" />
        <path d="M21 57h54v3a5 5 0 0 1-5 5H26a5 5 0 0 1-5-5Z" fill="#3f9b5a" />
        <path d="M31 37h34v23H31Z" fill="#fff4dc" /><path d="M28 30h40l3 9H25Z" fill="#ff6fa8" /><path d="M38 30h8l-1 9h-9ZM54 30h8l2 9h-9Z" fill="#fff" />
        <path d="M43 46h10v14H43Z" fill="#12180f" /><path d="M36 76h24" stroke="#cdd3c0" strokeWidth="4.6" strokeLinecap="round" />
      </g>}
    </svg>
  )
}
