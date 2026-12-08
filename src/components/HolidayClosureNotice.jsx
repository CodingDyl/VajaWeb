import { useEffect, useState } from 'react'
import { Modal } from '@mantine/core'

const DISMISSAL_KEY = 'vaja-holiday-2026-dismissed'
// Announce ahead of the closure; keep the final supplied day inclusive (SAST).
const NOTICE_START = Date.parse('2026-12-08T00:00:00+02:00')
const NOTICE_END = Date.parse('2027-01-12T00:00:00+02:00')

export default function HolidayClosureNotice() {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    let dismissed = false
    try {
      dismissed = window.sessionStorage.getItem(DISMISSAL_KEY) === 'true'
    } catch {
      // The notice still works when browser storage is unavailable.
    }

    const updateVisibility = () => {
      const now = Date.now()
      setOpened(!dismissed && now >= NOTICE_START && now < NOTICE_END)
    }

    updateVisibility()
    // Recheck long-lived tabs when visitors return to them.
    document.addEventListener('visibilitychange', updateVisibility)
    const interval = window.setInterval(updateVisibility, 60_000)
    return () => {
      document.removeEventListener('visibilitychange', updateVisibility)
      window.clearInterval(interval)
    }
  }, [])

  const [dismissed, setDismissed] = useState(false)

  const dismissNotice = () => {
    setDismissed(true)
    setOpened(false)
    try {
      window.sessionStorage.setItem(DISMISSAL_KEY, 'true')
    } catch {
      // In-memory dismissal remains available for this visit.
    }
  }

  return (
    <Modal
      opened={opened && !dismissed}
      onClose={dismissNotice}
      title="Holiday closure"
      centered
      size={480}
      radius="lg"
      padding="xl"
      zIndex={1000}
      aria-describedby="holiday-closure-description"
      closeButtonProps={{ 'aria-label': 'Close holiday notice', size: 'xl' }}
      overlayProps={{ backgroundOpacity: 0.45 }}
      transitionProps={{ duration: 0 }}
      styles={{
        content: { backgroundColor: '#F5F2ED', borderTop: '6px solid #A4B792' },
        header: { backgroundColor: '#F5F2ED' },
        title: { fontFamily: 'Libre Baskerville, serif', fontSize: '1.4rem', color: '#4D443D', fontWeight: 700 },
        close: { color: '#4D443D' },
      }}
    >
      <div className="font-libre-baskerville text-[#4D443D]">
        <div id="holiday-closure-description">
          <p className="text-sm leading-7">
            A little time to rest and recharge. Vaja will be closed for the holiday period:
          </p>
          <div className="my-6 rounded-xl border border-secondary/30 bg-white/50 px-4 py-5 text-center">
            <p className="text-base font-bold leading-7 sm:text-lg">
              <time dateTime="2026-12-11">11 December 2026</time>
              <span className="block text-sm font-normal leading-8">to</span>
              <time dateTime="2027-01-11">11 January 2027</time>
            </p>
          </div>
          <p className="text-sm leading-7">
            Thank you for your support. Wishing you a peaceful holiday season
            and a wonderful new year.
          </p>
        </div>
        <button
          type="button"
          data-autofocus
          onClick={dismissNotice}
          className="mt-6 min-h-12 w-full rounded-full bg-accent px-6 py-3 text-sm font-bold text-[#263322] hover:bg-[#95AA80] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4D443D]"
        >
          Continue browsing
        </button>
      </div>
    </Modal>
  )
}
