import { motion } from 'framer-motion'

export default function Footer() {
    const emojis1 = ['💕', '🎂', '✨', '🌸', '⭐']
    const emojis2 = ['🌈', '💖', '👑', '🦋', '🌺']

    return (
        <footer className="relative py-16 px-4 border-t border-white/5">
            {/* BG */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612] to-transparent" />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                {/* Top emojis */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex justify-center gap-4 text-2xl mb-6"
                >
                    {emojis1.map((e, i) => (
                        <motion.span
                            key={i}
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                        >
                            {e}
                        </motion.span>
                    ))}
                </motion.div>

                <p className="text-white/60 text-lg mb-2 font-light">
                    Made with infinite love by Tushi for the most amazing Didi in the world
                </p>
                <p className="font-[Dancing_Script] text-xl text-pink-300/60 mb-6 italic">
                    "Every year you grow more beautiful, more brilliant, more YOU." 🌟
                </p>

                {/* Bottom emojis */}
                <div className="flex justify-center gap-4 text-2xl mb-8">
                    {emojis2.map((e, i) => (
                        <motion.span
                            key={i}
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.15 }}
                        >
                            {e}
                        </motion.span>
                    ))}
                </div>

                <div className="text-xs text-white/20">
                    Crafted with 💕 by Tushi — Happy Birthday Didi! 🎂
                </div>
            </div>
        </footer>
    )
}
