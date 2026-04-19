'use client';
import { useState } from 'react';

export default function Home() {
  const [spirit, setSpirit] = useState('Vodka');
  const [mood, setMood] = useState('Refreshing');
  const [strength, setStrength] = useState('Moderate');
  const [ingredients, setIngredients] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ spirit, mood, strength, ingredients }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || 'No response generated.');
    } catch (e: any) {
      setOutput('Error: ' + e.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white font-sans">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <header className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-violet-500/20 border border-violet-500/30 mb-6">
            <svg className="w-8 h-8 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            AI Craft Cocktail Builder
          </h1>
          <p className="text-gray-400 text-lg">Generate craft cocktail & beer recipes with flavor profiles</p>
        </header>

        <form onSubmit={handleGenerate} className="space-y-5 mb-8">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Base Spirit / Type</label>
              <select value={spirit} onChange={e => setSpirit(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors">
                {['Vodka', 'Gin', 'Whiskey', 'Bourbon', 'Tequila', 'Rum', 'Mezcal', 'Brandy', 'Schnapps', 'Beer Base', 'Wine Base', 'Non-Alcoholic', 'Kombucha'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Mood / Vibe</label>
              <select value={mood} onChange={e => setMood(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors">
                {['Refreshing', 'Smoky', 'Fruity', 'Herbal', 'Citrusy', 'Creamy', 'Spicy', 'Floral', 'Bitter', 'Tropical', 'Comforting', 'Sophisticated', 'Bold'].map(m => <option key={m}>{m}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Strength</label>
              <select value={strength} onChange={e => setStrength(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors">
                {['Mocktail (0%)', 'Low (1-2%)', 'Moderate (4-6%)', 'Standard (8-12%)', 'Strong (15-20%)', 'Very Strong (25%+)'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Available Ingredients</label>
              <input value={ingredients} onChange={e => setIngredients(e.target.value)} placeholder="e.g. lime, mint, honey, ginger..."
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors" />
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white bg-violet-600 hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.01] active:scale-[0.99]">
            {loading ? '🍸 Mixing Recipe...' : '🍸 Generate Cocktail Recipe'}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-violet-400 uppercase tracking-wide mb-3">Cocktail Recipe</h3>
            <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
