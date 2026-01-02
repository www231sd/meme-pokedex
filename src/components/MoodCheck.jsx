import { useState } from 'react'

function MoodCheck({ onSubmit }) {
  const [selectedMood, setSelectedMood] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // 常见烦恼类型
  const 烦恼Types = [
    { id: 'anxiety', name: '焦虑/压力大', emoji: '😰', keywords: '焦虑 压力 紧张 不安' },
    { id: 'work', name: '工作/学习疲惫', emoji: '💼', keywords: '工作 学习 疲惫 累' },
    { id: 'money', name: '金钱/财务问题', emoji: '💰', keywords: '钱 穷 薪水 财务' },
    { id: 'relationship', name: '人际关系困扰', emoji: '👥', keywords: '关系 朋友 家人 孤独' },
    { id: 'emotion', name: '情绪低落', emoji: '😔', keywords: '难过 悲伤 失落 抑郁' },
    { id: 'other', name: '其他烦恼', emoji: '🤔', keywords: '其他 烦恼 心事' }
  ]

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood)
    setIsSubmitting(true)
    // 模拟碎纸机效果
    setTimeout(() => {
      onSubmit(mood.keywords)
    }, 1500)
  }

  return (
    <div className="mood-check-container">
      <h1>电子光合作用</h1>
      <div className="mood-check-content">
        <h2>选择你今天的坏心情，换一颗种子带走吧。</h2>
        <div className="mood-selection">
          {烦恼Types.map((mood) => (
            <button
              key={mood.id}
              className={`mood-button ${selectedMood.id === mood.id ? 'selected' : ''}`}
              onClick={() => handleMoodSelect(mood)}
              disabled={isSubmitting}
            >
              <span className="mood-emoji">{mood.emoji}</span>
              <span className="mood-name">{mood.name}</span>
            </button>
          ))}
        </div>
        {isSubmitting && (
          <div className="shredder-effect">
            <div className="shredder"></div>
            <div className="seed-emerging">🌱</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MoodCheck