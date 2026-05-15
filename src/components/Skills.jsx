import { useState, useEffect, useRef } from "react"
import { SKILLS } from "../data"

export default function Skills() {
    const ref = useRef(null)
    const [visible, setVisible] = useState(false)
    const [levels, setLevels] = useState(SKILLS.map(() => 0))

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !visible) {
                    setVisible(true)
                    SKILLS.forEach((skill, i) => {
                        setTimeout(() => {
                            setLevels((prev) => {
                                const next = [...prev]
                                next[i] = skill.level
                                return next
                            })
                        }, i * 180)
                    })
                }
            },
            { threshold: 0.3 }
        )
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [visible])

    return (
        <section id="habilidades" ref={ref} className="py-24 px-6 bg-slate-900/40">
            <div className="max-w-5xl mx-auto">

                <div className="mb-10">
                    <h2 className="text-3xl font-bold mb-2">
                        Mis <span className="text-cyan-400">Habilidades</span>
                    </h2>
                    <div className="w-12 h-0.5 bg-cyan-500" />
                </div>

                <div className="space-y-7">
                    {SKILLS.map((skill, i) => (
                        <div key={skill.name}>
                            <div className="flex justify-between text-sm mb-2.5">
                                <span className="text-slate-300 font-medium flex items-center gap-2.5">
                                    <span className="bg-slate-800 border border-slate-700 text-xs px-2 py-0.5 rounded font-mono text-cyan-300 min-w-8 text-center">
                                        {skill.icon}
                                    </span>
                                    {skill.name}
                                </span>
                                <span className="text-slate-400 tabular-nums">{levels[i]}%</span>
                            </div>
                            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                <div
                                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                                    style={{ width: `${levels[i]}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <p className="text-slate-600 text-xs mt-8 italic">
                    Porcentajes basados en mi nivel actual — En constante crecimiento
                </p>

            </div>
        </section>
    )
}