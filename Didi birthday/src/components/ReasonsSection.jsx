import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const reasons = [
    "You always knew when I was sad — without me saying a single word 💕",
    "You let me steal your fries and never complained… okay, maybe a little 😂",
    "You taught me that being strong doesn't mean hiding your tears",
    "Your laugh is the most contagious sound in the entire universe 😄",
    "You made every scary thing in life feel less scary just by being there",
    "You've defended me even when I was wrong — that's real love 🛡️",
    "You always share the last bite of dessert with me 🍰",
    "You give the BEST advice — even when I don't want to hear it",
    "Your hugs feel like home, every single time 🏠",
    "You never judged me for my embarrassing moments (and there were many 😅)",
    "You stayed up late with me when I couldn't sleep",
    "You believed in me even when I didn't believe in myself ✨",
    "You make ordinary days feel extraordinary just by being around",
    "You pretend to like my cooking — and that's true sisterly love 👩‍🍳",
    "You always pick up my call, no matter what time it is 📱",
    "You taught me that family isn't just blood — it's choice, and I'd choose you every time",
    "You forgave me every single time I messed up — and I messed up a LOT",
    "Your smile is literally the cure for any bad day 😊",
    "You let me rant for hours without complaining",
    "You've seen me at my worst and still called me your favorite person 💖",
    "You always save the best piece of cake for me 🎂",
    "You never let me walk on the road side of the sidewalk 🚶‍♀️",
    "You taught me to stand up for what's right, even when it's hard",
    "You binge-watch shows with me even when you've already seen them",
    "You remember the tiny details about me that even I forget",
    "You make every festival, every celebration 10x more fun 🎊",
    "You proof-read my messages before I send them to my crush 😜",
    "You showed me what unconditional love actually looks like 💝",
    "You're the first person I want to share good news with",
    "You've wiped my tears more times than I can count",
    "You let me borrow your clothes — and pretend not to notice when I never return them 👗",
    "You make me want to be a better person every single day",
    "You dance with me in the kitchen even when there's no music 💃",
    "You tell me the truth even when it's not what I want to hear — because you care",
    "You've carried my secrets like a vault — I trust you with my life 🔐",
    "You always know exactly what to say to make everything okay",
    "You are literally the funniest person I know — don't tell anyone 🤫",
    "You celebrate my wins like they're your own 🏆",
    "You never let me feel alone — not even for a second",
    "You are the reason I know what pure, unconditional, forever love feels like 💕",
]

export default function ReasonsSection() {
    const [revealedCount, setRevealedCount] = useState(6)
    const [flipped, setFlipped] = useState({})

    const toggleFlip = (index) => {
        setFlipped(prev => ({ ...prev, [index]: !prev[index] }))
    }

    const showMore = () => {
        setRevealedCount(prev => Math.min(prev + 6, reasons.length))
    }

    const colors = [
        'from-pink-500/20 to-rose-500/20',
        'from-purple-500/20 to-violet-500/20',
        'from-amber-500/20 to-orange-500/20',
        'from-cyan-500/20 to-teal-500/20',
        'from-fuchsia-500/20 to-pink-500/20',
        'from-indigo-500/20 to-blue-500/20',
    ]

    const emojis = ['💕', '⭐', '🌸', '✨', '💖', '🦋', '🌟', '🎀', '💎', '🌺']

    return (
        <section id="reasons" className="relative py-20 md:py-32 px-4 overflow-hidden">
            {/* BG Decoration */}
            <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-pink-500/5 blur-3xl rounded-full" />
            <div className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-purple-500/5 blur-3xl rounded-full" />

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-center mb-16 md:mb-20"
            >
                <motion.div
                    className="text-6xl mb-4 inline-block"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    💝
                </motion.div>
                <p className="text-pink-400/70 text-sm tracking-widest uppercase mb-3">Straight From The Heart</p>
                <h2 className="font-[Playfair_Display] text-4xl md:text-6xl font-black bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 bg-clip-text text-transparent mb-4">
                    {reasons.length} Reasons Why You're<br />The Best Didi
                </h2>
                <p className="text-white/40 text-lg max-w-lg mx-auto">
                    Click each card to reveal a reason. Every single one is true. 🥹
                </p>
            </motion.div>

            {/* Cards Grid */}
            <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {reasons.slice(0, revealedCount).map((reason, i) => {
                    const isFlipped = flipped[i]
                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40, rotateY: -30 }}
                            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: (i % 6) * 0.08 }}
                            className="relative h-48 cursor-pointer group"
                            style={{ perspective: '1000px' }}
                            onClick={() => toggleFlip(i)}
                        >
                            <motion.div
                                className="absolute inset-0 transition-all duration-700"
                                style={{
                                    transformStyle: 'preserve-3d',
                                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                                }}
                            >
                                {/* FRONT — Number Card */}
                                <div
                                    className={`absolute inset-0 rounded-2xl glass flex flex-col items-center justify-center gap-3 group-hover:shadow-xl group-hover:shadow-pink-500/10 group-hover:-translate-y-1 transition-all duration-300`}
                                    style={{ backfaceVisibility: 'hidden' }}
                                >
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors[i % colors.length]} flex items-center justify-center`}>
                                        <span className="text-3xl font-[Playfair_Display] font-black text-white">
                                            {i + 1}
                                        </span>
                                    </div>
                                    <p className="text-white/40 text-sm font-medium">Tap to reveal</p>
                                    <span className="text-xl">{emojis[i % emojis.length]}</span>
                                </div>

                                {/* BACK — Reason */}
                                <div
                                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colors[i % colors.length]} p-6 flex items-center justify-center`}
                                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                                >
                                    <div className="text-center">
                                        <span className="text-sm font-bold text-pink-300/80 mb-2 block">#{i + 1}</span>
                                        <p className="text-white/90 text-sm md:text-base leading-relaxed font-medium">
                                            {reason}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )
                })}
            </div>

            {/* Show More Button */}
            {revealedCount < reasons.length && (
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-10"
                >
                    <button
                        onClick={showMore}
                        className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40"
                    >
                        💕 Reveal More Reasons ({revealedCount}/{reasons.length})
                    </button>
                    <p className="text-white/30 text-xs mt-3">There's still {reasons.length - revealedCount} more to discover!</p>
                </motion.div>
            )}

            {/* All revealed celebration */}
            <AnimatePresence>
                {revealedCount >= reasons.length && Object.keys(flipped).length >= reasons.length && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center mt-12"
                    >
                        <motion.p
                            className="font-[Dancing_Script] text-3xl md:text-4xl text-pink-300"
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            🎉 You found all the reasons! But honestly, the list never ends... 💕
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
