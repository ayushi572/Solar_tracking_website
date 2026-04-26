import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CalculatorIcon, BoltIcon, CurrencyRupeeIcon, ClockIcon } from '@heroicons/react/24/outline'

const SOLAR_IRRADIANCE = 5.0, SYSTEM_EFFICIENCY = 0.80, COST_PER_WATT = 45
const UNIT_COST = 8, GOVT_SUBSIDY_RATE = 0.30

export default function SavingsCalculator() {
  const [bill, setBill]     = useState('')
  const [type, setType]     = useState('residential')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const calculate = () => {
    const monthlyBill = parseFloat(bill)
    if (!monthlyBill || monthlyBill < 100) return
    setLoading(true)
    setTimeout(() => {
      const systemKW = Math.ceil((monthlyBill / UNIT_COST / 30) / (SOLAR_IRRADIANCE * SYSTEM_EFFICIENCY) * 2) / 2
      const grossCost = systemKW * 1000 * COST_PER_WATT
      const subsidy   = type === 'residential' ? Math.min(grossCost * GOVT_SUBSIDY_RATE, 78000) : 0
      const netCost   = grossCost - subsidy
      const annualSavings = monthlyBill * 12
      setResult({ systemKW, grossCost: grossCost.toFixed(0), subsidy: subsidy.toFixed(0), netCost: netCost.toFixed(0), monthlySaving: monthlyBill.toFixed(0), annualSaving: annualSavings.toFixed(0), paybackYears: (netCost / annualSavings).toFixed(1), co2PerYear: (systemKW * 1.5).toFixed(1), lifetime25yr: (annualSavings * 25 - netCost).toFixed(0), panels: Math.ceil(systemKW * 1000 / 400) })
      setLoading(false)
    }, 600)
  }
  const fmt = n => Number(n).toLocaleString('en-IN')

  return (
    <section className="section-padding bg-dark-800/40">
      <div className="container-custom"><div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="badge-green mb-3">Solar Calculator</span>
          <h2 className="section-title mt-3">Calculate Your <span className="gradient-text">Solar Savings</span></h2>
          <p className="section-subtitle mt-4 max-w-2xl mx-auto">Enter your monthly electricity bill and discover how much you can save.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="card p-8">
            <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2"><CalculatorIcon className="w-6 h-6 text-solar-400" />Enter Your Details</h3>
            <div className="space-y-5">
              <div><label className="block text-sm font-medium text-gray-300 mb-2">Monthly Electricity Bill (₹)</label>
                <div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">₹</span>
                  <input type="number" value={bill} onChange={e => setBill(e.target.value)} placeholder="e.g. 3000" className="input-field pl-8" min="100" />
                </div>
              </div>
              <div><label className="block text-sm font-medium text-gray-300 mb-2">Installation Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {['residential','commercial'].map(t => (
                    <button key={t} onClick={() => setType(t)} className={'py-3 rounded-xl font-body font-medium text-sm capitalize transition-all border ' + (type === t ? 'bg-solar-900/40 border-solar-600 text-solar-400' : 'border-gray-700 text-gray-400 hover:border-gray-600')}>
                      {t === 'residential' ? '🏠' : '🏢'} {t}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={calculate} disabled={!bill || loading} className="btn-primary w-full justify-center text-base py-4 disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Calculating...</> : <><BoltIcon className="w-5 h-5" />Calculate Savings</>}
              </button>
            </div>
          </div>
          <div className="card p-8 relative overflow-hidden">
            <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2"><BoltIcon className="w-6 h-6 text-solar-400" />Your Solar Report</h3>
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div key="empty" className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="text-5xl mb-4">☀️</div>
                  <p className="text-gray-500">Enter your bill details to see your savings estimate</p>
                </motion.div>
              ) : (
                <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-solar-gradient rounded-xl p-4 text-center">
                    <p className="text-solar-200 text-sm mb-1">Recommended System Size</p>
                    <p className="font-display font-bold text-4xl text-white">{result.systemKW} kW</p>
                    <p className="text-solar-200 text-xs mt-1">{result.panels} solar panels</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Monthly Savings', value: '₹' + fmt(result.monthlySaving), color: 'text-solar-400' },
                      { label: 'Annual Savings',  value: '₹' + fmt(result.annualSaving),  color: 'text-solar-400' },
                      { label: 'Payback Period',  value: result.paybackYears + ' yrs',      color: 'text-amber-400' },
                      { label: 'CO₂ Saved/yr',    value: result.co2PerYear + ' tonnes',     color: 'text-green-400' },
                    ].map(({ label, value, color }) => (
                      <div key={label} className="bg-dark-700/50 rounded-xl p-3">
                        <p className="text-xs text-gray-400 mb-1">{label}</p>
                        <p className={'font-display font-bold text-lg ' + color}>{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-dark-700/50 rounded-xl p-4">
                    <p className="text-xs text-gray-400 mb-2">Cost Breakdown</p>
                    <div className="flex justify-between text-sm mb-1"><span className="text-gray-400">Gross Cost</span><span className="text-white">₹{fmt(result.grossCost)}</span></div>
                    {Number(result.subsidy) > 0 && <div className="flex justify-between text-sm mb-1"><span className="text-solar-400">Govt. Subsidy</span><span className="text-solar-400">−₹{fmt(result.subsidy)}</span></div>}
                    <div className="flex justify-between text-sm font-semibold border-t border-gray-700 pt-2 mt-2"><span className="text-white">Net Investment</span><span className="text-white">₹{fmt(result.netCost)}</span></div>
                  </div>
                  <p className="text-xs text-gray-500 text-center">* Estimates based on current electricity rates.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div></div>
    </section>
  )
}
