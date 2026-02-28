import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const confessionLines = [
    { text: "Hey Didi...", pause: 1200, style: "greeting" },
    { text: "I know I don't say this enough.", pause: 800, style: "normal" },
    { text: "Actually, I almost never say it.", pause: 800, style: "normal" },
    { text: "But today, I want to be honest.", pause: 1000, style: "normal" },
    { text: "", pause: 600, style: "break" },
    { text: "You are the one person who has seen me at my absolute worst...", pause: 1000, style: "normal" },
    { text: "...and still chose to love me anyway.", pause: 1000, style: "highlight" },
    { text: "", pause: 600, style: "break" },
    { text: "When I was scared, you were my shield. 🛡️", pause: 800, style: "normal" },
    { text: "When I was lost, you were my compass. 🧭", pause: 800, style: "normal" },
    { text: "When I was broken, you picked up every piece.", pause: 800, style: "normal" },
    { text: "And you never once asked for anything in return.", pause: 1000, style: "highlight" },
    { text: "", pause: 600, style: "break" },
    { text: "I remember all those nights you stayed up for me.", pause: 800, style: "normal" },
    { text: "All those times you fought my battles.", pause: 800, style: "normal" },
    { text: "All those moments you put my happiness before yours.", pause: 1000, style: "normal" },
    { text: "", pause: 600, style: "break" },
    { text: "The truth is...", pause: 1200, style: "normal" },
    { text: "I wouldn't be who I am without you.", pause: 1000, style: "highlight" },
    { text: "Not even close.", pause: 800, style: "emphasis" },
    { text: "", pause: 600, style: "break" },
    { text: "You are not just my sister.", pause: 800, style: "normal" },
    { text: "You are my first best friend. 👯", pause: 800, style: "normal" },
    { text: "My forever protector. 💪", pause: 800, style: "normal" },
    { text: "My loudest cheerleader. 📣", pause: 800, style: "normal" },
    { text: "My home away from home. 🏡", pause: 800, style: "normal" },
    { text: "My everything.", pause: 1200, style: "highlight" },
    { text: "", pause: 800, style: "break" },
    { text: "And if I had to choose a sister in every lifetime...", pause: 1000, style: "normal" },
    { text: "I would choose you.", pause: 1000, style: "highlight" },
    { text: "Every. Single. Time.", pause: 1200, style: "emphasis" },
    { text: "", pause: 800, style: "break" },
    { text: "Happy Birthday to the most incredible human on this planet. 🌍", pause: 1000, style: "normal" },
    { text: "I love you more than words could ever capture.", pause: 1000, style: "normal" },
    { text: "Today and always. 💕", pause: 1000, style: "highlight" },
    { text: "", pause: 600, style: "break" },
    { text: "— Tushi, who adores you endlessly 💌", pause: 0, style: "signature" },
]

function TypewriterLine({ text, style, onComplete }) {
    const [displayed, setDisplayed] = useState('')
    const indexRef = useRef(0)

    useEffect(() => {
        if (!text) {
            onComplete?.()
            return
        }
        const speed = style === 'greeting' ? 80 : style === 'highlight' ? 40 : 30
        const timer = setInterval(() => {
            indexRef.current++
            setDisplayed(text.slice(0, indexRef.current))
            if (indexRef.current >= text.length) {
                clearInterval(timer)
                onComplete?.()
            }
        }, speed)
        return () => clearInterval(timer)
    }, [text])

    const getClassName = () => {
        switch (style) {
            case 'greeting':
                return 'font-[Dancing_Script] text-3xl md:text-4xl text-pink-300'
            case 'highlight':
                return 'text-lg md:text-xl text-pink-200 font-semibold'
            case 'emphasis':
                return 'text-xl md:text-2xl font-bold bg-gradient-to-r from-pink-300 via-purple-300 to-amber-300 bg-clip-text text-transparent'
            case 'signature':
                return 'font-[Dancing_Script] text-xl text-pink-400/80 italic'
            case 'break':
                return 'h-4'
            default:
                return 'text-base md:text-lg text-white/70 font-light'
        }
    }

    if (style === 'break') return <div className="h-4" />

    return (
        <p className={`${getClassName()} leading-relaxed`}>
            {displayed}
            {displayed.length < text.length && (
                <span className="inline-block w-0.5 h-5 bg-pink-400 ml-1 animate-pulse" />
            )}
        </p>
    )
}

export default function TypewriterConfession() {
    const [currentLine, setCurrentLine] = useState(0)
    const [started, setStarted] = useState(false)
    const [completedLines, setCompletedLines] = useState([])
    const sectionRef = useRef(null)
    const bottomRef = useRef(null)

    // Start when section scrolls into view
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) {
                    setStarted(true)
                }
            },
            { threshold: 0.3 }
        )
        if (sectionRef.current) observer.observe(sectionRef.current)
        return () => observer.disconnect()
    }, [started])

    const handleLineComplete = (lineIndex) => {
        setCompletedLines(prev => [...prev, lineIndex])
        const pause = confessionLines[lineIndex]?.pause || 500
        setTimeout(() => {
            if (lineIndex < confessionLines.length - 1) {
                setCurrentLine(lineIndex + 1)
                // Auto-scroll to bottom
                setTimeout(() => {
                    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
                }, 100)
            }
        }, pause)
    }

    // Pick some random photos for background decoration
    const bgPhotos = [
        'IMG-20250613-WA0047.jpg',
        'IMG-20250717-WA0016.jpg',
        '20250301_144408.jpg',
        'IMG-20231203-WA0016.jpg',
    ]

    return (
        <section ref={sectionRef} id="confession" className="relative py-20 md:py-32 px-4 overflow-hidden">
            {/* BG Decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/[0.03] to-transparent" />
            <div className="absolute top-10 left-10 w-72 h-72 bg-pink-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

            {/* Floating background photos (very subtle) */}
            {bgPhotos.map((photo, i) => (
                <motion.div
                    key={i}
                    className="absolute w-32 h-32 rounded-2xl overflow-hidden opacity-[0.06]"
                    style={{
                        left: `${15 + i * 22}%`,
                        top: `${20 + (i % 3) * 25}%`,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                        duration: 8 + i * 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 1.5,
                    }}
                >
                    <img
                        src={`/photos/${encodeURIComponent(photo)}`}
                        alt=""
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                </motion.div>
            ))}

            <div className="max-w-3xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <motion.div
                        className="text-5xl mb-4 inline-block"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        📝
                    </motion.div>
                    <p className="text-pink-400/70 text-sm tracking-widest uppercase mb-3">Tushi's Confession</p>
                    <h2 className="font-[Playfair_Display] text-4xl md:text-6xl font-black bg-gradient-to-r from-purple-300 via-pink-300 to-rose-300 bg-clip-text text-transparent mb-4">
                        Things I Never Said...
                    </h2>
                    <p className="text-white/40 text-lg">Until now.</p>
                </motion.div>

                {/* Typewriter Container */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden min-h-[400px]"
                >
                    {/* Decorative elements */}
                    <div className="absolute top-4 right-6 text-2xl opacity-20 animate-float">✨</div>
                    <div className="absolute bottom-4 left-6 text-2xl opacity-20 animate-float" style={{ animationDelay: '3s' }}>💕</div>

                    {/* Top quote decoration */}
                    <div className="absolute top-6 left-8 text-5xl text-pink-500/10 font-serif">"</div>

                    <div className="space-y-3 mt-4">
                        {!started && (
                            <motion.p
                                className="text-white/30 text-center py-20 text-lg"
                                animate={{ opacity: [0.3, 0.7, 0.3] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                Scroll here to begin... 📝
                            </motion.p>
                        )}

                        {started && confessionLines.slice(0, currentLine + 1).map((line, i) => {
                            const isActive = i === currentLine
                            const isCompleted = completedLines.includes(i)

                            if (!isActive && !isCompleted) return null

                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {isActive && !isCompleted ? (
                                        <TypewriterLine
                                            text={line.text}
                                            style={line.style}
                                            onComplete={() => handleLineComplete(i)}
                                        />
                                    ) : (
                                        <p className={
                                            line.style === 'greeting' ? 'font-[Dancing_Script] text-3xl md:text-4xl text-pink-300' :
                                                line.style === 'highlight' ? 'text-lg md:text-xl text-pink-200 font-semibold' :
                                                    line.style === 'emphasis' ? 'text-xl md:text-2xl font-bold bg-gradient-to-r from-pink-300 via-purple-300 to-amber-300 bg-clip-text text-transparent' :
                                                        line.style === 'signature' ? 'font-[Dancing_Script] text-xl text-pink-400/80 italic' :
                                                            line.style === 'break' ? 'h-4' :
                                                                'text-base md:text-lg text-white/70 font-light'
                                        }>
                                            {line.style === 'break' ? null : line.text}
                                        </p>
                                    )}
                                </motion.div>
                            )
                        })}

                        <div ref={bottomRef} />
                    </div>

                    {/* Bottom quote decoration */}
                    <div className="absolute bottom-6 right-8 text-5xl text-pink-500/10 font-serif rotate-180">"</div>
                </motion.div>

                {/* Completion message */}
                {completedLines.length >= confessionLines.length && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="text-center mt-8"
                    >
                        <motion.p
                            className="text-white/40 text-sm"
                            animate={{ opacity: [0.4, 0.8, 0.4] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            Every word is true. Every single one. 💕
                        </motion.p>
                    </motion.div>
                )}
            </div>
        </section>
    )
}
