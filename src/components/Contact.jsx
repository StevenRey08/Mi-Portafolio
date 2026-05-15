import { useState } from "react"

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" })
    const [sent, setSent] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = () => {
        if (!form.name || !form.email || !form.message) return
        console.log("Formulario enviado:", form)
        setSent(true)
        setTimeout(() => setSent(false), 3000)
        setForm({ name: "", email: "", message: "" })
    }

    return (
        <section id="contacto" className="py-24 px-6 bg-slate-900/40">
            <div className="max-w-2xl mx-auto text-center">

                <div className="mb-10">
                    <h2 className="text-3xl font-bold mb-2">
                        ¿<span className="text-cyan-400">Hablamos?</span>
                    </h2>
                    <div className="w-12 h-0.5 bg-cyan-500 mx-auto" />
                </div>

                <p className="text-slate-400 mb-10 text-sm leading-relaxed">
                    Estoy abierto a oportunidades, colaboraciones o simplemente conectar con otros desarrolladores.
                </p>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-left space-y-5">
                    <div>
                        <label className="text-xs text-slate-500 uppercase tracking-wider block mb-2">Tu Nombre</label>
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            type="text"
                            placeholder="Juan Pérez"
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="text-xs text-slate-500 uppercase tracking-wider block mb-2">Email</label>
                        <input
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            type="email"
                            placeholder="juan@ejemplo.com"
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="text-xs text-slate-500 uppercase tracking-wider block mb-2">Mensaje</label>
                        <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            rows={4}
                            placeholder="¡Hola! Me gustaría colaborar contigo..."
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                        />
                    </div>
                    <button
                        onClick={handleSubmit}
                        className={`w-full font-bold py-3 rounded-lg transition-all duration-200 text-sm ${sent ? "bg-teal-500 text-white" : "bg-cyan-500 hover:bg-cyan-400 text-slate-950 hover:scale-[1.01]"
                            }`}
                    >
                        {sent ? "✓ ¡Mensaje enviado!" : "Enviar Mensaje"}
                    </button>
                </div>

            </div>
        </section>
    )
}