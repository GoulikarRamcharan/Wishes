import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function StatCard({ icon, count, suffix, label, delay }) {
    const [current, setCurrent] = useState(0)
    const ref = useRef(null)
    const counted = useRef(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !counted.current) {
                    counted.current = true
                    const target = typeof count === 'number' ? count : 0
                    if (target === 0) return
                    const duration = 2000
                    const steps = 60
                    const increment = target / steps
                    let current = 0
                    const timer = setInterval(() => {
                        current += increment
                        if (current >= target) {
                            setCurrent(target)
                            clearInterval(timer)
                        } else {
                            setCurrent(Math.floor(current))
                        }
                    }, duration / steps)
                }
            },
            { threshold: 0.5 }
        )
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [count])

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
            whileHover={{ scale: 1.06, y: -8 }}
            className="glass rounded-3xl p-6 md:p-8 text-center group hover:shadow-lg hover:shadow-pink-500/20 transition-all duration-500 cursor-default"
        >
            <div className="text-4xl md:text-5xl mb-3 group-hover:scale-125 transition-transform duration-500">
                {icon}
            </div>
            <div className="text-3xl md:text-4xl font-black font-[Playfair_Display] bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                {typeof count === 'number' ? current : count}{suffix}
            </div>
            <div className="text-sm text-white/50 mt-2 font-medium tracking-wider uppercase">
                {label}
            </div>
        </motion.div>
    )
}

export default function Stats() {
    return (
        <section className="relative py-20 px-4">
            {/* BG glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-500/5 blur-3xl rounded-full" />

            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <StatCard icon="📅" count={365} suffix=" days" label="Days of Sunshine" delay={0} />
                <StatCard icon="😂" count={1000} suffix="+" label="Laughs Shared" delay={0.1} />
                <StatCard icon="💝" count="∞" suffix="" label="Love For You" delay={0.2} />
                <StatCard icon="🌟" count={100} suffix="%" label="Absolutely Amazing" delay={0.3} />
            </div>
        </section>
    )
}
