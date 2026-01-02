import { useState, useEffect } from 'react'

function AudioControls() {
  const [isOpen, setIsOpen] = useState(false)
  const [volumes, setVolumes] = useState({
    rain: 50,
    windChimes: 30,
    catPurr: 20,
    campfire: 0,
    piano: 40
  })

  const handleVolumeChange = (sound, value) => {
    setVolumes(prev => ({
      ...prev,
      [sound]: parseInt(value)
    }))
  }

  const toggleAudioPanel = () => {
    setIsOpen(!isOpen)
  }

  // 添加声音播放功能
  const [audioElements, setAudioElements] = useState({});
  const [isPlaying, setIsPlaying] = useState(false);

  // 使用本地音频文件路径
  const audioUrls = {
    rain: new URL('../../music/rain.mp3', import.meta.url).href,
    windChimes: new URL('../../music/windChimes.mp3', import.meta.url).href,
    catPurr: new URL('../../music/catPurr.mp3', import.meta.url).href,
    campfire: new URL('../../music/campfire.mp3', import.meta.url).href,
    piano: new URL('../../music/piano.mp3', import.meta.url).href
  };

  useEffect(() => {
    // 初始化音频元素
    const elements = {};
    const soundTypes = ['rain', 'windChimes', 'catPurr', 'campfire', 'piano'];
    
    soundTypes.forEach(type => {
      elements[type] = new Audio(audioUrls[type]);
      elements[type].loop = true;
      elements[type].volume = volumes[type] / 100;
      // 预加载音频
      elements[type].load();
    });
    
    setAudioElements(elements);
    
    // 清理函数
    return () => {
      Object.values(elements).forEach(audio => {
        audio.pause();
        audio.src = '';
        audio.load();
      });
    };
  }, []);

  // 控制音频播放/暂停
  const togglePlay = () => {
    if (isPlaying) {
      // 暂停所有音频
      Object.values(audioElements).forEach(audio => {
        audio.pause();
      });
    } else {
      // 播放所有音频
      Object.values(audioElements).forEach(audio => {
        audio.play().catch(error => {
          console.error('音频播放失败:', error);
        });
      });
    }
    setIsPlaying(!isPlaying);
  };

  // 更新音量
  useEffect(() => {
    Object.entries(volumes).forEach(([type, volume]) => {
      if (audioElements[type]) {
        audioElements[type].volume = volume / 100;
      }
    });
  }, [volumes, audioElements]);

  return (
    <div className="audio-controls">
      <button className="audio-toggle" onClick={toggleAudioPanel}>
        🎵 {isOpen ? '关闭音效' : '音效控制'}
      </button>
      
      {isOpen && (
        <div className="audio-panel">
          <h3>白噪音混音器</h3>
          <div className="play-controls">
            <button className="play-pause-btn" onClick={togglePlay}>
              {isPlaying ? '⏸️ 暂停' : '▶️ 播放'}
            </button>
            <p className="audio-note">提示：当前使用示例音频，实际项目中可替换为真实的音频文件</p>
          </div>
          <div className="sound-track">
            <label>🌧️ 雨打芭蕉声</label>
            <input
              type="range"
              min="0"
              max="100"
              value={volumes.rain}
              onChange={(e) => handleVolumeChange('rain', e.target.value)}
            />
            <span>{volumes.rain}%</span>
          </div>
          <div className="sound-track">
            <label>🔔 远处的风铃声</label>
            <input
              type="range"
              min="0"
              max="100"
              value={volumes.windChimes}
              onChange={(e) => handleVolumeChange('windChimes', e.target.value)}
            />
            <span>{volumes.windChimes}%</span>
          </div>
          <div className="sound-track">
            <label>🐱 猫咪呼噜声</label>
            <input
              type="range"
              min="0"
              max="100"
              value={volumes.catPurr}
              onChange={(e) => handleVolumeChange('catPurr', e.target.value)}
            />
            <span>{volumes.catPurr}%</span>
          </div>
          <div className="sound-track">
            <label>🔥 篝火燃烧声</label>
            <input
              type="range"
              min="0"
              max="100"
              value={volumes.campfire}
              onChange={(e) => handleVolumeChange('campfire', e.target.value)}
            />
            <span>{volumes.campfire}%</span>
          </div>
          <div className="sound-track">
            <label>🎹 轻柔的钢琴/Lo-fi 音乐</label>
            <input
              type="range"
              min="0"
              max="100"
              value={volumes.piano}
              onChange={(e) => handleVolumeChange('piano', e.target.value)}
            />
            <span>{volumes.piano}%</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default AudioControls