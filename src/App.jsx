import { useState, useEffect } from 'react'
import MoodCheck from './components/MoodCheck.jsx'
import PlantCare from './components/PlantCare.jsx'
import Background from './components/Background.jsx'
import AudioControls from './components/AudioControls.jsx'
import Advertisement from './components/Advertisement.jsx'

function App() {
  const [currentView, setCurrentView] = useState('moodCheck')
  const [selectedPlant, setSelectedPlant] = useState(null)
  const [userMood, setUserMood] = useState('')

  const handleMoodSubmit = (mood) => {
    setUserMood(mood)
    // 根据情绪推荐植物
    const recommendedPlant = getRecommendedPlant(mood)
    setSelectedPlant(recommendedPlant)
    setCurrentView('plantCare')
  }

  const getRecommendedPlant = (mood) => {
    const moodLower = mood.toLowerCase()
    if (moodLower.includes('钱') || moodLower.includes('穷') || moodLower.includes('薪')) {
      return {
        name: '薪尽自然凉',
        seedForm: '一团小火苗',
        meme: '薪 = 薪水',
        matureFruit: '巨大的遮阴榕树',
        quote: '工作只是生活的一部分，大树底下好乘凉。'
      }
    } else if (moodLower.includes('累') || moodLower.includes('烦') || moodLower.includes('焦')) {
      return {
        name: '禁止蕉绿',
        seedForm: '一颗发抖的绿种子',
        meme: '蕉绿 = 焦虑',
        matureFruit: '金灿灿的香蕉树',
        quote: '焦虑就像青香蕉，放一放，自然就甜了。'
      }
    } else if (moodLower.includes('压力') || moodLower.includes('鸭梨')) {
      return {
        name: '鸭梨变小',
        seedForm: '一只背着石头的鸭子',
        meme: '鸭梨 = 压力',
        matureFruit: '清甜多汁的雪梨',
        quote: '压力是人生的调味料，但别把它当成主菜哦。'
      }
    } else {
      // 默认植物
      return {
        name: '梅事',
        seedForm: '一根光秃秃的小树枝',
        meme: '梅 = 没 (没事)',
        matureFruit: '傲雪寒梅',
        quote: '虽然现在很冷，但真的\"梅事\"，冬天总会过去的。'
      }
    }
  }

  return (
    <div className="app-container">
      <Background />
      {currentView === 'moodCheck' ? (
        <MoodCheck onSubmit={handleMoodSubmit} />
      ) : (
        <PlantCare plant={selectedPlant} userMood={userMood} />
      )}
      <AudioControls />
      <Advertisement />
    </div>
  )
}

export default App