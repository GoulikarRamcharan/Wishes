import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CakeSection({ onBlow }) {
    const [flames, setFlames] = useState([true, true, true, true, true])
    const [allBlown, setAllBlown] = useState(false)

    const blowCandle = (index) => {
        const newFlames = [...flames]
        newFlames[index] = false
        setFlames(newFlames)

        if (newFlames.every(f => !f)) {
            setAllBlown(true)
            onBlow?.()
        }
    }

    const relight = () => {
        setFlames([true, true, true, true, true])
        setAllBlown(false)
    }

    const candleColors = [
        'from-pink-400 to-pink-600',
        'from-purple-400 to-purple-600',
        'from-amber-400 to-amber-600',
        'from-pink-400 to-rose-600',
        'from-violet-400 to-purple-600',
    ]

    return (
        <section id="celebrate" className="relative py-20 md:py-32 px-4 overflow-hidden">
            {/* BG */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent" />

            <div className="max-w-2xl mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="font-[Playfair_Display] text-4xl md:text-6xl font-black bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-3">
                        Make a Wish! 🌟
                    </h2>
                    <p className="text-white/40 text-lg mb-12">Click the candles to blow them out!</p>
                </motion.div>

                {/* Cake */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, type: 'spring' }}
                    className="relative inline-block"
                >
                    {/* Candles */}
                    <div className="flex items-end justify-center gap-6 md:gap-10 mb-2 relative z-10">
                        {flames.map((isLit, i) => (
                            <motion.div
                                key={i}
                                className="flex flex-col items-center cursor-pointer group"
                                onClick={() => isLit && blowCandle(i)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {/* Flame */}
                                <AnimatePresence>
                                    {isLit && (
                                        <motion.div
                                            initial={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0, opacity: 0, y: -20 }}
                                            transition={{ duration: 0.5 }}
                                            className="relative mb-1"
                                        >
                                            <div className="w-4 h-6 rounded-full bg-gradient-to-t from-orange-400 via-yellow-300 to-yellow-100 shadow-[0_0_20px_rgba(251,191,36,0.8),0_0_40px_rgba(251,146,60,0.4)]"
                                                style={{ animation: 'candleFlicker 0.5s ease-in-out infinite' }}
                                            />
                                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-3 rounded-full bg-white/60 blur-sm" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                                {/* Smoke when blown */}
                                <AnimatePresence>
                                    {!isLit && (
                                        <motion.div
                                            initial={{ opacity: 0.8, y: 0 }}
                                            animate={{ opacity: 0, y: -30 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 1.5 }}
                                            className="text-lg mb-1"
                                        >
                                            💨
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                                {/* Candle body */}
                                <div className={`w-3 md:w-4 h-12 md:h-16 rounded-t-full bg-gradient-to-b ${candleColors[i]} shadow-lg group-hover:shadow-xl transition-shadow`}>
                                    <div className="w-full h-1 bg-white/30 rounded-full mt-1" />
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Cake layers */}
                    <div className="relative">
                        {/* Top layer */}
                        <div className="w-64 md:w-80 h-12 md:h-14 mx-auto rounded-t-2xl bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 shadow-lg relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center text-white/90 text-xs md:text-sm font-bold tracking-wider">
                                🌸 Happy Birthday Didi 🌸
                            </div>
                            <div className="absolute bottom-0 w-full h-2 bg-gradient-to-r from-pink-300 via-white/30 to-pink-300" />
                        </div>

                        {/* Middle layer */}
                        <div className="w-72 md:w-96 h-10 md:h-12 mx-auto bg-gradient-to-r from-purple-400 via-violet-400 to-purple-500 shadow-lg relative">
                            <div className="absolute bottom-0 w-full h-2 bg-gradient-to-r from-purple-300 via-white/30 to-purple-300" />
                            {/* Decorations */}
                            <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-around text-sm">
                                <span>♡</span><span>☆</span><span>♡</span><span>☆</span><span>♡</span><span>☆</span><span>♡</span>
                            </div>
                        </div>

                        {/* Bottom layer */}
                        <div className="w-80 md:w-[28rem] h-12 md:h-14 mx-auto bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 rounded-b-xl shadow-lg relative">
                            <div className="absolute bottom-0 w-full h-2 bg-gradient-to-r from-pink-400 via-white/20 to-pink-400 rounded-b-xl" />
                            <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-around text-lg">
                                <span>🌹</span><span>💎</span><span>🌹</span><span>💎</span><span>🌹</span>
                            </div>
                        </div>

                        {/* Plate */}
                        <div className="w-[22rem] md:w-[32rem] h-4 mx-auto bg-gradient-to-r from-gray-300 via-white to-gray-300 rounded-b-full shadow-xl" />
                    </div>
                </motion.div>

                {/* Message when all blown */}
                <AnimatePresence>
                    {allBlown && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-8"
                        >
                            <motion.p
                                className="font-[Dancing_Script] text-3xl md:text-4xl text-pink-300 mb-4"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                🎉 Yay! Happy Birthday Didi! 🎉
                            </motion.p>
                            <p className="text-white/50 mb-6">May all your wishes come true! ✨</p>
                            <button
                                onClick={relight}
                                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-pink-500/25"
                            >
                                🕯️ Relight Candles
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    )
}
