import React from 'react'
import { motion } from 'framer-motion'

export default function DashboardGrid({ items = [] }){
  return (
    <div className="bento">
      {items.map((it, i) => (
        <motion.article
          key={i}
          className="glass-card"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -8, scale: 1.02 }}
          transition={{ duration: 0.28 }}
        >
          <div>
            <h3 className="card-title">{it.title}</h3>
            <p className="card-body">{it.body}</p>
          </div>
          <div className="card-actions">
            <button className="neumo-btn">Open</button>
            <button className="clay-cta">Create</button>
          </div>
        </motion.article>
      ))}
    </div>
  )
}
