import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Supply Marg — daily deliveries, billed and tracked in one app'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, color: '#fff', background: 'linear-gradient(135deg, #04295a, #021a3b 60%, #c44708)' }}>
        <div style={{ fontSize: 44, color: '#f8a372' }}>Supply Marg</div>
        <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.15, marginTop: 24 }}>Daily deliveries, billed and tracked in one app.</div>
        <div style={{ fontSize: 34, marginTop: 36, opacity: 0.8 }}>by iTechpanel LLP</div>
      </div>
    ),
    size,
  )
}
