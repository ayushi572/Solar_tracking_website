import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ShieldCheckIcon } from '@heroicons/react/24/outline'
import { publicAPI } from '../services/api'

const PLACEHOLDER = [
  { _id:'1', title:'MNRE Approved Vendor', issuer:'Ministry of New & Renewable Energy', year:'2016', description:'Certified solar EPC contractor eligible for PM Surya Ghar scheme.' },
  { _id:'2', title:'ISO 9001:2015', issuer:'Bureau of Indian Standards', year:'2020', description:'Quality management system certification.' },
  { _id:'3', title:'MSEDCL Empanelled Installer', issuer:'Maharashtra State Electricity Distribution Co.', year:'2017', description:'Authorized for grid-tied solar and net metering in Maharashtra.' },
  { _id:'4', title:'NABCB Accredited', issuer:'National Accreditation Board', year:'2019', description:'Accreditation for testing solar PV systems per IEC standards.' },
  { _id:'5', title:'PM Surya Ghar Empanelled', issuer:'Government of India', year:'2024', description:'Officially empanelled under PM Surya Ghar Muft Bijli Yojana.' },
  { _id:'6', title:'CRISIL SME Rating: SE 1A', issuer:'CRISIL Limited', year:'2023', description:'Highest credit rating for SMEs.' },
]

export default function Certificates() {
  const [certs, setCerts]     = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    publicAPI.getCertificates()
      .then(r => setCerts(r.data.data?.length ? r.data.data : PLACEHOLDER))
      .catch(() => setCerts(PLACEHOLDER))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <Helmet><title>Certifications – SolarCo</title></Helmet>
      <section className="pt-32 pb-16 bg-hero-pattern">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <span className="badge-green mb-4">Trust & Compliance</span>
            <h1 className="section-title mt-3 mb-6">Certificates & <span className="gradient-text">Achievements</span></h1>
            <p className="section-subtitle max-w-2xl mx-auto">Fully certified, government-approved, and industry-recognized.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-10 bg-dark-800/40 border-y border-gray-800/60">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {['MNRE Approved','ISO 9001:2015','MSEDCL Empanelled','PM Surya Ghar Certified'].map(t => (
              <div key={t} className="flex items-center gap-2 text-gray-400">
                <ShieldCheckIcon className="w-5 h-5 text-solar-400" />
                <span className="font-body text-sm font-medium">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_,i) => <div key={i} className="card h-52 animate-pulse bg-dark-700/50" />)}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certs.map((cert, i) => (
                <motion.div key={cert._id} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay: i*0.08 }}
                  className="card-hover p-6 flex flex-col gap-4">
                  {cert.imageUrl
                    ? <img src={cert.imageUrl} alt={cert.title} className="w-full h-40 object-contain rounded-xl bg-dark-700/40 p-4" />
                    : <div className="w-full h-40 rounded-xl bg-solar-gradient flex items-center justify-center"><ShieldCheckIcon className="w-16 h-16 text-white/80" /></div>
                  }
                  <div>
                    <span className="badge-green text-xs mb-2 inline-block">{cert.year || 'Certified'}</span>
                    <h3 className="font-display font-semibold text-white mb-1">{cert.title}</h3>
                    {cert.issuer && <p className="text-solar-400 text-xs mb-2">{cert.issuer}</p>}
                    {cert.description && <p className="text-gray-500 text-xs leading-relaxed">{cert.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-dark-800/40">
        <div className="container-custom">
          <div className="text-center mb-12"><h2 className="section-title">Industry <span className="gradient-text">Affiliations</span></h2></div>
          <div className="flex flex-wrap justify-center gap-6">
            {['NSEFI','SESI','TERI','CII','FICCI','MSME'].map(org => (
              <div key={org} className="card px-8 py-4 flex items-center justify-center min-w-28">
                <span className="font-display font-bold text-gray-400 text-sm">{org}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
