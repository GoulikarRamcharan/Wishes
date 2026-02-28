import { motion } from 'framer-motion'

const wishes = [
    { icon: '🌸', title: 'Joy & Happiness', text: 'May every single day be filled with the kind of joy that makes your heart sing.' },
    { icon: '✨', title: 'Success & Dreams', text: "May every dream you've ever dared to dream come true in the most beautiful way." },
    { icon: '💪', title: 'Strength & Grace', text: 'May you face every challenge with the incredible strength and grace that defines you.' },
    { icon: '💕', title: 'Love & Light', text: 'May you always be surrounded by people who love you exactly as you are — perfectly.' },
    { icon: '🌈', title: 'Adventure & Wonder', text: 'May life bring you beautiful adventures and surprise you with its magic every day.' },
    { icon: '👑', title: 'Your Crown Always', text: 'May you always remember how truly extraordinary, rare, and wonderful you are.' },
]

export default function Wishes() {
    return (
        <section id="wishes" className="relative py-20 md:py-32 px-4">
            {/* BG glow */}
            <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-pink-500/5 blur-3xl rounded-full -translate-y-1/2" />

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <p className="text-pink-400/70 text-sm tracking-widest uppercase mb-3">🌠 Wishes</p>
                <h2 className="font-[Playfair_Display] text-4xl md:text-6xl font-black bg-gradient-to-r from-purple-300 via-pink-300 to-amber-300 bg-clip-text text-transparent mb-4">
                    Birthday Wishes For You
                </h2>
            </motion.div>

            {/* Wish Cards */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishes.map((wish, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40, rotateX: 20 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        whileHover={{ y: -10, scale: 1.04 }}
                        className="glass rounded-3xl p-6 md:p-8 group cursor-default hover:shadow-xl hover:shadow-pink-500/10 transition-all duration-500"
                    >
                        <motion.div
                            className="text-5xl mb-4"
                            whileHover={{ scale: 1.3, rotate: [0, 15, -15, 0] }}
                            transition={{ duration: 0.5 }}
                        >
                            {wish.icon}
                        </motion.div>
                        <h3 className="font-[Playfair_Display] text-xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">
                            {wish.title}
                        </h3>
                        <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors">
                            {wish.text}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
