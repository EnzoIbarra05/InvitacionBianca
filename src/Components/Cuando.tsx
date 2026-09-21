import "./Cuando.css";
import { CalendarDays } from "lucide-react";

export default function Cuando() {
    return (
        <section className="cuando-container">

            <div className="cuando-content">

                <h2 className="cuando-titulo">
                    CUÁNDO?
                </h2>

                <div className="cuando-icono">
                    <CalendarDays size={55} strokeWidth={1.5} />
                </div>

                <p className="cuando-fecha">
                    24 DE OCTUBRE 2026
                </p>

                <div className="cuando-hora">
                    <span>|</span>
                    <p>21:00 HS</p>
                    <span>|</span>
                </div>

            </div>

        </section>
    );
}