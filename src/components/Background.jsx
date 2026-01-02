import { useState, useEffect } from 'react'

// 导入背景图片
const backgroundImages = {
  morning: new URL('../assets/images/backgrounds/morning.jpg', import.meta.url).href,
  afternoon: new URL('../assets/images/backgrounds/afternoon.jpg', import.meta.url).href,
  evening: new URL('../assets/images/backgrounds/evening.jpg', import.meta.url).href,
  night: new URL('../assets/images/backgrounds/night.jpg', import.meta.url).href
}

function Background() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000) // 每分钟更新一次

    return () => clearInterval(timer)
  }, [])

  const getBackgroundInfo = () => {
    const hour = currentTime.getHours()
    let backgroundType = 'morning'
    let windowScene = '🌅 晨光熹微，有鸟叫'

    if (hour >= 12 && hour < 18) {
      backgroundType = 'afternoon'
      windowScene = '☀️ 慵懒的午后阳光，有猫趴在窗台上'
    } else if (hour >= 18 && hour < 22) {
      backgroundType = 'evening'
      windowScene = '🌆 夕阳西下，晚霞满天'
    } else {
      backgroundType = 'night'
      windowScene = '🌙 深蓝色的夜空，星星闪烁，偶尔流星划过'
    }

    return { backgroundType, windowScene }
  }

  const { backgroundType, windowScene } = getBackgroundInfo()

  return (
    <div className="background" style={{
      backgroundImage: `url(${backgroundImages[backgroundType]})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
      <div className="window">
        <div className="window-frame">
          <div className="window-scene">
            {windowScene}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Background