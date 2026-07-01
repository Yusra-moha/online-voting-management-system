import { Check, LockKeyhole, Vote } from 'lucide-react'

export default function BallotIllustration({ compact = false }) {
  return (
    <div className={`ballot-scene ${compact ? 'ballot-scene-compact' : ''}`} aria-hidden="true">
      <div className="ballot-orbit orbit-one" />
      <div className="ballot-orbit orbit-two" />
      <div className="ballot-platform">
        <div className="ballot-platform-glow" />
        <div className="ballot-box">
          <div className="ballot-box-top"><span /></div>
          <div className="ballot-box-front">
            <Vote size={38} strokeWidth={1.7} />
            <span>SECURE</span>
          </div>
          <div className="ballot-paper"><Check size={22} /></div>
        </div>
      </div>
      <div className="floating-chip chip-left"><LockKeyhole size={15} /> Encrypted</div>
      <div className="floating-chip chip-right"><Check size={15} /> Verified</div>
    </div>
  )
}
