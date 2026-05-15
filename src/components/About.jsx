import { Apple, Mail, Code2, Layers, Zap, ExternalLink } from "lucide-react"
import { Me } from "../data"

export default function About() {
    const cards = [
        { icon: <Code2 size={20} />, label: "Código Limpio", desc: "Escribir código legible y organizado" },
        { icon: <Layers size={20} />, label: "Componentes", desc: "Arquitectura modular con React" },
        { icon: <Zap size={20} />, label: "Performance", desc: "Interfaces rápidas y eficientes" },
        { icon: <ExternalLink size={20} />, label: "Open Source", desc: "Aprendiendo en comunidad" },
    ]

    return (
        <section id="sobre-mi" className="py-24 px-6">
            <div className="max-w-5xl mx-auto">

                <div className="mb-10">
                    <h2 className="text-3xl font-bold mb-2">
                        Sobre <span className="text-cyan-400">Mí</span>
                    </h2>
                    <div className="w-12 h-0.5 bg-cyan-500" />
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="text-slate-400 leading-relaxed mb-4">{Me.bio1}</p>
                        <p className="text-slate-400 leading-relaxed mb-8">{Me.bio2}</p>

                        <div className="flex gap-5">

                            <a href={Me.github} className="text-slate-500 hover:text-cyan-400 transition-colors">
                                <Apple size={22} />
                            </a>

                            <a href={`mailto:${Me.email}`} className="text-slate-500 hover:text-cyan-400 transition-colors">
                                <Mail size={22} />
                            </a>

                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {cards.map((card, i) => (
                            <div
                                key={i}
                                className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-cyan-500/50 transition-all duration-200 hover:-translate-y-0.5 group cursor-default"
                            >
                                <div className="text-cyan-400 mb-3 group-hover:scale-110 transition-transform inline-block">
                                    {card.icon}
                                </div>
                                <p className="font-semibold text-sm text-slate-200 mb-1">{card.label}</p>
                                <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}