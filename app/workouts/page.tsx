'use client'

import { useEffect, useState, useRef } from 'react'
import { getCurrentUser } from '@/lib/auth'
import { createWorkout } from '@/lib/database'
import { useRouter } from 'next/navigation'

// All workout data
const WORKOUT_DATA: any = {
  ABS: {
    emoji: '🔥',
    color: '#f97316',
    exercises: [
      { name: 'Crunches', duration: 60, sets: 3, reps: '15-20' },
      { name: 'Plank', duration: 45, sets: 3, reps: 'Hold' },
      { name: 'Russian Twists', duration: 60, sets: 3, reps: '20 each side' },
      { name: 'Leg Raises', duration: 60, sets: 3, reps: '12-15' },
      { name: 'Mountain Climbers', duration: 45, sets: 3, reps: '30 sec' },
      { name: 'Bicycle Crunches', duration: 60, sets: 3, reps: '20 each side' },
      { name: 'V-Ups', duration: 45, sets: 3, reps: '12-15' },
      { name: 'Dead Bug', duration: 60, sets: 3, reps: '10 each side' },
    ],
  },
  CHEST: {
    emoji: '💪',
    color: '#3b82f6',
    exercises: [
      { name: 'Push-Ups', duration: 60, sets: 4, reps: '15-20' },
      { name: 'Bench Press', duration: 90, sets: 4, reps: '8-12' },
      { name: 'Incline Press', duration: 90, sets: 4, reps: '10-12' },
      { name: 'Chest Flyes', duration: 60, sets: 3, reps: '12-15' },
      { name: 'Diamond Push-Ups', duration: 45, sets: 3, reps: '10-15' },
      { name: 'Cable Crossover', duration: 60, sets: 3, reps: '12-15' },
      { name: 'Dips', duration: 60, sets: 3, reps: '10-12' },
    ],
  },
  BACK: {
    emoji: '🦍',
    color: '#8b5cf6',
    exercises: [
      { name: 'Pull-Ups', duration: 60, sets: 4, reps: '8-12' },
      { name: 'Deadlifts', duration: 120, sets: 4, reps: '6-8' },
      { name: 'Barbell Rows', duration: 90, sets: 4, reps: '10-12' },
      { name: 'Lat Pulldowns', duration: 60, sets: 4, reps: '12-15' },
      { name: 'Seated Cable Row', duration: 60, sets: 3, reps: '12-15' },
      { name: 'T-Bar Row', duration: 90, sets: 3, reps: '10-12' },
      { name: 'Face Pulls', duration: 60, sets: 3, reps: '15-20' },
    ],
  },
  LEGS: {
    emoji: '🦵',
    color: '#10b981',
    exercises: [
      { name: 'Squats', duration: 90, sets: 4, reps: '10-12' },
      { name: 'Lunges', duration: 60, sets: 3, reps: '12 each leg' },
      { name: 'Leg Press', duration: 90, sets: 4, reps: '12-15' },
      { name: 'Romanian Deadlift', duration: 90, sets: 4, reps: '10-12' },
      { name: 'Leg Curls', duration: 60, sets: 3, reps: '12-15' },
      { name: 'Calf Raises', duration: 45, sets: 4, reps: '15-20' },
      { name: 'Bulgarian Split Squat', duration: 60, sets: 3, reps: '10 each leg' },
      { name: 'Box Jumps', duration: 45, sets: 3, reps: '10-12' },
    ],
  },
  ARMS: {
    emoji: '💥',
    color: '#ef4444',
    exercises: [
      { name: 'Bicep Curls', duration: 60, sets: 4, reps: '10-12' },
      { name: 'Tricep Dips', duration: 60, sets: 3, reps: '12-15' },
      { name: 'Hammer Curls', duration: 60, sets: 3, reps: '10-12' },
      { name: 'Tricep Pushdown', duration: 60, sets: 4, reps: '12-15' },
      { name: 'Preacher Curls', duration: 60, sets: 3, reps: '10-12' },
      { name: 'Skull Crushers', duration: 60, sets: 3, reps: '10-12' },
      { name: 'Concentration Curls', duration: 45, sets: 3, reps: '10-12' },
    ],
  },
  SHOULDERS: {
    emoji: '🏔️',
    color: '#eab308',
    exercises: [
      { name: 'Overhead Press', duration: 90, sets: 4, reps: '8-10' },
      { name: 'Lateral Raises', duration: 60, sets: 4, reps: '12-15' },
      { name: 'Front Raises', duration: 60, sets: 3, reps: '10-12' },
      { name: 'Rear Delt Flyes', duration: 60, sets: 3, reps: '12-15' },
      { name: 'Arnold Press', duration: 90, sets: 3, reps: '10-12' },
      { name: 'Shrugs', duration: 60, sets: 3, reps: '12-15' },
      { name: 'Upright Row', duration: 60, sets: 3, reps: '10-12' },
    ],
  },
  CARDIO: {
    emoji: '❤️',
    color: '#ec4899',
    exercises: [
      { name: 'Running', duration: 1800, sets: 1, reps: '30 min' },
      { name: 'Jump Rope', duration: 300, sets: 3, reps: '5 min' },
      { name: 'Burpees', duration: 60, sets: 4, reps: '15-20' },
      { name: 'High Knees', duration: 60, sets: 3, reps: '45 sec' },
      { name: 'Jumping Jacks', duration: 60, sets: 3, reps: '60 sec' },
      { name: 'Cycling', duration: 1200, sets: 1, reps: '20 min' },
    ],
  },
}

export default function WorkoutsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null)
  const [activeExercise, setActiveExercise] = useState<any>(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [completedExercises, setCompletedExercises] = useState<string[]>([])
  const intervalRef = useRef<any>(null)

  useEffect(() => {
    async function load() {
      const user = await getCurrentUser()
      if (!user) router.push('/auth')
      setLoading(false)
    }
    load()
  }, [router])

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            setIsRunning(false)
            // Play beep or sound
            if (typeof window !== 'undefined') {
              try {
                const audio = new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQ==')
                audio.play().catch(() => {})
              } catch {}
            }
            return 0
          }
          return t - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [isRunning, timeLeft])

  const startTimer = (exercise: any) => {
    setActiveExercise(exercise)
    setTimeLeft(exercise.duration)
    setIsRunning(true)
  }

  const pauseTimer = () => setIsRunning(!isRunning)

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(activeExercise?.duration || 0)
  }

  const completeExercise = async () => {
    if (activeExercise) {
      setCompletedExercises([...completedExercises, activeExercise.name])
      setActiveExercise(null)
      setIsRunning(false)
    }
  }

  const finishWorkout = async () => {
    if (completedExercises.length === 0) {
      alert('Complete at least one exercise first!')
      return
    }
    const result = await createWorkout({
      name: `${selectedGroup} Workout`,
      duration: completedExercises.length * 2,
      calories_burned: completedExercises.length * 50,
      notes: `Completed: ${completedExercises.join(', ')}`,
    })
    if (result.success) {
      alert(`💪 Workout saved! ${completedExercises.length} exercises completed.`)
      setCompletedExercises([])
      setSelectedGroup(null)
    } else {
      alert('Error: ' + result.error)
    }
  }

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  if (loading) return <div style={{ background: '#000', color: 'white', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes ring { 0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0.3); } 50% { box-shadow: 0 0 0 20px rgba(255,255,255,0); } }

        .page { background: #000; min-height: 100vh; color: white; font-family: -apple-system, sans-serif; padding: 2rem; }
        .nav { margin-bottom: 2rem; }
        .back { color: white; text-decoration: none; font-size: 0.85rem; letter-spacing: 2px; opacity: 0.7; cursor: pointer; background: none; border: none; padding: 0; }
        .back:hover { opacity: 1; }

        .title { font-size: clamp(2.5rem, 5vw, 3.5rem); font-weight: 900; text-transform: uppercase; margin: 0 0 0.5rem 0; letter-spacing: -1px; }
        .subtitle { color: rgba(255,255,255,0.5); margin-bottom: 3rem; }

        .groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
        .group-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 20px;
          padding: 2rem;
          cursor: pointer;
          transition: all 0.3s;
          animation: fadeIn 0.5s ease-out both;
        }
        .group-card:hover { background: rgba(255,255,255,0.08); transform: translateY(-4px); }
        .group-emoji { font-size: 3rem; margin-bottom: 1rem; }
        .group-name { font-size: 1.3rem; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; }
        .group-count { font-size: 0.75rem; color: rgba(255,255,255,0.5); margin-top: 0.5rem; letter-spacing: 2px; }

        .exercises { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; }
        .exercise-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 16px;
          padding: 1.5rem;
          animation: fadeIn 0.4s ease-out both;
          transition: all 0.3s;
        }
        .exercise-card.completed {
          background: rgba(34,197,94,0.1);
          border-color: rgba(34,197,94,0.4);
        }
        .exercise-name { font-size: 1.2rem; font-weight: 900; text-transform: uppercase; margin-bottom: 1rem; }
        .exercise-info { color: rgba(255,255,255,0.6); font-size: 0.85rem; margin-bottom: 1rem; display: flex; gap: 1rem; flex-wrap: wrap; }
        .info-badge { background: rgba(255,255,255,0.05); padding: 0.3rem 0.8rem; border-radius: 20px; }

        .btn { padding: 0.8rem 1.5rem; background: white; color: black; border: none; border-radius: 50px; font-size: 0.8rem; font-weight: 700; letter-spacing: 2px; cursor: pointer; text-transform: uppercase; transition: all 0.3s; }
        .btn:hover { transform: translateY(-2px); }
        .btn-outline { background: transparent; color: white; border: 1px solid rgba(255,255,255,0.3); }
        .btn-outline:hover { border-color: white; background: rgba(255,255,255,0.05); }
        .btn-success { background: #22c55e; color: white; }

        .timer-modal {
          position: fixed; inset: 0; background: rgba(0,0,0,0.95); backdrop-filter: blur(20px);
          display: flex; align-items: center; justify-content: center; z-index: 100; padding: 2rem;
        }
        .timer-card { text-align: center; max-width: 500px; width: 100%; animation: fadeIn 0.3s ease-out; }
        .timer-exercise-name { font-size: 2rem; font-weight: 900; text-transform: uppercase; margin-bottom: 2rem; letter-spacing: 1px; }
        .timer-display {
          font-size: 6rem; font-weight: 900; margin: 2rem 0; font-variant-numeric: tabular-nums;
          animation: ${isRunning ? 'pulse 1s ease-in-out infinite' : 'none'};
        }
        .timer-ring {
          width: 250px; height: 250px; border-radius: 50%; border: 4px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem;
          animation: ${isRunning ? 'ring 1.5s ease-in-out infinite' : 'none'};
        }
        .timer-controls { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-top: 2rem; }

        .finish-bar {
          position: fixed; bottom: 0; left: 0; right: 0;
          background: rgba(0,0,0,0.95); backdrop-filter: blur(20px);
          border-top: 1px solid rgba(255,255,255,0.1);
          padding: 1.5rem 2rem; display: flex; justify-content: space-between; align-items: center;
          animation: fadeIn 0.3s ease-out;
        }
        .finish-info { font-size: 0.9rem; }
        .finish-count { font-size: 1.5rem; font-weight: 900; }
      `}</style>

      <div className="page">
        <div className="nav">
          {selectedGroup ? (
            <button className="back" onClick={() => setSelectedGroup(null)}>← BACK TO GROUPS</button>
          ) : (
            <a href="/dashboard" className="back">← BACK TO DASHBOARD</a>
          )}
        </div>

        {!selectedGroup ? (
          <>
            <h1 className="title">Choose<br/>Muscle Group</h1>
            <p className="subtitle">Select what you want to train today</p>

            <div className="groups">
              {Object.keys(WORKOUT_DATA).map((group, i) => (
                <div
                  key={group}
                  className="group-card"
                  style={{ animationDelay: `${i * 0.05}s` }}
                  onClick={() => setSelectedGroup(group)}
                >
                  <div className="group-emoji">{WORKOUT_DATA[group].emoji}</div>
                  <div className="group-name">{group}</div>
                  <div className="group-count">{WORKOUT_DATA[group].exercises.length} EXERCISES</div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <h1 className="title">
              {WORKOUT_DATA[selectedGroup].emoji} {selectedGroup}
            </h1>
            <p className="subtitle">
              {completedExercises.length} of {WORKOUT_DATA[selectedGroup].exercises.length} completed
            </p>

            <div className="exercises">
              {WORKOUT_DATA[selectedGroup].exercises.map((ex: any, i: number) => {
                const isDone = completedExercises.includes(ex.name)
                return (
                  <div
                    key={ex.name}
                    className={`exercise-card ${isDone ? 'completed' : ''}`}
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <div className="exercise-name">
                      {isDone && '✓ '}{ex.name}
                    </div>
                    <div className="exercise-info">
                      <span className="info-badge">⏱ {formatTime(ex.duration)}</span>
                      <span className="info-badge">🔁 {ex.sets} sets</span>
                      <span className="info-badge">💪 {ex.reps}</span>
                    </div>
                    {!isDone && (
                      <button className="btn" onClick={() => startTimer(ex)}>
                        ▶ START TIMER
                      </button>
                    )}
                    {isDone && (
                      <span style={{ color: '#22c55e', fontSize: '0.85rem', fontWeight: 700 }}>
                        COMPLETED ✓
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </>
        )}

        {/* Timer Modal */}
        {activeExercise && (
          <div className="timer-modal">
            <div className="timer-card">
              <div className="timer-exercise-name">{activeExercise.name}</div>

              <div className="timer-ring">
                <div className="timer-display">{formatTime(timeLeft)}</div>
              </div>

              <div style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '2rem' }}>
                {activeExercise.sets} sets · {activeExercise.reps}
              </div>

              <div className="timer-controls">
                <button className="btn" onClick={pauseTimer}>
                  {isRunning ? '⏸ PAUSE' : '▶ RESUME'}
                </button>
                <button className="btn btn-outline" onClick={resetTimer}>
                  ↻ RESET
                </button>
                <button className="btn btn-success" onClick={completeExercise}>
                  ✓ COMPLETE
                </button>
              </div>

              <button
                className="back"
                style={{ marginTop: '2rem' }}
                onClick={() => { setActiveExercise(null); setIsRunning(false) }}
              >
                ✕ CLOSE
              </button>
            </div>
          </div>
        )}

        {/* Finish Workout Bar */}
        {selectedGroup && completedExercises.length > 0 && !activeExercise && (
          <div className="finish-bar">
            <div className="finish-info">
              <div className="finish-count">{completedExercises.length} DONE 🔥</div>
              <div style={{ opacity: 0.6, fontSize: '0.8rem' }}>Keep going or finish workout</div>
            </div>
            <button className="btn btn-success" onClick={finishWorkout}>
              FINISH & SAVE
            </button>
          </div>
        )}
      </div>
    </>
  )
}