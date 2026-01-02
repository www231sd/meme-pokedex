import { useState, useEffect } from 'react'

// 导入植物图片
const plantImages = {
  '禁止蕉绿': {
    seed: new URL('../assets/images/禁止蕉绿/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/禁止蕉绿/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/禁止蕉绿/mature.png', import.meta.url).href
  },
  '鸭梨变小': {
    seed: new URL('../assets/images/鸭梨变小/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/鸭梨变小/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/鸭梨变小/mature.png', import.meta.url).href
  },
  '蒜了': {
    seed: new URL('../assets/images/蒜了/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/蒜了/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/蒜了/mature.png', import.meta.url).href
  },
  '薪尽自然凉': {
    seed: new URL('../assets/images/薪尽自然凉/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/薪尽自然凉/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/薪尽自然凉/mature.png', import.meta.url).href
  },
  '桃之夭夭': {
    seed: new URL('../assets/images/桃之夭夭/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/桃之夭夭/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/桃之夭夭/mature.png', import.meta.url).href
  },
  '梅事': {
    seed: new URL('../assets/images/梅事/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/梅事/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/梅事/mature.png', import.meta.url).href
  },
  '荔志': {
    seed: new URL('../assets/images/荔志/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/荔志/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/荔志/mature.png', import.meta.url).href
  },
  '我想开了': {
    seed: new URL('../assets/images/我想开了/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/我想开了/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/我想开了/mature.png', import.meta.url).href
  },
  '芋泥啵啵': {
    seed: new URL('../assets/images/芋泥啵啵/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/芋泥啵啵/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/芋泥啵啵/mature.png', import.meta.url).href
  },
  '芹兽': {
    seed: new URL('../assets/images/芹兽/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/芹兽/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/芹兽/mature.png', import.meta.url).href
  },
  '姜还是老的辣': {
    seed: new URL('../assets/images/姜还是老的辣/seed.png', import.meta.url).href,
    growing: new URL('../assets/images/姜还是老的辣/growing.png', import.meta.url).href,
    mature: new URL('../assets/images/姜还是老的辣/mature.png', import.meta.url).href
  }
}

function PlantCare({ plant, userMood }) {
  const [growth, setGrowth] = useState(0)
  const [waterLevel, setWaterLevel] = useState(50)
  const [fertilizer, setFertilizer] = useState('')
  const [isWatering, setIsWatering] = useState(false)
  const [isFertilizing, setIsFertilizing] = useState(false)
  const [plantMessage, setPlantMessage] = useState('')
  const [isMature, setIsMature] = useState(false)

  // 植物消息库
  const plantMessages = {
    watering: [
      "咕嘟咕嘟……啊，复活了！",
      "多喝水，皮肤才会像我一样好哦。",
      "你也是水做的吗？感觉好亲切。"
    ],
   哲理: [
      "有时候，不动也是一种生长。",
      "别看我只是坐在这里，其实我在进行光合作用，这可是大工程。",
      "根扎得深一点，风来的时候才站得稳。",
      "你也需要修剪一下枝叶吗？把不开心的事情剪掉吧。"
    ],
    night: [
      "还没睡吗？是不是在想那个还没结果的梦？",
      "别担心明天，明天有明天的阳光。今晚先睡个好觉。",
      "把灯关了吧，我想看星星，你也顺便休息一下眼睛。"
    ]
  }

  // 随机显示植物消息
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      const hour = now.getHours()
      let messageType = '哲理'
      if (hour >= 22 || hour < 4) {
        messageType = 'night'
      }
      const messages = plantMessages[messageType]
      setPlantMessage(messages[Math.floor(Math.random() * messages.length)])
    }, 15000)

    return () => clearInterval(timer)
  }, [])

  // 植物生长
  useEffect(() => {
    if (growth < 100) {
      const growthTimer = setInterval(() => {
        setGrowth(prev => {
          const newGrowth = prev + 0.5
          if (newGrowth >= 100) {
            setIsMature(true)
            return 100
          }
          return newGrowth
        })
      }, 5000)

      return () => clearInterval(growthTimer)
    }
  }, [growth])

  // 浇水效果
  const handleWaterStart = () => {
    setIsWatering(true)
    const waterInterval = setInterval(() => {
      setWaterLevel(prev => Math.min(prev + 10, 100))
      setGrowth(prev => Math.min(prev + 2, 100))
    }, 200)

    setTimeout(() => {
      setIsWatering(false)
      clearInterval(waterInterval)
      // 显示浇水消息
      const messages = plantMessages.watering
      setPlantMessage(messages[Math.floor(Math.random() * messages.length)])
    }, 1000)
  }

  // 施肥效果
  const handleFertilize = () => {
    if (fertilizer.trim()) {
      setIsFertilizing(true)
      // 模拟施肥动画
      setTimeout(() => {
        setGrowth(prev => Math.min(prev + 5, 100))
        setFertilizer('')
        setIsFertilizing(false)
        setPlantMessage('你的烦恼变成了养分，滋养了植物的生长。')
      }, 1000)
    }
  }

  const getPlantImage = () => {
    const images = plantImages[plant.name] || plantImages['禁止蕉绿'];
    
    if (isMature) {
      return <img src={images.mature} alt={plant.name + '（成熟）'} className="plant-image" />;
    }
    if (growth > 75) {
      return <img src={images.mature} alt={plant.name + '（接近成熟）'} className="plant-image" />;
    }
    if (growth > 50) {
      return <img src={images.growing} alt={plant.name + '（生长中）'} className="plant-image" />;
    }
    if (growth > 25) {
      return <img src={images.growing} alt={plant.name + '（发芽）'} className="plant-image" />;
    }
    return <img src={images.seed} alt={plant.name + '（种子）'} className="plant-image" />;
  }

  return (
    <div className="plant-care-container">
      <div className="plant-info">
        <h2>{plant.name}</h2>
        <p className="plant-meme">{plant.meme}</p>
      </div>

      <div className="plant-display">
        <div className={`plant ${isWatering ? 'watering' : ''} ${isFertilizing ? 'fertilizing' : ''} ${isMature ? 'mature' : ''}`}>
          {getPlantImage()}
        </div>
        {plantMessage && (
          <div className="plant-message">
            {plantMessage}
          </div>
        )}
      </div>

      <div className="growth-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${growth}%` }}></div>
        </div>
        <p>生长进度: {Math.round(growth)}%</p>
      </div>

      <div className="care-controls">
        <div className="care-button watering" onMouseDown={handleWaterStart}>
          <span className="emoji">💧</span>
          <span>浇水</span>
        </div>
        <div className="fertilizer-section">
          <input
            type="text"
            value={fertilizer}
            onChange={(e) => setFertilizer(e.target.value)}
            placeholder="写下今天的烦恼作为肥料..."
            disabled={isFertilizing}
          />
          <button onClick={handleFertilize} disabled={isFertilizing || !fertilizer.trim()}>
            {isFertilizing ? '正在施肥...' : '施肥'}
          </button>
        </div>
      </div>

      {isMature && (
        <div className="mature-section">
          <h3>🎉 恭喜！你的植物成熟了！</h3>
          <div className="mature-fruit">{plant.matureFruit}</div>
          <div className="healing-quote">
            "{plant.quote}"
          </div>
          <button className="harvest-button">
            收获治愈签文
          </button>
        </div>
      )}
    </div>
  )
}

export default PlantCare