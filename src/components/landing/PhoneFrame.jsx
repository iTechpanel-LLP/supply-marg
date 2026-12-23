import Image from 'next/image'
import { PHONE_SIZES } from '@/lib/screens'

export function PhoneFrame({ src, alt, className = '', eager = false, main = false, style }) {
  return (
    <div style={style} className={`rounded-[2rem] border border-white/15 bg-neutral-950 p-1.5 shadow-2xl shadow-black/30 ${className}`}>
      <Image
        src={src}
        alt={alt ? `Supply Marg app: ${alt}` : ''}
        width={540}
        height={1144}
        sizes={PHONE_SIZES}
        fetchPriority={main ? 'high' : undefined}
        loading={eager ? 'eager' : 'lazy'}
        className="block h-auto w-full rounded-[1.65rem] bg-white"
      />
    </div>
  )
}
