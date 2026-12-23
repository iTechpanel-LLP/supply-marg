export function PhoneFrame({ src, alt, className = '', eager = false, style }) {
  return (
    <div style={style} className={`rounded-[2rem] border border-white/15 bg-neutral-950 p-1.5 shadow-2xl shadow-black/30 ${className}`}>
      <img
        src={src}
        alt={alt ? `Supply Marg app: ${alt}` : ''}
        width={540}
        height={1144}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        className="block h-auto w-full rounded-[1.65rem] bg-white"
      />
    </div>
  )
}
