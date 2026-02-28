import { motion } from 'framer-motion'

export default function Message() {
    return (
        <section id="message" className="relative py-20 md:py-32 px-4 overflow-hidden">
            {/* BG Decoration circles */}
            <div className="absolute top-10 left-10 w-72 h-72 bg-pink-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />

            <div className="max-w-3xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-12"
                >
                    <motion.span
                        className="text-6xl inline-block"
                        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        💌
                    </motion.span>
                    <p className="text-pink-400/70 text-sm tracking-widest uppercase mb-3 mt-4">From the Heart</p>
                    <h2 className="font-[Playfair_Display] text-4xl md:text-6xl font-black bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 bg-clip-text text-transparent">
                        A Letter to My Didi
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
                >
                    {/* Sparkle decorations */}
                    <div className="absolute top-4 right-4 text-2xl opacity-30 animate-float">✨</div>
                    <div className="absolute bottom-4 left-4 text-2xl opacity-30 animate-float" style={{ animationDelay: '2s' }}>🌸</div>

                    <div className="space-y-5 text-white/70 leading-relaxed text-base md:text-lg font-light">
                        <p className="font-[Dancing_Script] text-2xl text-pink-300">Dear Didi,</p>

                        <p>
                            There aren't enough words in any language to tell you how much you mean to me.
                            You've been my <em className="text-pink-300 not-italic font-medium">superstar</em>,
                            my <em className="text-purple-300 not-italic font-medium">safe place</em>,
                            my <em className="text-amber-300 not-italic font-medium">best friend</em>, and my
                            greatest inspiration — all wrapped in one beautiful person.
                        </p>

                        <p>
                            Watching you grow from that tiny, perfect baby to the incredible human being you are today
                            has been the greatest privilege of my life. You make everything better just by being in it.
                        </p>

                        <p>
                            On this special day, I want you to know — the world is so much brighter because of you.
                            Keep shining, keep smiling, keep being the absolute queen that you are. 👑
                        </p>

                        <p>
                            Every smile you share lights up an entire room. Every challenge you face, you conquer with
                            grace and determination. You are not just my sister — you are my hero. 💪
                        </p>

                        <div className="pt-6 border-t border-white/10">
                            <p className="font-[Dancing_Script] text-xl text-pink-300">
                                With all my love, always 💕
                            </p>
                            <p className="text-sm text-white/40 mt-2 italic">Your little sibling</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
