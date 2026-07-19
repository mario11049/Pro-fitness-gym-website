'use client'

import { useEffect, useState } from 'react'
import { getCurrentUser } from '@/lib/auth'
import { getMeals, createMeal } from '@/lib/database'
import { useRouter } from 'next/navigation'

// Food database - common foods with nutrition info
const FOOD_DATABASE: any = {
  BREAKFAST: {
    emoji: '🍳',
    color: '#f59e0b',
    foods: [
      { name: 'Oatmeal with Berries', calories: 300, protein: 10, carbs: 55, fat: 6 },
      { name: 'Scrambled Eggs (3)', calories: 220, protein: 18, carbs: 2, fat: 15 },
      { name: 'Greek Yogurt + Honey', calories: 180, protein: 15, carbs: 22, fat: 3 },
      { name: 'Avocado Toast', calories: 320, protein: 8, carbs: 30, fat: 20 },
      { name: 'Protein Pancakes', calories: 400, protein: 30, carbs: 45, fat: 10 },
      { name: 'Smoothie Bowl', calories: 350, protein: 12, carbs: 60, fat: 8 },
      { name: 'Bacon & Eggs', calories: 450, protein: 25, carbs: 3, fat: 35 },
      { name: 'Banana + Peanut Butter', calories: 280, protein: 8, carbs: 35, fat: 15 },
    ],
  },
  LUNCH: {
    emoji: '🥗',
    color: '#10b981',
    foods: [
      { name: 'Grilled Chicken Salad', calories: 400, protein: 40, carbs: 15, fat: 20 },
      { name: 'Turkey Sandwich', calories: 450, protein: 30, carbs: 45, fat: 15 },
      { name: 'Quinoa Bowl', calories: 500, protein: 18, carbs: 65, fat: 18 },
      { name: 'Sushi Roll (8pc)', calories: 380, protein: 15, carbs: 55, fat: 8 },
      { name: 'Chicken Burrito', calories: 650, protein: 35, carbs: 70, fat: 22 },
      { name: 'Tuna Wrap', calories: 420, protein: 28, carbs: 40, fat: 16 },
      { name: 'Caesar Salad + Chicken', calories: 480, protein: 35, carbs: 20, fat: 28 },
      { name: 'Poke Bowl', calories: 550, protein: 30, carbs: 60, fat: 18 },
    ],
  },
  DINNER: {
    emoji: '🍽️',
    color: '#8b5cf6',
    foods: [
      { name: 'Grilled Salmon + Veggies', calories: 500, protein: 40, carbs: 20, fat: 25 },
      { name: 'Steak & Sweet Potato', calories: 650, protein: 45, carbs: 40, fat: 30 },
      { name: 'Chicken Breast + Rice', calories: 550, protein: 45, carbs: 55, fat: 12 },
      { name: 'Pasta Bolognese', calories: 620, protein: 28, carbs: 75, fat: 20 },
      { name: 'Stir Fry with Tofu', calories: 480, protein: 22, carbs: 55, fat: 18 },
      { name: 'Fish Tacos (3)', calories: 520, protein: 30, carbs: 50, fat: 20 },
      { name: 'Beef Curry + Rice', calories: 700, protein: 35, carbs: 80, fat: 25 },
      { name: 'Grilled Shrimp + Quinoa', calories: 450, protein: 35, carbs: 45, fat: 12 },
    ],
  },
  SNACKS: {
    emoji: '🍎',
    color: '#ec4899',
    foods: [
      { name: 'Protein Shake', calories: 150, protein: 25, carbs: 8, fat: 2 },
      { name: 'Almonds (1 handful)', calories: 160, protein: 6, carbs: 6, fat: 14 },
      { name: 'Apple + Peanut Butter', calories: 250, protein: 6, carbs: 30, fat: 14 },
      { name: 'Protein Bar', calories: 220, protein: 20, carbs: 22, fat: 8 },
      { name: 'Greek Yogurt', calories: 130, protein: 15, carbs: 10, fat: 2 },
      { name: 'Banana', calories: 105, protein: 1, carbs: 27, fat: 0 },
      { name: 'Cheese & Crackers', calories: 240, protein: 10, carbs: 20, fat: 14 },
      { name: 'Trail Mix', calories: 200, protein: 5, carbs: 20, fat: 12 },
      { name: 'Boiled Eggs (2)', calories: 140, protein: 12, carbs: 1, fat: 10 },
      { name: 'Rice Cakes + Almond Butter', calories: 180, protein: 5, carbs: 22, fat: 9 },
    ],
  },
  DRINKS: {
    emoji: '🥤',
    color: '#3b82f6',
    foods: [
      { name: 'Water (500ml)', calories: 0, protein: 0, carbs: 0, fat: 0 },
      { name: 'Green Tea', calories: 2, protein: 0, carbs: 0, fat: 0 },
      { name: 'Black Coffee', calories: 5, protein: 0, carbs: 1, fat: 0 },
      { name: 'Orange Juice', calories: 110, protein: 2, carbs: 26, fat: 0 },
      { name: 'Milk (1 cup)', calories: 150, protein: 8, carbs: 12, fat: 8 },
      { name: 'Protein Smoothie', calories: 300, protein: 30, carbs: 30, fat: 6 },
      { name: 'Coconut Water', calories: 45, protein: 2, carbs: 9, fat: 0 },
      { name: 'Energy Drink', calories: 110, protein: 0, carbs: 28, fat: 0 },
    ],
  },
}

export default function MealsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [meals, setMeals] = useState<any[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showCustom, setShowCustom] = useState(false)
  const [savedFood, setSavedFood] = useState<string | null>(null)

  // Custom meal fields
  const [name, setName] = useState('')
  const [calories, setCalories] = useState('')
  const [protein, setProtein] = useState('')
  const [carbs, setCarbs] = useState('')
  const [fat, setFat] = useState('')

  useEffect(() => {
    async function load() {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth')
        return
      }
      const result = await getMeals()
      if (result.success) setMeals(result.data || [])
      setLoading(false)
    }
    load()
  }, [router])

  const quickAdd = async (food: any) => {
    const result = await createMeal({
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
    })
    if (result.success) {
      setMeals([result.data[0], ...meals])
      setSavedFood(food.name)
      setTimeout(() => setSavedFood(null), 1500)
    } else {
      alert('Error: ' + result.error)
    }
  }

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = await createMeal({
      name,
      calories: parseInt(calories),
      protein: parseFloat(protein) || 0,
      carbs: parseFloat(carbs) || 0,
      fat: parseFloat(fat) || 0,
    })
    if (result.success) {
      setMeals([result.data[0], ...meals])
      setName(''); setCalories(''); setProtein(''); setCarbs(''); setFat('')
      setShowCustom(false)
    } else {
      alert('Error: ' + result.error)
    }
  }

  // Calculate today's totals
  const today = new Date().toDateString()
  const todayMeals = meals.filter((m) => new Date(m.created_at).toDateString() === today)
  const totals = todayMeals.reduce(
    (acc, m) => ({
      calories: acc.calories + (m.calories || 0),
      protein: acc.protein + (m.protein || 0),
      carbs: acc.carbs + (m.carbs || 0),
      fat: acc.fat + (m.fat || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  )

  if (loading) return <div style={{ background: '#000', color: 'white', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes popIn { 0% { transform: scale(0.8); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
        @keyframes checkPop { 0% { transform: scale(0); } 50% { transform: scale(1.2); } 100% { transform: scale(1); } }

        .page { background: #000; min-height: 100vh; color: white; font-family: -apple-system, sans-serif; padding: 2rem; padding-bottom: 4rem; }
        .nav { margin-bottom: 2rem; }
        .back { color: white; text-decoration: none; font-size: 0.85rem; letter-spacing: 2px; opacity: 0.7; cursor: pointer; background: none; border: none; padding: 0; }
        .back:hover { opacity: 1; }

        .title { font-size: clamp(2.5rem, 5vw, 3.5rem); font-weight: 900; text-transform: uppercase; margin: 0 0 0.5rem 0; letter-spacing: -1px; }
        .subtitle { color: rgba(255,255,255,0.5); margin-bottom: 2rem; }

        /* Today's Summary */
        .summary-card {
          background: linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 20px;
          padding: 2rem;
          margin-bottom: 3rem;
          animation: fadeIn 0.5s ease-out;
        }
        .summary-label { font-size: 0.7rem; letter-spacing: 3px; opacity: 0.5; margin-bottom: 0.5rem; }
        .summary-value { font-size: 3.5rem; font-weight: 900; line-height: 1; margin-bottom: 0.5rem; }
        .summary-sub { color: rgba(255,255,255,0.5); font-size: 0.85rem; margin-bottom: 1.5rem; }
        .macros { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
        .macro { text-align: center; padding: 1rem; background: rgba(255,255,255,0.03); border-radius: 12px; }
        .macro-label { font-size: 0.65rem; letter-spacing: 2px; opacity: 0.5; margin-bottom: 0.3rem; }
        .macro-value { font-size: 1.3rem; font-weight: 900; }

        /* Categories */
        .categories { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
        .cat-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 1.5rem; cursor: pointer; transition: all 0.3s; animation: fadeIn 0.4s ease-out both; text-align: center; }
        .cat-card:hover { background: rgba(255,255,255,0.08); transform: translateY(-4px); }
        .cat-emoji { font-size: 2.5rem; margin-bottom: 0.5rem; }
        .cat-name { font-size: 0.9rem; font-weight: 900; letter-spacing: 1px; }
        .cat-count { font-size: 0.7rem; opacity: 0.5; margin-top: 0.3rem; letter-spacing: 1px; }

        /* Food list */
        .food-list { display: grid; gap: 0.75rem; margin-bottom: 2rem; }
        .food-card {
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px;
          padding: 1.25rem; display: flex; justify-content: space-between; align-items: center;
          animation: fadeIn 0.3s ease-out both; transition: all 0.3s;
        }
        .food-card:hover { background: rgba(255,255,255,0.06); }
        .food-name { font-size: 1rem; font-weight: 700; margin-bottom: 0.3rem; }
        .food-info { font-size: 0.75rem; color: rgba(255,255,255,0.5); display: flex; gap: 0.75rem; flex-wrap: wrap; }
        .add-btn {
          padding: 0.7rem 1.3rem; background: white; color: black; border: none; border-radius: 50px;
          font-size: 0.75rem; font-weight: 700; letter-spacing: 2px; cursor: pointer; text-transform: uppercase;
          transition: all 0.2s; white-space: nowrap;
        }
        .add-btn:hover { transform: scale(1.05); }
        .added-check {
          background: #22c55e; color: white; padding: 0.7rem 1.3rem; border-radius: 50px;
          font-size: 0.75rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
          animation: checkPop 0.3s ease-out;
        }

        /* Custom form */
        .custom-btn { padding: 1rem 2rem; background: transparent; color: white; border: 1px solid rgba(255,255,255,0.3); border-radius: 50px; font-size: 0.8rem; font-weight: 700; letter-spacing: 2px; cursor: pointer; text-transform: uppercase; margin-bottom: 2rem; }
        .custom-btn:hover { border-color: white; background: rgba(255,255,255,0.05); }
        .form { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); padding: 2rem; border-radius: 16px; margin-bottom: 2rem; animation: fadeIn 0.3s ease-out; }
        .input { width: 100%; padding: 1rem 0; background: transparent; border: none; border-bottom: 1px solid rgba(255,255,255,0.2); color: white; font-size: 1rem; margin-bottom: 1.5rem; outline: none; }
        .input:focus { border-bottom-color: white; }
        .label { font-size: 0.7rem; letter-spacing: 2px; color: rgba(255,255,255,0.5); margin-bottom: 0.3rem; display: block; text-transform: uppercase; }
        .btn { padding: 1rem 2rem; background: white; color: black; border: none; border-radius: 50px; font-size: 0.8rem; font-weight: 700; letter-spacing: 2px; cursor: pointer; text-transform: uppercase; }

        /* Recent meals */
        .recent { margin-top: 3rem; }
        .section-label { font-size: 0.75rem; letter-spacing: 3px; color: rgba(255,255,255,0.5); margin-bottom: 1.5rem; text-transform: uppercase; font-weight: 600; }
        .meal-item { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 1rem 1.25rem; margin-bottom: 0.75rem; display: flex; justify-content: space-between; align-items: center; }
        .meal-name { font-size: 0.95rem; font-weight: 600; }
        .meal-info { font-size: 0.75rem; color: rgba(255,255,255,0.5); margin-top: 0.2rem; }
        .meal-cals { font-size: 1.1rem; font-weight: 900; }

        .toast {
          position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%);
          background: #22c55e; color: white; padding: 1rem 2rem; border-radius: 50px;
          font-weight: 700; letter-spacing: 1px; z-index: 100; animation: popIn 0.3s ease-out;
        }
      `}</style>

      <div className="page">
        <div className="nav">
          {selectedCategory ? (
            <button className="back" onClick={() => setSelectedCategory(null)}>← BACK TO CATEGORIES</button>
          ) : (
            <a href="/dashboard" className="back">← BACK TO DASHBOARD</a>
          )}
        </div>

        <h1 className="title">Nutrition</h1>
        <p className="subtitle">Track every meal, hit your goals</p>

        {/* Today's Summary */}
        <div className="summary-card">
          <div className="summary-label">TODAY'S INTAKE</div>
          <div className="summary-value">{totals.calories}</div>
          <div className="summary-sub">Total calories consumed</div>
          <div className="macros">
            <div className="macro">
              <div className="macro-label">PROTEIN</div>
              <div className="macro-value">{totals.protein.toFixed(0)}g</div>
            </div>
            <div className="macro">
              <div className="macro-label">CARBS</div>
              <div className="macro-value">{totals.carbs.toFixed(0)}g</div>
            </div>
            <div className="macro">
              <div className="macro-label">FAT</div>
              <div className="macro-value">{totals.fat.toFixed(0)}g</div>
            </div>
          </div>
        </div>

        {!selectedCategory ? (
          <>
            {/* Categories */}
            <div className="section-label">Choose Category</div>
            <div className="categories">
              {Object.keys(FOOD_DATABASE).map((cat, i) => (
                <div
                  key={cat}
                  className="cat-card"
                  style={{ animationDelay: `${i * 0.05}s` }}
                  onClick={() => setSelectedCategory(cat)}
                >
                  <div className="cat-emoji">{FOOD_DATABASE[cat].emoji}</div>
                  <div className="cat-name">{cat}</div>
                  <div className="cat-count">{FOOD_DATABASE[cat].foods.length} ITEMS</div>
                </div>
              ))}
            </div>

            {/* Custom meal option */}
            <div className="section-label">Or Add Custom</div>
            {!showCustom ? (
              <button className="custom-btn" onClick={() => setShowCustom(true)}>
                + ADD CUSTOM MEAL
              </button>
            ) : (
              <form className="form" onSubmit={handleCustomSubmit}>
                <label className="label">Meal Name</label>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="My Custom Meal" required />
                <label className="label">Calories</label>
                <input className="input" type="number" value={calories} onChange={(e) => setCalories(e.target.value)} placeholder="500" required />
                <label className="label">Protein (g)</label>
                <input className="input" type="number" value={protein} onChange={(e) => setProtein(e.target.value)} placeholder="30" />
                <label className="label">Carbs (g)</label>
                <input className="input" type="number" value={carbs} onChange={(e) => setCarbs(e.target.value)} placeholder="50" />
                <label className="label">Fat (g)</label>
                <input className="input" type="number" value={fat} onChange={(e) => setFat(e.target.value)} placeholder="15" />
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button type="submit" className="btn">SAVE MEAL</button>
                  <button type="button" className="btn" style={{ background: 'transparent', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }} onClick={() => setShowCustom(false)}>CANCEL</button>
                </div>
              </form>
            )}
          </>
        ) : (
          <>
            <div className="section-label">
              {FOOD_DATABASE[selectedCategory].emoji} {selectedCategory} · Tap to add
            </div>
            <div className="food-list">
              {FOOD_DATABASE[selectedCategory].foods.map((food: any, i: number) => (
                <div
                  key={food.name}
                  className="food-card"
                  style={{ animationDelay: `${i * 0.03}s` }}
                >
                  <div>
                    <div className="food-name">{food.name}</div>
                    <div className="food-info">
                      <span>🔥 {food.calories} cal</span>
                      <span>💪 {food.protein}g P</span>
                      <span>🍞 {food.carbs}g C</span>
                      <span>🥑 {food.fat}g F</span>
                    </div>
                  </div>
                  {savedFood === food.name ? (
                    <div className="added-check">✓ ADDED</div>
                  ) : (
                    <button className="add-btn" onClick={() => quickAdd(food)}>
                      + ADD
                    </button>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Recent meals */}
        <div className="recent">
          <div className="section-label">Recent Meals</div>
          {meals.length === 0 ? (
            <p style={{ opacity: 0.5 }}>No meals logged yet. Add your first meal!</p>
          ) : (
            meals.slice(0, 10).map((m) => (
              <div key={m.id} className="meal-item">
                <div>
                  <div className="meal-name">{m.name}</div>
                  <div className="meal-info">
                    {m.protein}g P · {m.carbs}g C · {m.fat}g F
                  </div>
                </div>
                <div className="meal-cals">{m.calories} cal</div>
              </div>
            ))
          )}
        </div>

        {savedFood && (
          <div className="toast">✓ {savedFood} added!</div>
        )}
      </div>
    </>
  )
}