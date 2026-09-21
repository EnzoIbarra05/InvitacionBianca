import { useState } from "react";
import "./Regalos.css";

export default function Regalos() {
    const [mostrarSobre, setMostrarSobre] = useState(false);

    return (
        <section className="regalos-container">
            <div className="regalos-content">

                <h2 className="regalos-titulo">REGALOS</h2>

                <div className="regalos-icono">
                    <svg
                        width="55"
                        height="55"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M4 10H20V20H4V10Z"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                        />

                        <path
                            d="M3 7H21V10H3V7Z"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                        />

                        <path
                            d="M12 7V20"
                            stroke="currentColor"
                            strokeWidth="1.4"
                        />

                        <path
                            d="M12 7H8.5C7.12 7 6 5.88 6 4.5C6 3.67 6.67 3 7.5 3C9.99 3 12 7 12 7Z"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                        />

                        <path
                            d="M12 7H15.5C16.88 7 18 5.88 18 4.5C18 3.67 17.33 3 16.5 3C14.01 3 12 7 12 7Z"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>

                <p className="regalos-texto">
                    Nada es más importante que tu presencia,
                    <br />
                    pero si deseas hacerme un presente
                    <br />
                    puedes depositarlo en la siguiente cuenta.
                </p>

                <button
                    className="regalos-boton"
                    onClick={() => setMostrarSobre(true)}
                >
                    VER SOBRE VIRTUAL
                </button>

            </div>

            {mostrarSobre && (
                <div
                    className="sobre-overlay"
                    onClick={() => setMostrarSobre(false)}
                >
                    <div
                        className="sobre-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="sobre-cerrar"
                            onClick={() => setMostrarSobre(false)}
                            aria-label="Cerrar"
                        >
                            ×
                        </button>

                        <div className="sobre-icono">
                            <svg
                                width="45"
                                height="45"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <rect
                                    x="3"
                                    y="5"
                                    width="18"
                                    height="14"
                                    rx="2"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                />
                                <path
                                    d="M3 7L12 13L21 7"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        <h3>Sobre virtual</h3>

                        <p className="sobre-subtitulo">
                            Si deseas hacerme un regalo,
                            <br />
                            puedes hacerlo a través de Mercado Pago.
                        </p>

                        <div className="alias-box">
                            <span>ALIAS</span>
                            <strong>bianca.i.mp</strong>
                        </div>

                        <p className="sobre-gracias">
                            ¡Muchas gracias por acompañarme
                            <br />
                            en este momento tan especial! ♡
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
}