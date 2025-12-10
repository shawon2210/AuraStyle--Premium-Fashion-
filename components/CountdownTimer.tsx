'use client'

import { useState, useEffect } from 'react'
import { getTimeRemaining } from '@/lib/dealUtils'
import { Clock, AlertCircle } from 'lucide-react'

interface CountdownTimerProps {
  endDate: string
  onExpire?: () => void
  className?: string
  variant?: 'default' | 'compact' | 'large' | 'badge'
}

export default function CountdownTimer({ 
  endDate, 
  onExpire, 
  className = '',
  variant = 'default'
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining(endDate))
  const [isUrgent, setIsUrgent] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = getTimeRemaining(endDate)
      setTimeLeft(remaining)
      
      // Check if less than 1 hour remaining
      setIsUrgent(remaining.hours < 1 && remaining.days === 0)
      
      if (remaining.expired && onExpire) {
        onExpire()
        clearInterval(timer)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [endDate, onExpire])

  if (timeLeft.expired) {
    return (
      <span className={`flex items-center gap-1.5 text-gray-500 ${className}`}>
        <AlertCircle className="w-4 h-4" />
        Deal Expired
      </span>
    )
  }

  // Compact variant (inline)
  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-1.5 ${isUrgent ? 'text-red-600' : 'text-[#6C757D]'} ${className}`}>
        <Clock className={`w-3.5 h-3.5 ${isUrgent ? 'animate-pulse' : ''}`} />
        <span className="font-mono text-sm font-medium">
          {String(timeLeft.hours).padStart(2, '0')}:
          {String(timeLeft.minutes).padStart(2, '0')}:
          {String(timeLeft.seconds).padStart(2, '0')}
        </span>
      </div>
    )
  }

  // Badge variant
  if (variant === 'badge') {
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${isUrgent ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'} ${className}`}>
        <Clock className={`w-3.5 h-3.5 ${isUrgent ? 'animate-pulse' : ''}`} />
        <span className="font-mono text-sm font-semibold">
          {timeLeft.days > 0 && `${timeLeft.days}d `}
          {String(timeLeft.hours).padStart(2, '0')}:
          {String(timeLeft.minutes).padStart(2, '0')}:
          {String(timeLeft.seconds).padStart(2, '0')}
        </span>
      </div>
    )
  }

  // Large variant (cards with individual units)
  if (variant === 'large') {
    const timeUnits = [
      { value: timeLeft.days, label: 'Days' },
      { value: timeLeft.hours, label: 'Hours' },
      { value: timeLeft.minutes, label: 'Mins' },
      { value: timeLeft.seconds, label: 'Secs' },
    ]

    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {timeUnits.map((unit, index) => (
          <div key={unit.label} className="flex items-center gap-2">
            <div className={`flex flex-col items-center ${isUrgent ? 'animate-pulse' : ''}`}>
              <div className={`w-14 h-14 rounded-xl ${isUrgent ? 'bg-red-600' : 'bg-[#1A1A1A]'} text-white flex items-center justify-center shadow-lg`}>
                <span className="text-xl font-bold font-mono">
                  {String(unit.value).padStart(2, '0')}
                </span>
              </div>
              <span className="text-xs text-[#6C757D] mt-1 font-medium">{unit.label}</span>
            </div>
            {index < timeUnits.length - 1 && (
              <span className={`text-2xl font-bold ${isUrgent ? 'text-red-600 animate-pulse' : 'text-[#1A1A1A]'}`}>:</span>
            )}
          </div>
        ))}
      </div>
    )
  }

  // Default variant
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`flex items-center gap-1.5 ${isUrgent ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
        <Clock className={`w-4 h-4 ${isUrgent ? 'animate-pulse' : ''}`} />
        <span className="text-sm font-medium">Ends in:</span>
      </div>
      <div className="flex items-center gap-1">
        {timeLeft.days > 0 && (
          <span className={`px-2 py-1 rounded ${isUrgent ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-800'} font-mono font-bold text-sm`}>
            {timeLeft.days}d
          </span>
        )}
        <span className={`px-2 py-1 rounded ${isUrgent ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-800'} font-mono font-bold text-sm`}>
          {String(timeLeft.hours).padStart(2, '0')}
        </span>
        <span className={isUrgent ? 'text-red-600' : 'text-gray-600'}>:</span>
        <span className={`px-2 py-1 rounded ${isUrgent ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-800'} font-mono font-bold text-sm`}>
          {String(timeLeft.minutes).padStart(2, '0')}
        </span>
        <span className={isUrgent ? 'text-red-600' : 'text-gray-600'}>:</span>
        <span className={`px-2 py-1 rounded ${isUrgent ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-gray-100 text-gray-800'} font-mono font-bold text-sm`}>
          {String(timeLeft.seconds).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}