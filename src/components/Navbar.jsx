import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Me } from "../data"

export default function Navbar({ active, onNav }) {
    const [open, setOpen] = useState(false)

    const links = [
        { id: "inicio", label: "Inicio" },
        { id: "sobre-mi", label: "Sobre mí" },
        { id: "habilidades", label: "Habilidades" },
        { id: "proyectos", label: "Proyectos" },
        { id: "contacto", label: "Contacto" },
    ]

    const handle = (id) => {
        onNav(id)
        setOpen(false)
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
            <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                <span className="text-cyan-400 font-bold text-xl font-mono">
                    {Me.name}
                </span>

                <div className="hidden md:flex gap-8">
                    {links.map(({ id, label }) => (
                        <button
                            key={id}
                            onClick={() => handle(id)}
                            className={`text-sm transition-all duration-200 ${active === id
                                    ? "text-cyan-400 font-semibold"
                                    : "text-slate-400 hover:text-slate-100"
                                }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>


                <button
                    className="md:hidden text-slate-300 hover:text-cyan-400"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {open && (
                <div className="md:hidden bg-slate-950 border-t border-slate-800 px-6 py-4 flex flex-col gap-4">
                    {links.map(({ id, label }) => (
                        <button
                            key={id}
                            onClick={() => handle(id)}
                            className="text-left text-slate-300 hover:text-cyan-400 text-sm"
                        >
                            {label}
                        </button>
                    ))}
                </div>
            )}
        </nav>
    )
}