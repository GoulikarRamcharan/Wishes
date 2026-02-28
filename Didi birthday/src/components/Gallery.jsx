import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// All 87 JPG photos from public/photos/ — sorted chronologically
const galleryItems = [
    // 2013-2015 — Earliest
    { file: '12_2013-12-01_08-06-21-PM.jpg', label: 'Where It All Began 🌸', desc: 'The very first chapter' },
    { file: '9_2014-04-26_12-57-25-PM.jpg', label: 'Growing Up ⭐', desc: 'Every day a new adventure' },
    { file: '2015-04-13_11-21-04-AM.jpg', label: 'Little Explorer 🌈', desc: 'Curious about everything' },

    // 2017
    { file: '20171222_213024.jpg', label: 'December Warmth 🎄', desc: 'Cozy winter moments' },
    { file: '20171222_213155.jpg', label: 'Holiday Cheer 🎅', desc: 'Festive evening joy' },
    { file: '20171222_213156.jpg', label: 'Winter Togetherness ❄️', desc: 'Warm hearts cold nights' },

    // 2018-2019
    { file: '14_IMG-20181225-WA0005.jpg', label: 'Christmas Joy 🎄', desc: 'Holiday smiles' },
    { file: '0_+91 78937 87939 20181229_214701.jpg', label: 'Year End Glow 🌟', desc: 'Shining bright' },
    { file: '13_IMG-20190121-WA0010.jpg', label: 'New Year Vibes 🎉', desc: 'Starting fresh' },
    { file: 'IMG-20190625-WA0000~2.jpg', label: 'Summer Fun ☀️', desc: 'Golden summer days' },
    { file: 'IMG-20190913-WA0000.jpg', label: 'Life in Bloom 🌺', desc: 'Beautiful inside and out' },
    { file: 'IMG-20191230-WA0004.jpg', label: 'Year End Memories 💫', desc: 'Another wonderful year' },

    // 2020
    { file: 'IMG-20200116-WA0004.jpg', label: 'Fresh Start 🌅', desc: 'New year, new memories' },
    { file: 'IMG-20200301-WA0002.jpg', label: 'March Magic ✨', desc: 'Spring vibes' },
    { file: 'IMG-20200301-WA0003.jpg', label: 'Sisterly Love 💕', desc: 'The bond that lasts forever' },
    { file: 'IMG-20200419-WA0015.jpg', label: 'Lockdown Laughs 😂', desc: 'Making the best of it' },
    { file: 'IMG-20200419-WA0015(1).jpg', label: 'Sweet Moments 🌷', desc: 'Precious and pure' },
    { file: 'IMG-20200505-WA0006.jpg', label: 'May Memories 🌸', desc: 'Beautiful moments' },
    { file: 'IMG_20200522_184314566.jpg', label: 'Evening Glow 🌇', desc: 'Golden hour magic' },
    { file: 'IMG_20200522_184318747_BURST000_COVER_TOP.jpg', label: 'Candid Queen 📸', desc: 'Caught in the moment' },

    // 2020-2021
    { file: 'IMG_20201213_124832.jpg', label: 'December Vibes ❄️', desc: 'Winter warmth' },
    { file: 'IMG-20210221-WA0022.jpg', label: 'Growing Graceful 🦋', desc: 'More beautiful every day' },
    { file: 'IMG-20210221-WA0022(1).jpg', label: 'Elegance 💎', desc: 'Naturally stunning' },
    { file: 'IMG_20210301_074003.jpg', label: 'Morning Glow ☀️', desc: 'Rise and shine' },

    // 2022
    { file: 'IMG_20220531_192109.jpg', label: 'Evening Star 🌟', desc: 'Shining in every light' },
    { file: 'IMG-20221202-WA0049.jpg', label: 'Birthday Month 🎂', desc: 'December celebrations' },
    { file: 'IMG-20221202-WA0050.jpg', label: 'Party Time 🎊', desc: 'Let the celebration begin' },
    { file: 'IMG-20221218-WA0025.jpg', label: 'Winter Queen 👑', desc: 'Stunning always' },
    { file: '20220813_183316.jpg', label: 'August Adventures 🌻', desc: 'Summer memories forever' },
    { file: '20220813_183402.jpg', label: 'Golden Afternoon ☀️', desc: 'Sun-drenched smiles' },

    // 2023
    { file: 'IMG-20231203-WA0016.jpg', label: 'December Diva 💎', desc: 'Born to shine' },
    { file: 'IMG-20231203-WA0019.jpg', label: 'Sweet Smile 😊', desc: 'That smile that lights up rooms' },
    { file: 'IMG-20231216-WA0041.jpg', label: 'Holiday Spirit 🎄', desc: 'Festive and fabulous' },
    { file: '20231016_101006.jpg', label: 'October Sunshine 🍂', desc: 'Autumn glow' },
    { file: '20231022_190136.jpg', label: 'Fall Evening 🌙', desc: 'Magical autumn nights' },

    // 2024
    { file: 'IMG-20240401-WA0009.jpg', label: 'April Blooms 🌷', desc: 'Springtime beauty' },
    { file: '20240521_115430.jpg', label: 'May Adventures 🌸', desc: 'Spring in full bloom' },
    { file: '20240521_115432.jpg', label: 'Candid Charm 📸', desc: 'Natural beauty captured' },
    { file: '20240521_115438.jpg', label: 'Sunshine Smile ☀️', desc: 'Brighter than the sun' },
    { file: '20240521_202451.jpg', label: 'Evening Magic 🌆', desc: 'Twilight beauty' },
    { file: '20240521_202500.jpg', label: 'Night Glow ✨', desc: 'Shining under the stars' },
    { file: '20240521_202502.jpg', label: 'Starlit Moment 🌟', desc: 'Every moment a treasure' },
    { file: '20240601_070949.jpg', label: 'June Morning ☀️', desc: 'Fresh new day' },
    { file: 'IMG-20240602-WA0059.jpg', label: 'Celebrations 🎉', desc: 'Life is a party' },
    { file: 'IMG-20240602-WA0091.jpg', label: 'Fun Times 🤩', desc: 'Living life to the fullest' },
    { file: 'IMG-20240602-WA0092.jpg', label: 'Sister Bond 💕', desc: 'Unbreakable connection' },
    { file: '20240915_144822.jpg', label: 'September Vibes 🍁', desc: 'Transitioning beautifully' },
    { file: '20241003_113853.jpg', label: 'October Days 🎃', desc: 'Fall magic' },
    { file: '20241020_104327.jpg', label: 'Autumn Queen 🍂', desc: 'Graceful in every season' },

    // 2025
    { file: '20250129_133227.jpg', label: 'January Glow 🌅', desc: 'New year new sparkle' },
    { file: '20250301_144408.jpg', label: 'March Vibes 🌸', desc: 'Spring energy' },
    { file: '20250301_144541.jpg', label: 'Radiant Didi ✨', desc: 'Glowing from within' },
    { file: 'IMG-20250301-WA0001.jpg', label: 'New Chapter 📖', desc: 'Every year is better' },
    { file: '20250527_091340.jpg', label: 'Morning Glory 🌅', desc: 'Beautiful beginnings' },
    { file: '20250612_161741.jpg', label: 'June Days 🌤️', desc: 'Bright and beautiful' },
    { file: '20250612_161744.jpg', label: 'Sunlit Smile 🌞', desc: 'Warmth in every photo' },
    { file: '20250612_171217.jpg', label: 'Golden Moment 🌻', desc: 'Pure gold' },
    { file: '20250612_171436.jpg', label: 'Evening Beauty 🌆', desc: 'Gorgeous as always' },
    { file: 'IMG-20250613-WA0046.jpg', label: 'Perfect Day 💫', desc: 'Everything is perfect' },
    { file: 'IMG-20250613-WA0047.jpg', label: 'Joy Overload 😍', desc: 'Pure happiness' },
    { file: 'IMG-20250613-WA0047~2.jpg', label: 'Double Joy 🥰', desc: 'Twice the happiness' },
    { file: 'IMG-20250613-WA0062.jpg', label: 'Squad Goals 👯', desc: 'Best memories together' },
    { file: 'IMG-20250613-WA0063.jpg', label: 'Golden Hour 🌇', desc: 'Sun-kissed moments' },
    { file: 'IMG-20250613-WA0064.jpg', label: 'Happiness 😊', desc: 'Living the dream' },
    { file: 'IMG-20250613-WA0065.jpg', label: 'Making Memories 📷', desc: 'Moments to treasure' },
    { file: 'IMG-20250613-WA0066.jpg', label: 'Together Forever 💕', desc: 'Side by side always' },
    { file: 'IMG-20250613-WA0070.jpg', label: 'Sparkle Queen ✨', desc: 'Born to sparkle' },
    { file: 'IMG-20250613-WA0071.jpg', label: 'Best Life 🌟', desc: 'Living her best life' },
    { file: 'IMG-20250717-WA0008.jpg', label: 'Summer Queen 👸', desc: 'Summertime radiance' },
    { file: 'IMG-20250717-WA0011.jpg', label: 'Sunshine Girl ☀️', desc: 'Brightening every day' },
    { file: 'IMG-20250717-WA0016.jpg', label: 'Unstoppable 💪', desc: 'She conquers everything' },
    { file: 'IMG-20250807-WA0036.jpg', label: 'August Vibes 🌺', desc: 'Every month gets better' },
    { file: '20251018_132928.jpg', label: 'October Glow 🍂', desc: 'Autumn beauty' },
    { file: '20251123_110301.jpg', label: 'November Shine 🌟', desc: 'Glowing through autumn' },
    { file: '20251123_112410.jpg', label: 'Cozy Vibes 🍂', desc: 'Warm and wonderful' },
    { file: '20251124_082241.jpg', label: 'Morning Radiance 🌅', desc: 'Dawn of a beautiful day' },
    { file: '20251124_082243.jpg', label: 'Early Bird ☀️', desc: 'Rise and shine queen' },
    { file: '20251124_093408.jpg', label: 'Picture Perfect 📷', desc: 'Every angle is stunning' },
    { file: '20251124_093413.jpg', label: 'Natural Beauty 🌺', desc: 'Effortlessly gorgeous' },
    { file: '20251124_093417.jpg', label: 'Pure Grace 🦋', desc: 'Elegant as always' },
    { file: '20251124_093421.jpg', label: 'Didi Vibes 💖', desc: 'The best sister energy' },
    { file: '20251124_093422.jpg', label: 'Heart of Gold 💛', desc: 'Kindness personified' },
    { file: '20251124_093423.jpg', label: 'Forever Beautiful 💎', desc: 'Timeless beauty' },
    { file: '20251124_173931.jpg', label: 'Evening Elegance 🌆', desc: 'Stunning at sunset' },
    { file: '20251124_173935.jpg', label: 'Twilight Queen 🌙', desc: 'Beautiful under any light' },
    { file: '20251125_134042.jpg', label: 'Cherished Moment 💕', desc: 'A memory to hold forever' },
    { file: 'Screenshot_20250807_113356_Photos.jpg', label: 'Captured Moments 📱', desc: 'Saved with love' },
]

// Gradient palette cycling
const gradients = [
    'from-pink-200 via-pink-300 to-rose-300',
    'from-sky-200 via-blue-200 to-cyan-200',
    'from-violet-200 via-purple-300 to-fuchsia-200',
    'from-orange-200 via-amber-200 to-yellow-200',
    'from-pink-300 via-rose-400 to-pink-500',
    'from-indigo-200 via-purple-200 to-violet-300',
    'from-emerald-200 via-teal-200 to-cyan-200',
    'from-amber-200 via-orange-200 to-red-200',
    'from-rose-200 via-pink-200 to-fuchsia-200',
    'from-blue-200 via-indigo-200 to-violet-200',
    'from-yellow-200 via-lime-200 to-green-200',
    'from-red-200 via-rose-200 to-pink-200',
]

export default function Gallery() {
    const [isSpread, setIsSpread] = useState(false)
    const [selected, setSelected] = useState(null)
    const [rotation, setRotation] = useState({ x: -15, y: 0 })
    const [isDragging, setIsDragging] = useState(false)
    const [autoRotate, setAutoRotate] = useState(true)
    const dragStart = useRef({ x: 0, y: 0, rotX: 0, rotY: 0 })
    const animRef = useRef(null)

    useEffect(() => {
        if (!autoRotate || isSpread) {
            cancelAnimationFrame(animRef.current)
            return
        }
        const animate = () => {
            setRotation(prev => ({ ...prev, y: prev.y + 0.3 }))
            animRef.current = requestAnimationFrame(animate)
        }
        animRef.current = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(animRef.current)
    }, [autoRotate, isSpread])

    const handleMouseDown = (e) => {
        if (isSpread) return
        setIsDragging(true)
        setAutoRotate(false)
        const clientX = e.touches ? e.touches[0].clientX : e.clientX
        const clientY = e.touches ? e.touches[0].clientY : e.clientY
        dragStart.current = { x: clientX, y: clientY, rotX: rotation.x, rotY: rotation.y }
    }

    const handleMouseMove = (e) => {
        if (!isDragging || isSpread) return
        const clientX = e.touches ? e.touches[0].clientX : e.clientX
        const clientY = e.touches ? e.touches[0].clientY : e.clientY
        const dx = clientX - dragStart.current.x
        const dy = clientY - dragStart.current.y
        setRotation({
            x: dragStart.current.rotX + dy * 0.3,
            y: dragStart.current.rotY + dx * 0.3,
        })
    }

    const handleMouseUp = () => {
        setIsDragging(false)
        if (!isSpread) setTimeout(() => setAutoRotate(true), 2000)
    }

    const getSphericalPosition = (index, total) => {
        const goldenRatio = (1 + Math.sqrt(5)) / 2
        const theta = (2 * Math.PI * index) / goldenRatio
        const phi = Math.acos(1 - (2 * (index + 0.5)) / total)
        const radius = 330
        const x = radius * Math.sin(phi) * Math.cos(theta)
        const y = radius * Math.cos(phi)
        const z = radius * Math.sin(phi) * Math.sin(theta)
        return { x, y, z }
    }

    const handleGlobeClick = () => {
        if (!isSpread) { setIsSpread(true); setAutoRotate(false) }
    }

    const handleCollapse = () => {
        setIsSpread(false); setAutoRotate(true)
    }

    const photoUrl = (file) => `/photos/${encodeURIComponent(file)}`
    const getGradient = (i) => gradients[i % gradients.length]

    // Keyboard nav for lightbox
    useEffect(() => {
        if (selected === null) return
        const handleKey = (e) => {
            if (e.key === 'ArrowRight') setSelected(s => s < galleryItems.length - 1 ? s + 1 : 0)
            if (e.key === 'ArrowLeft') setSelected(s => s > 0 ? s - 1 : galleryItems.length - 1)
            if (e.key === 'Escape') setSelected(null)
        }
        window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    }, [selected])

    return (
        <section id="gallery" className="relative py-20 md:py-32 px-4 overflow-hidden">
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-500/5 blur-3xl rounded-full -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-500/5 blur-3xl rounded-full" />

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-8"
            >
                <p className="text-pink-400/70 text-sm tracking-widest uppercase mb-3">📸 {galleryItems.length} Memories</p>
                <h2 className="font-[Playfair_Display] text-4xl md:text-6xl font-black bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
                    A Gallery of Your Glow
                </h2>
                <p className="text-white/40 text-lg mb-2">Every photo, a story. Every smile, a treasure.</p>
                <p className="text-white/30 text-sm">
                    {isSpread ? `All ${galleryItems.length} photos — click any to view full size!` : '🌐 Click the globe to explore — or drag to rotate!'}
                </p>
            </motion.div>

            {/* Toggle */}
            <div className="flex justify-center mb-8">
                <button
                    onClick={isSpread ? handleCollapse : handleGlobeClick}
                    className="px-6 py-3 rounded-2xl glass text-white/70 hover:text-white text-sm font-medium hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2"
                >
                    {isSpread ? <>🌐 Collapse to Globe</> : <>✨ Spread Gallery</>}
                </button>
            </div>

            <AnimatePresence mode="wait">
                {!isSpread ? (
                    <motion.div
                        key="globe"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        className="flex justify-center items-center"
                        style={{ perspective: '1400px' }}
                    >
                        <div
                            className="relative cursor-grab active:cursor-grabbing select-none"
                            style={{
                                width: '720px', height: '720px',
                                transformStyle: 'preserve-3d',
                                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                                transition: isDragging ? 'none' : 'transform 0.1s linear',
                            }}
                            onMouseDown={handleMouseDown}
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUp}
                            onMouseLeave={handleMouseUp}
                            onTouchStart={handleMouseDown}
                            onTouchMove={handleMouseMove}
                            onTouchEnd={handleMouseUp}
                            onClick={handleGlobeClick}
                        >
                            {[0, 45, 90, 135].map(deg => (
                                <div key={`ring-${deg}`}
                                    className="absolute top-1/2 left-1/2 w-[660px] h-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03]"
                                    style={{ transformStyle: 'preserve-3d', transform: `rotateY(${deg}deg)` }}
                                />
                            ))}
                            <div className="absolute top-1/2 left-1/2 w-[660px] h-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03]"
                                style={{ transformStyle: 'preserve-3d', transform: 'rotateX(90deg)' }}
                            />

                            {galleryItems.map((item, i) => {
                                const pos = getSphericalPosition(i, galleryItems.length)
                                return (
                                    <div key={i} className="absolute top-1/2 left-1/2 group"
                                        style={{
                                            transformStyle: 'preserve-3d',
                                            transform: `translate3d(${pos.x}px, ${pos.y}px, ${pos.z}px)`,
                                            width: '76px', height: '76px',
                                            marginLeft: '-38px', marginTop: '-38px',
                                        }}
                                    >
                                        <div
                                            className="w-full h-full rounded-xl overflow-hidden shadow-lg shadow-black/30 group-hover:shadow-pink-500/40 group-hover:scale-130 transition-all duration-300 border border-white/20"
                                            style={{
                                                transformStyle: 'preserve-3d',
                                                transform: `rotateY(${-rotation.y}deg) rotateX(${-rotation.x}deg)`,
                                                transition: isDragging ? 'transform 0.1s linear' : 'transform 0.1s linear, box-shadow 0.3s',
                                                backfaceVisibility: 'hidden',
                                            }}
                                        >
                                            <img src={photoUrl(item.file)} alt={item.label} className="w-full h-full object-cover" loading="lazy" />
                                        </div>
                                    </div>
                                )
                            })}

                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-gradient-to-r from-pink-500/15 to-purple-500/15 blur-3xl pointer-events-none" />
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="grid"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="max-w-7xl mx-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3 md:gap-4"
                    >
                        {galleryItems.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0, rotate: (i % 2 === 0 ? 1 : -1) * 30 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                transition={{ duration: 0.5, delay: Math.min(i * 0.025, 1.2), type: 'spring', damping: 15, stiffness: 100 }}
                                whileHover={{ y: -10, scale: 1.08, zIndex: 10, rotate: 2 }}
                                onClick={() => setSelected(i)}
                                className="relative cursor-pointer rounded-xl overflow-hidden group aspect-square"
                            >
                                <img src={photoUrl(item.file)} alt={item.label}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col items-center justify-end p-3">
                                    <span className="text-white font-bold text-xs text-center drop-shadow-lg leading-tight">{item.label}</span>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Lightbox */}
            <AnimatePresence>
                {selected !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4"
                        onClick={() => setSelected(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                            className="glass rounded-3xl p-4 md:p-6 max-w-3xl w-full shadow-2xl shadow-pink-500/10"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="rounded-2xl overflow-hidden mb-4 flex items-center justify-center bg-black/30" style={{ maxHeight: '70vh' }}>
                                <img
                                    src={photoUrl(galleryItems[selected].file)}
                                    alt={galleryItems[selected].label}
                                    className="max-w-full max-h-[70vh] object-contain rounded-2xl"
                                />
                            </div>
                            <h3 className="text-lg font-[Playfair_Display] font-bold text-white mb-1">
                                {galleryItems[selected].label}
                            </h3>
                            <p className="text-white/50 text-sm mb-5">{galleryItems[selected].desc}</p>
                            <div className="flex justify-between items-center">
                                <button onClick={() => setSelected(selected > 0 ? selected - 1 : galleryItems.length - 1)}
                                    className="px-5 py-2.5 rounded-xl bg-white/10 text-white/70 hover:bg-white/20 hover:text-white transition-all font-medium">← Prev</button>
                                <span className="text-white/30 text-xs">{selected + 1} / {galleryItems.length}</span>
                                <button onClick={() => setSelected(null)}
                                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-pink-500/20">Close ✕</button>
                                <button onClick={() => setSelected(selected < galleryItems.length - 1 ? selected + 1 : 0)}
                                    className="px-5 py-2.5 rounded-xl bg-white/10 text-white/70 hover:bg-white/20 hover:text-white transition-all font-medium">Next →</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
