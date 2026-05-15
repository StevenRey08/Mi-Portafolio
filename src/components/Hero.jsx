import { ChevronDown } from "lucide-react"
import { Me } from "../data"

export default function Hero({ onScroll }) {
    return (
        <section
            id="inicio"
            className="min-h-screen flex flex-col items-center justify-center px-6 pt-20 relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 opacity-60" />
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />

            <div className="relative z-10 text-center max-w-3xl">
                <div className="inline-block bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase animate-pulse">
                    {Me.role}
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 leading-tight">
                    Hola, soy{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">
                        {Me.name}
                    </span>
                </h1>

                <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto mb-8 leading-relaxed">
                    Aprendiendo a crear experiencias web modernas con{" "}
                    <span className="text-cyan-400 font-medium">React</span>,{" "}
                    <span className="text-yellow-400 font-medium">JavaScript</span> y{" "}
                    <span className="text-teal-400 font-medium">Tailwind CSS</span>.
                </p>

                <div className="flex gap-4 justify-center flex-wrap">
                    <button
                        onClick={() => onScroll("proyectos")}
                        className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 text-sm shadow-lg shadow-cyan-500/20"
                    >
                        Ver Proyectos
                    </button>
                    <button
                        onClick={() => onScroll("contacto")}
                        className="border border-slate-700 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 px-6 py-3 rounded-lg transition-all duration-200 text-sm"
                    >
                        Contáctame
                    </button>
                </div>
            </div>

            <button
                onClick={() => onScroll("sobre-mi")}
                className="absolute bottom-10 animate-bounce text-slate-600 hover:text-cyan-400 transition-colors"
            >
                <ChevronDown size={28} />
            </button>
        </section>
    )
}