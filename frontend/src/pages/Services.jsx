import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircleIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import LeadForm from '../components/common/LeadForm'

const services = [
  { id: 'residential', emoji: '🏠', title: 'Residential Solar', subtitle: 'For Homes & Apartments',
    desc: 'Turn your rooftop into a power plant. Maximize savings and qualify for government subsidies.',
    features: ['Systems from 1kW to 10kW','PM Surya Ghar subsidy up to ₹78,000','Net metering with MSEDCL','25-year panel performance warranty','5-year inverter warranty','Online monitoring app'],
    packages: [
      { name: 'Starter', kw: '1–2 kW',  price: '₹65,000–1,20,000',   saving: '₹600–1,200/mo',   best: false },
      { name: 'Popular', kw: '3–5 kW',  price: '₹1,80,000–2,80,000', saving: '₹2,000–3,500/mo', best: true  },
      { name: 'Premium', kw: '6–10 kW', price: '₹3,50,000–5,50,000', saving: '₹4,000–7,000/mo', best: false },
    ],
  },
  { id: 'commercial', emoji: '🏢', title: 'Commercial Solar', subtitle: 'For Offices, Shops & Hotels',
    desc: 'Significantly reduce operating costs with commercial solar. Benefit from accelerated depreciation and faster ROI.',
    features: ['Systems from 10kW to 500kW','40% accelerated depreciation','Demand charge reduction','Remote SCADA monitoring','O&M contracts available','PPA option available'],
    packages: [
      { name: 'Small Biz', kw: '10–25 kW',  price: '₹6,00,000–14,00,000',  saving: '₹8,000–18,000/mo',  best: false },
      { name: 'Medium',    kw: '25–100 kW', price: '₹14,00,000–55,00,000', saving: '₹18,000–70,000/mo', best: true  },
      { name: 'Large',     kw: '100–500 kW',price: 'Custom Quote',           saving: 'Custom Estimate',    best: false },
    ],
  },
  { id: 'maintenance', emoji: '🔧', title: 'AMC & Maintenance', subtitle: 'Ensure Peak Performance',
    desc: 'Protect your investment with Annual Maintenance Contracts ensuring optimal output and maximum lifespan.',
    features: ['Bi-annual panel cleaning','Quarterly performance audits','Inverter health checks','24/7 remote monitoring','Priority service response','Genuine spare parts only'],
    packages: [
      { name: 'Basic',   kw: 'Up to 5kW',  price: '₹3,500/yr', saving: 'Essential care', best: false },
      { name: 'Standard',kw: 'Up to 20kW', price: '₹8,000/yr', saving: 'Best value',      best: true  },
      { name: 'Premium', kw: 'Above 20kW', price: 'Custom',     saving: 'Full coverage',   best: false },
    ],
  },
]

const process = [
  { step: '01', title: 'Site Survey',        desc: 'Free on-site assessment of your roof and energy needs' },
  { step: '02', title: 'Custom Design',      desc: 'Engineers design your optimal solar system' },
  { step: '03', title: 'Approval & Subsidy', desc: 'We handle all paperwork and government subsidies' },
  { step: '04', title: 'Installation',       desc: 'Professional installation within 2–3 days' },
  { step: '05', title: 'Net Metering',       desc: 'We activate net metering with DISCOM for you' },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Solar Services – Residential & Commercial | SolarCo</title>
        <meta name="description" content="Complete solar services: residential, commercial, industrial solar installation and AMC maintenance in Maharashtra." />
      </Helmet>

      <section className="pt-32 pb-16 bg-hero-pattern">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="badge-green mb-4">Our Services</span>
            <h1 className="section-title mt-3 mb-6">Complete Solar <span className="gradient-text">Solutions</span></h1>
            <p className="section-subtitle max-w-2xl mx-auto">From rooftop assessment to installation, net metering to annual maintenance — we handle everything end-to-end.</p>
          </motion.div>
        </div>
      </section>

      {services.map(({ id, emoji, title, subtitle, desc, features, packages }, si) => (
        <section key={id} id={id} className={`section-padding ${si % 2 === 1 ? 'bg-dark-800/40' : ''}`}>
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <motion.div initial={{ opacity: 0, x: si % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={si % 2 === 1 ? 'lg:order-2' : ''}>
                <span className="text-5xl mb-4 block">{emoji}</span>
                <p className="badge-green mb-3">{subtitle}</p>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">{title}</h2>
                <p className="text-gray-400 leading-relaxed mb-6">{desc}</p>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircleIcon className="w-4 h-4 text-solar-400 flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: si % 2 === 0 ? 30 : -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={`space-y-4 ${si % 2 === 1 ? 'lg:order-1' : ''}`}>
                {packages.map(({ name, kw, price, saving, best }) => (
                  <div key={name} className={`card p-5 flex items-center justify-between gap-4 transition-all duration-300 ${best ? 'border-solar-600/50 bg-solar-900/20 shadow-solar' : 'hover:border-gray-700'}`}>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-display font-semibold text-white">{name}</span>
                        {best && <span className="badge-green text-xs">Most Popular</span>}
                      </div>
                      <p className="text-gray-400 text-sm">{kw}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-white text-sm">{price}</p>
                      <p className="text-solar-400 text-xs">{saving}</p>
                    </div>
                    <Link to="/contact" className="btn-primary text-xs py-2 px-4 whitespace-nowrap">Get Quote</Link>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="badge-green mb-3">How It Works</span>
            <h2 className="section-title mt-3">Our Installation <span className="gradient-text">Process</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {process.map(({ step, title, desc }, i) => (
              <motion.div key={step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="w-12 h-12 rounded-full bg-solar-gradient flex items-center justify-center text-white font-display font-bold text-sm mx-auto mb-4 shadow-glow">{step}</div>
                <h3 className="font-display font-semibold text-white mb-2 text-sm">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-800/40">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="section-title">Ready to Get Started?</h2>
            <p className="section-subtitle mt-3">Fill in your details for a free consultation and custom quote.</p>
          </div>
          <div className="card p-8"><LeadForm source="contact_form" /></div>
        </div>
      </section>
    </>
  )
}
