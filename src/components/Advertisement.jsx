import { useState } from 'react'
import qrCodeUrl from '../assets/images/qr-code.jpg'

function Advertisement() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleAd = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="advertisement">
      <button className="ad-button" onClick={toggleAd}>
        📢 合作
      </button>
      
      {isOpen && (
        <div className="ad-overlay" onClick={toggleAd}>
          <div className="ad-modal" onClick={(e) => e.stopPropagation()}>
            <button className="ad-close" onClick={toggleAd}>
              ✕
            </button>
            <h3 className="ad-title">有意合作？</h3>
            <p className="ad-description">扫码添加微信联系</p>
            <div className="ad-qr">
              <img src={qrCodeUrl} alt="合作二维码" />
            </div>
            <p className="ad-note">推荐使用微信支付</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Advertisement