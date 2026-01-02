import { useState } from 'react'

function Advertisement() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleAd = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="advertisement">
      <button className="ad-button" onClick={toggleAd}>
        📢 广告合作
      </button>
      
      {isOpen && (
        <div className="ad-overlay" onClick={toggleAd}>
          <div className="ad-modal" onClick={(e) => e.stopPropagation()}>
            <button className="ad-close" onClick={toggleAd}>
              ✕
            </button>
            <h3 className="ad-title">有意合作？</h3>
            <p className="ad-description">添加联系方式：微wzh200563</p>
            <div className="ad-qr">
              <div className="contact-info">
                <p style={{ fontSize: '20px', fontWeight: 'bold', margin: '20px 0' }}>微wzh200563</p>
                <p>欢迎洽谈合作事宜</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Advertisement