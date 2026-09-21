
import { useEffect, useState } from "react";
import "./Hero.css";

function Hero() {
    const targetDate = new Date("2026-10-24T00:00:00-03:00").getTime();

    const calculateTimeLeft = () => {
        const difference = targetDate - new Date().getTime();

        if (difference <= 0) {
            return {
                days: 0,
                hours: 0,
                minutes: 0,
                seconds: 0,
            };
        }

        return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / (1000 * 60)) % 60),
            seconds: Math.floor((difference / 1000) % 60),
        };
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Obtener invitado desde la URL
    const params = new URLSearchParams(window.location.search);
    const invitado = params.get("invitado");

    const nombreInvitado = invitado
        ? invitado
              .split("-")
              .map(
                  (nombre) =>
                      nombre.charAt(0).toUpperCase() + nombre.slice(1)
              )
              .join(" ")
        : "";

    return (
        <section className="hero-container">

            <div className="hero-img">
                <img
                    src="/img/quince.jpeg"
                    alt="Bianca Ailin - Mis 15 años"
                />
            </div>

            <div className="hero-info">

                {nombreInvitado && (
    <div className="hero-invitado">
        <span className="hero-invitado-label">INVITADOS</span>
        <span className="hero-invitado-nombres">
            {nombreInvitado}
        </span>
    </div>
)}

                <h1 className="hero-name">
                    Bianca Ailin
                </h1>

                <p className="hero-parrafo">
                    Mis 15 años
                </p>

                <div className="hero-divider"></div>

                <p className="hero-date">
                    24 · 10 · 2026
                </p>

                <div className="countdown">

                    <div className="countdown-item">
                        <span>{timeLeft.days}</span>
                        <small>DÍAS</small>
                    </div>

                    <div className="countdown-item">
                        <span>{timeLeft.hours}</span>
                        <small>HORAS</small>
                    </div>

                    <div className="countdown-item">
                        <span>{timeLeft.minutes}</span>
                        <small>MINUTOS</small>
                    </div>

                    <div className="countdown-item">
                        <span>{timeLeft.seconds}</span>
                        <small>SEGUNDOS</small>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;

