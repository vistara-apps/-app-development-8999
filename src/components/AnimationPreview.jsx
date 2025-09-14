import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'

export const AnimationPreview = ({ drawings, settings, isPlaying, onPlayStateChange }) => {
  const [currentFrame, setCurrentFrame] = useState(0)
  const intervalRef = useRef(null)

  const frameRate = 1000 / settings.speed // milliseconds per frame

  useEffect(() => {
    if (isPlaying && drawings.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentFrame(prev => {
          const next = prev + 1
          if (next >= drawings.length) {
            if (settings.loop) {
              return 0
            } else {
              onPlayStateChange(false)
              return prev
            }
          }
          return next
        })
      }, frameRate)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isPlaying, drawings.length, frameRate, settings.loop, onPlayStateChange])

  const handlePlay = () => {
    if (drawings.length === 0) return
    onPlayStateChange(!isPlaying)
  }

  const handleReset = () => {
    setCurrentFrame(0)
    onPlayStateChange(false)
  }

  const getAnimationStyle = () => {
    const styles = {
      slideIn: {
        transform: isPlaying ? 'translateX(0)' : 'translateX(-20px)',
        opacity: isPlaying ? 1 : 0.8,
      },
      fadeIn: {
        opacity: isPlaying ? 1 : 0.5,
      },
      bounce: {
        transform: isPlaying ? 'translateY(0)' : 'translateY(-10px)',
        animation: isPlaying ? 'bounce-soft 0.5s ease-in-out' : 'none',
      },
      zoom: {
        transform: isPlaying ? 'scale(1)' : 'scale(0.9)',
      },
      flip: {
        transform: isPlaying ? 'rotateY(0deg)' : 'rotateY(180deg)',
      },
    }
    return styles[settings.template] || styles.fadeIn
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Preview</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleReset}
            disabled={drawings.length === 0}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={handlePlay}
            disabled={drawings.length === 0}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative">
        {drawings.length > 0 ? (
          <div className="w-full h-full relative">
            <img
              src={drawings[currentFrame]?.preview}
              alt={`Frame ${currentFrame + 1}`}
              className="w-full h-full object-cover transition-all duration-300"
              style={getAnimationStyle()}
            />
            <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
              {currentFrame + 1} / {drawings.length}
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-2"></div>
              <p className="text-sm">No drawings added</p>
            </div>
          </div>
        )}
      </div>

      {drawings.length > 0 && (
        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Frame {currentFrame + 1}</span>
            <span>{settings.speed}x speed</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-100"
              style={{ width: `${((currentFrame + 1) / drawings.length) * 100}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  )
}