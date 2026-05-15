import { ExternalLink } from "lucide-react"
import { PROJECTS } from "../data"

export default function Projects() {
    const statusColors = {
        Completado: "bg-teal-500/20 text-teal-300 border-teal-500/30",
        "En Progreso": "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
        Próximamente: "bg-slate-700/50 text-slate-400 border-slate-600",
    }

    return (
        <section id="proyectos" className="py-24 px-6">
            <div className="max-w-5xl mx-auto">

                <div className="mb-10">
                    <h2 className="text-3xl font-bold mb-2">
                        Mis <span className="text-cyan-400">Proyectos</span>
                    </h2>
                    <div className="w-12 h-0.5 bg-cyan-500" />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {PROJECTS.map((project, i) => (
                        <div
                            key={i}
                            className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-cyan-500/40 transition-all duration-200 hover:-translate-y-1 group flex flex-col"
                        >
                            <div className="flex items-start justify-between mb-3 gap-2">
                                <h3 className="font-bold text-slate-100 group-hover:text-cyan-400 transition-colors text-sm leading-snug">
                                    {project.title}
                                </h3>
                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium border whitespace-nowrap shrink-0 ${statusColors[project.status]}`}>
                                    {project.status}
                                </span>
                            </div>
                            <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">{project.desc}</p>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="text-xs bg-slate-800 text-slate-400 px-2.5 py-1 rounded-md font-mono">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <a href={project.link} className="text-xs text-cyan-400/60 hover:text-cyan-400 transition-colors flex items-center gap-1 group/link">
                                <ExternalLink size={12} />
                                <span className="group-hover/link:underline">Ver proyecto</span>
                            </a>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}