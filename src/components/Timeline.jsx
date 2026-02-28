import { motion } from 'framer-motion'

const timelineData = [
    {
        year: 'Day 1',
        title: 'The Day Everything Changed 🌅',
        desc: 'The world got a little brighter, a little warmer, and infinitely more beautiful the moment you arrived. You were tiny, perfect, and already changing lives.',
        photo: '12_2013-12-01_08-06-21-PM.jpg',
        tags: ['Newborn', 'First Breath', 'Pure Magic'],
        dot: '🌸',
        gradient: 'from-pink-200 via-pink-300 to-rose-300',
    },
    {
        year: 'Age 1–3',
        title: 'First Steps, First Words 👣',
        desc: 'Every wobbly step, every mispronounced word, every giggle that filled the room. You were discovering the world one tiny adventure at a time.',
        photo: '2015-04-13_11-21-04-AM.jpg',
        tags: ['First Steps', 'Curious Soul', 'Pure Joy'],
        dot: '⭐',
        gradient: 'from-sky-200 via-blue-200 to-cyan-200',
    },
    {
        year: 'Age 5–10',
        title: 'School Days & Silly Phases 📚',
        desc: "Backpack bigger than you, the brightest smile in class. You tackled every subject, made wonderful friends, and lit up every room you walked into.",
        photo: '14_IMG-20181225-WA0005.jpg',
        tags: ['Scholar', 'Adventurer', 'Dreamer'],
        dot: '📚',
        gradient: 'from-violet-200 via-purple-300 to-fuchsia-200',
    },
    {
        year: 'Teen Years',
        title: 'Finding Your Wings 🦋',
        desc: "The years of passion, self-discovery, late-night talks, and figuring out who you truly are. Your personality bloomed like the most beautiful flower.",
        photo: 'IMG-20221218-WA0025.jpg',
        tags: ['Creative', 'Bold', 'Unstoppable'],
        dot: '🦋',
        gradient: 'from-orange-200 via-amber-200 to-yellow-200',
    },
    {
        year: 'Today 🎂',
        title: 'The Masterpiece You\'ve Become 👑',
        desc: 'Look at you now — confident, brilliant, radiant, and overflowing with grace. Every year has carved you into someone extraordinary. Happy Birthday, Didi!',
        photo: 'IMG-20250717-WA0016.jpg',
        tags: ['Iconic', 'Inspiring', 'My Didi 💕'],
        dot: '🎂',
        gradient: 'from-pink-300 via-rose-400 to-pink-500',
        isToday: true,
    },
]

function TimelineCard({ item, index }) {
    const isLeft = index % 2 === 0
    const photoUrl = `/photos/${encodeURIComponent(item.photo)}`

    return (
        <div className={`flex items-center gap-4 md:gap-8 mb-16 md:mb-24 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col md:flex-row`}>
            {/* Content */}
            <motion.div
                initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="flex-1 w-full"
            >
                <div className="glass rounded-3xl p-6 md:p-8 group hover:shadow-xl hover:shadow-pink-500/10 transition-all duration-500 hover:-translate-y-2">
                    {/* Photo */}
                    <div className={`relative w-full h-56 md:h-72 rounded-2xl overflow-hidden mb-6 group-hover:scale-[1.02] transition-transform duration-500`}>
                        <img
                            src={photoUrl}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            loading="lazy"
                        />
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        {item.isToday && (
                            <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 rounded-full text-xs font-bold text-pink-600 shadow-lg backdrop-blur-sm">
                                Today ✨
                            </div>
                        )}
                    </div>

                    {/* Text content */}
                    <div>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-300 border border-pink-500/20 mb-3">
                            {item.year}
                        </span>
                        <h3 className="font-[Playfair_Display] text-xl md:text-2xl font-bold text-white mb-3">
                            {item.title}
                        </h3>
                        <p className="text-white/60 leading-relaxed text-sm md:text-base mb-4">
                            {item.desc}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {item.tags.map(tag => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 rounded-full text-xs bg-white/5 text-white/50 border border-white/10 hover:bg-white/10 hover:text-white/80 transition-all cursor-default"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Timeline Dot */}
            <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
                className={`hidden md:flex flex-col items-center z-10 ${item.isToday ? 'animate-pulse-glow' : ''}`}
            >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl glass shadow-lg ${item.isToday ? 'ring-4 ring-pink-500/50 shadow-pink-500/30' : 'shadow-purple-500/10'}`}>
                    {item.dot}
                </div>
            </motion.div>

            {/* Spacer for the other side */}
            <div className="flex-1 hidden md:block" />
        </div>
    )
}

export default function Timeline() {
    return (
        <section id="timeline" className="relative py-20 md:py-32 px-4">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-pink-500/30 to-transparent hidden md:block" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-center mb-16 md:mb-24"
            >
                <p className="text-pink-400/70 text-sm tracking-widest uppercase mb-3">📖 Her Story</p>
                <h2 className="font-[Playfair_Display] text-4xl md:text-6xl font-black bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent mb-4">
                    A Journey Through Time
                </h2>
                <p className="text-white/40 text-lg max-w-lg mx-auto">
                    From the very first day to today — every moment tells a beautiful story.
                </p>
            </motion.div>

            <div className="max-w-5xl mx-auto">
                {timelineData.map((item, i) => (
                    <TimelineCard key={i} item={item} index={i} />
                ))}
            </div>
        </section>
    )
}
