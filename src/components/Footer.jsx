import { Me } from "../data"

export default function Footer() {
    return (
        <footer className="py-8 px-6 text-center border-t border-slate-800">
            <p className="text-slate-600 text-xs">
                Construido con{" "}
                <span className="text-cyan-400">React</span> +{" "}
                <span className="text-yellow-400">JavaScript</span> +{" "}
                <span className="text-teal-400">Tailwind CSS</span>
                {" "}— {Me.name} © {new Date().getFullYear()}
            </p>
        </footer>
    )
}