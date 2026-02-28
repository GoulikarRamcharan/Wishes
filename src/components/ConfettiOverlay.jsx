import { useEffect, useRef } from 'react'

export default function ConfettiOverlay() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        let animationId
        const confetti = []

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()
        window.addEventListener('resize', resize)

        const colors = [
            '#f472b6', '#a855f7', '#fbbf24', '#34d399', '#60a5fa',
            '#fb923c', '#f87171', '#c084fc', '#e879f9', '#facc15'
        ]

        class ConfettiPiece {
            constructor() {
                this.x = Math.random() * canvas.width
                this.y = -20
                this.w = Math.random() * 10 + 5
                this.h = Math.random() * 6 + 3
                this.color = colors[Math.floor(Math.random() * colors.length)]
                this.speedY = Math.random() * 4 + 2
                this.speedX = (Math.random() - 0.5) * 4
                this.rotation = Math.random() * 360
                this.rotationSpeed = (Math.random() - 0.5) * 10
                this.opacity = 1
            }
            update() {
                this.y += this.speedY
                this.x += this.speedX
                this.rotation += this.rotationSpeed
                this.speedY += 0.05 // gravity
                this.opacity -= 0.003
            }
            draw() {
                ctx.save()
                ctx.translate(this.x, this.y)
                ctx.rotate((this.rotation * Math.PI) / 180)
                ctx.globalAlpha = Math.max(0, this.opacity)
                ctx.fillStyle = this.color
                ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h)
                ctx.restore()
            }
            isDead() {
                return this.y > canvas.height + 50 || this.opacity <= 0
            }
        }

        // Spawn confetti in bursts
        let spawnCount = 0
        const maxSpawns = 20
        const spawnInterval = setInterval(() => {
            if (spawnCount >= maxSpawns) {
                clearInterval(spawnInterval)
                return
            }
            for (let i = 0; i < 15; i++) {
                confetti.push(new ConfettiPiece())
            }
            spawnCount++
        }, 200)

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            for (let i = confetti.length - 1; i >= 0; i--) {
                confetti[i].update()
                confetti[i].draw()
                if (confetti[i].isDead()) {
                    confetti.splice(i, 1)
                }
            }
            animationId = requestAnimationFrame(animate)
        }
        animate()

        return () => {
            cancelAnimationFrame(animationId)
            clearInterval(spawnInterval)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[100] pointer-events-none"
        />
    )
}
