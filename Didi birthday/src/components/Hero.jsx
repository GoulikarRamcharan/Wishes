import { motion } from 'framer-motion'

export default function Hero() {
    const floatingEmojis = ['💕', '🌸', '⭐', '💖', '🌟', '🦋', '✨', '🎀']

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a2e] via-[#16082a] to-[var(--color-dark)]" />

            {/* Radial glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-pink-500/20 via-purple-500/10 to-transparent blur-3xl" />
            <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/10 blur-3xl" />

            {/* Floating emojis */}
            {floatingEmojis.map((emoji, i) => (
                <motion.span
                    key={i}
                    className="absolute text-2xl md:text-4xl pointer-events-none select-none"
                    style={{
                        left: `${10 + (i * 12) % 80}%`,
                        top: `${15 + (i * 17) % 60}%`,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        x: [0, 10, -10, 0],
                        rotate: [0, 10, -10, 0],
                        opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                        duration: 4 + i * 0.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.3,
                    }}
                >
                    {emoji}
                </motion.span>
            ))}

            {/* Hero Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl">
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-pink-300/80 text-lg md:text-xl mb-6 tracking-widest uppercase font-light"
                >
                    ✨ A Celebration of You ✨
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="font-[Playfair_Display] text-5xl sm:text-6xl md:text-8xl font-black mb-4 leading-tight"
                >
                    <span className="bg-gradient-to-r from-pink-300 via-rose-200 to-white bg-clip-text text-transparent">
                        Happy Birthday
                    </span>
                    <br />
                    <motion.span
                        className="font-[Dancing_Script] text-6xl sm:text-7xl md:text-9xl bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent inline-block"
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        Didi
                    </motion.span>
                    <motion.span
                        className="inline-block ml-4 text-5xl md:text-7xl"
                        animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        🎂
                    </motion.span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="text-lg md:text-xl text-purple-200/70 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
                >
                    From that very first breath to this beautiful moment —
                    <br className="hidden sm:block" />
                    every chapter of your life is pure magic.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <a
                        href="#reasons"
                        className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl font-semibold text-white shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-105 transition-all duration-300 flex items-center gap-3"
                    >
                        <span>Discover Why She's Amazing</span>
                        <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M12 5v14M5 12l7 7 7-7" />
                        </svg>
                    </a>
                    <a
                        href="#gallery"
                        className="px-8 py-4 rounded-2xl font-semibold text-white/80 border border-white/20 hover:bg-white/10 hover:text-white hover:scale-105 transition-all duration-300"
                    >
                        View Gallery 📸
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                    <div className="w-1.5 h-3 bg-white/50 rounded-full" />
                </div>
            </motion.div>
        </section>
    )
}
