import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const questions = [
    {
        question: "Morning Person or Night Owl? 🌙",
        optionA: { text: "☀️ Morning Person", emoji: "☀️", response: "Rise and shine, queen! You catch the sunrise while Tushi is still dreaming 😴" },
        optionB: { text: "🌙 Night Owl", emoji: "🌙", response: "Late night talks with Didi > everything. Tushi's favorite time! 🦉💕" },
    },
    {
        question: "Tea or Coffee? ☕",
        optionA: { text: "🍵 Chai All Day", emoji: "🍵", response: "A perfect cup of chai, just like you — warm, comforting, and everyone's favorite ☕💕" },
        optionB: { text: "☕ Coffee Addict", emoji: "☕", response: "Strong, bold, and keeps everyone going — literally YOU in a cup! ☕🔥" },
    },
    {
        question: "Mountains or Beach? 🏖️",
        optionA: { text: "🏔️ Mountains", emoji: "🏔️", response: "As high as your dreams and as stunning as the view. Tushi would follow you anywhere! 🏔️✨" },
        optionB: { text: "🏖️ Beach", emoji: "🏖️", response: "Sun, sand, and your beautiful smile — that's literally paradise! Tushi approves 🏖️🌊" },
    },
    {
        question: "Call or Text? 📱",
        optionA: { text: "📞 Call Me!", emoji: "📞", response: "Tushi's phone is always ON for Didi's call — day or night, rain or shine! 📞💕" },
        optionB: { text: "💬 Text Pls", emoji: "💬", response: "The paragraph-long texts Didi sends > any novel ever written 📚😂" },
    },
    {
        question: "Sweet or Spicy? 🌶️",
        optionA: { text: "🍰 Sweet Tooth", emoji: "🍰", response: "Sweet just like your soul! But Tushi already knew that 🍰💖" },
        optionB: { text: "🌶️ Spicy Life", emoji: "🌶️", response: "Bold, fiery, and impossible to ignore — just like Didi! Tushi can't handle the heat 🌶️😂" },
    },
    {
        question: "Movie Night or Go Out? 🎬",
        optionA: { text: "🎬 Cozy Movie Night", emoji: "🎬", response: "Blankets, snacks, and Didi's commentary > any cinema. Tushi's favorite plan ever! 🎬🍿" },
        optionB: { text: "🎉 Let's Go Out!", emoji: "🎉", response: "When Didi steps out, every place becomes VIP! Tushi's proud plus-one 🎉👑" },
    },
    {
        question: "Plan Everything or Wing It? ✈️",
        optionA: { text: "📋 Plan Everything", emoji: "📋", response: "Organized queen! Tushi just follows Didi's plan because it's always perfect 📋✨" },
        optionB: { text: "🎲 Wing It!", emoji: "🎲", response: "Spontaneous Didi = best Didi! The best memories with Tushi were never planned 🎲💫" },
    },
    {
        question: "Dogs or Cats? 🐾",
        optionA: { text: "🐶 Dog Person", emoji: "🐶", response: "Loyal, loving, and always happy to see you — dogs really ARE just like Didi! 🐶💕" },
        optionB: { text: "🐱 Cat Person", emoji: "🐱", response: "Independent, elegant, and a little mysterious — Didi IS a cat! Tushi is the clingy kitten 🐱😂" },
    },
    {
        question: "Early Reply or 'I'll Reply Later'? 💬",
        optionA: { text: "⚡ Instant Reply", emoji: "⚡", response: "Tushi's heart jumps every time Didi replies in 0.2 seconds! ⚡💕" },
        optionB: { text: "🐌 Reply Later...", emoji: "🐌", response: "Tushi: *sends 47 follow-up messages* 'DIDIII REPLY' 🐌😭😂" },
    },
    {
        question: "Dress Up or PJs All Day? 👗",
        optionA: { text: "👗 Dress Up!", emoji: "👗", response: "Fashion icon mode! Every outfit is a serve and Tushi takes notes 👗🔥" },
        optionB: { text: "🩳 PJs Forever", emoji: "🩳", response: "Even in PJs, Didi looks like a supermodel. Tushi's genes could NEVER 🩳😂💕" },
    },
    {
        question: "Cook or Order In? 🍕",
        optionA: { text: "👩‍🍳 Chef Mode", emoji: "👩‍🍳", response: "Didi's cooking = 5-star restaurant! Tushi is the happiest taste-tester 👩‍🍳🤤" },
        optionB: { text: "🍕 Zomato Please", emoji: "🍕", response: "Didi + Tushi + Delivery food + Movie = the ultimate combo! 🍕🎬💕" },
    },
    {
        question: "One Last Question: Best Sibling Ever? 💕",
        optionA: { text: "💕 Obviously YES", emoji: "💕", response: "CORRECT ANSWER! Tushi knew it all along — you are THE BEST Didi in the universe! 🏆💕👑" },
        optionB: { text: "💕 Absolutely YES", emoji: "💕", response: "ALSO CORRECT! There was never another answer — Tushi's Didi is literally THE BEST! 🎉💕🥇" },
    },
]

export default function ThisOrThat() {
    const [currentQ, setCurrentQ] = useState(0)
    const [selectedOption, setSelectedOption] = useState(null) // 'A' or 'B'
    const [answers, setAnswers] = useState([])
    const [showResults, setShowResults] = useState(false)

    const handleSelect = (option) => {
        setSelectedOption(option)
        setAnswers(prev => [...prev, { question: currentQ, answer: option }])
    }

    const handleNext = () => {
        if (currentQ < questions.length - 1) {
            setCurrentQ(prev => prev + 1)
            setSelectedOption(null)
        } else {
            setShowResults(true)
        }
    }

    const handleRestart = () => {
        setCurrentQ(0)
        setSelectedOption(null)
        setAnswers([])
        setShowResults(false)
    }

    const current = questions[currentQ]
    const progress = ((currentQ + (selectedOption ? 1 : 0)) / questions.length) * 100

    return (
        <section id="thisorthat" className="relative py-20 md:py-32 px-4 overflow-hidden">
            {/* BG */}
            <div className="absolute top-10 left-10 w-72 h-72 bg-pink-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />

            <div className="max-w-2xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <motion.div
                        className="text-5xl mb-4 inline-block"
                        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        🃏
                    </motion.div>
                    <p className="text-pink-400/70 text-sm tracking-widest uppercase mb-3">Let's Play!</p>
                    <h2 className="font-[Playfair_Display] text-4xl md:text-6xl font-black bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
                        This or That?
                    </h2>
                    <p className="text-white/40 text-lg">Didi Edition — Pick your side! 🎯</p>
                </motion.div>

                <AnimatePresence mode="wait">
                    {!showResults ? (
                        <motion.div
                            key={`q-${currentQ}`}
                            initial={{ opacity: 0, x: 80 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -80 }}
                            transition={{ duration: 0.4 }}
                        >
                            {/* Progress bar */}
                            <div className="mb-8">
                                <div className="flex justify-between text-xs text-white/40 mb-2">
                                    <span>Question {currentQ + 1} of {questions.length}</span>
                                    <span>{Math.round(progress)}%</span>
                                </div>
                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.5, ease: 'easeOut' }}
                                    />
                                </div>
                            </div>

                            {/* Question Card */}
                            <div className="glass rounded-3xl p-8 md:p-10">
                                <h3 className="font-[Playfair_Display] text-2xl md:text-3xl font-bold text-white text-center mb-8">
                                    {current.question}
                                </h3>

                                {/* Options */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                    {/* Option A */}
                                    <motion.button
                                        whileHover={{ scale: selectedOption ? 1 : 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => !selectedOption && handleSelect('A')}
                                        className={`relative p-6 rounded-2xl text-center transition-all duration-500 cursor-pointer ${selectedOption === 'A'
                                                ? 'bg-gradient-to-br from-pink-500/30 to-purple-500/30 border-2 border-pink-400/50 shadow-lg shadow-pink-500/20'
                                                : selectedOption === 'B'
                                                    ? 'bg-white/5 border-2 border-white/5 opacity-50'
                                                    : 'bg-white/5 border-2 border-white/10 hover:border-pink-400/30 hover:bg-white/10'
                                            }`}
                                    >
                                        <span className="text-4xl block mb-3">{current.optionA.emoji}</span>
                                        <span className="text-white font-semibold">{current.optionA.text}</span>
                                        {selectedOption === 'A' && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="absolute -top-2 -right-2 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white text-sm shadow-lg"
                                            >
                                                ✓
                                            </motion.div>
                                        )}
                                    </motion.button>

                                    {/* VS divider */}
                                    <div className="sm:hidden flex items-center justify-center">
                                        <span className="text-white/20 font-bold text-sm">— OR —</span>
                                    </div>

                                    {/* Option B */}
                                    <motion.button
                                        whileHover={{ scale: selectedOption ? 1 : 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => !selectedOption && handleSelect('B')}
                                        className={`relative p-6 rounded-2xl text-center transition-all duration-500 cursor-pointer ${selectedOption === 'B'
                                                ? 'bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-2 border-purple-400/50 shadow-lg shadow-purple-500/20'
                                                : selectedOption === 'A'
                                                    ? 'bg-white/5 border-2 border-white/5 opacity-50'
                                                    : 'bg-white/5 border-2 border-white/10 hover:border-purple-400/30 hover:bg-white/10'
                                            }`}
                                    >
                                        <span className="text-4xl block mb-3">{current.optionB.emoji}</span>
                                        <span className="text-white font-semibold">{current.optionB.text}</span>
                                        {selectedOption === 'B' && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="absolute -top-2 -right-2 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm shadow-lg"
                                            >
                                                ✓
                                            </motion.div>
                                        )}
                                    </motion.button>
                                </div>

                                {/* Response */}
                                <AnimatePresence>
                                    {selectedOption && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20, height: 0 }}
                                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                                            exit={{ opacity: 0 }}
                                            className="mt-4"
                                        >
                                            <div className="bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl p-5 border border-pink-500/10">
                                                <p className="text-white/80 text-center leading-relaxed">
                                                    {selectedOption === 'A' ? current.optionA.response : current.optionB.response}
                                                </p>
                                            </div>
                                            <div className="text-center mt-6">
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={handleNext}
                                                    className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl text-white font-semibold shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 transition-all"
                                                >
                                                    {currentQ < questions.length - 1 ? 'Next Question →' : '🎉 See Results!'}
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ) : (
                        /* ===== RESULTS ===== */
                        <motion.div
                            key="results"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, type: 'spring' }}
                            className="glass rounded-3xl p-8 md:p-12 text-center"
                        >
                            <motion.div
                                className="text-7xl mb-6"
                                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                🎉
                            </motion.div>
                            <h3 className="font-[Playfair_Display] text-3xl md:text-4xl font-black text-white mb-4">
                                You're One of a Kind, Didi!
                            </h3>
                            <p className="text-white/60 text-lg mb-8 leading-relaxed">
                                No matter what you pick — tea or coffee, mountains or beach —
                                <br />you make everything better just by being <em className="text-pink-300 not-italic font-semibold">YOU</em>.
                                <br />And Tushi loves every version of you! 💕
                            </p>

                            {/* Answer summary */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                                {answers.map((a, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.05, type: 'spring' }}
                                        className="bg-white/5 rounded-xl p-3 text-center"
                                    >
                                        <span className="text-2xl">
                                            {a.answer === 'A' ? questions[a.question].optionA.emoji : questions[a.question].optionB.emoji}
                                        </span>
                                        <p className="text-white/50 text-[10px] mt-1 leading-tight">
                                            {a.answer === 'A'
                                                ? questions[a.question].optionA.text.replace(/^[^\s]+ /, '')
                                                : questions[a.question].optionB.text.replace(/^[^\s]+ /, '')}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>

                            <motion.p
                                className="font-[Dancing_Script] text-2xl text-pink-300 mb-8"
                                animate={{ scale: [1, 1.03, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                With love from Tushi 💕
                            </motion.p>

                            <button
                                onClick={handleRestart}
                                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-pink-500/25"
                            >
                                🔄 Play Again!
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    )
}
