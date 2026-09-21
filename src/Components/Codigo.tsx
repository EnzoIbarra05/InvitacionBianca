import "./Codigo.css";

export default function Codigo() {
    return (
        <section className="codigo-container">
            <div className="codigo-content">

                <h2 className="codigo-titulo">CODIGO DE VESTIMENTA</h2>

                <div className="codigo-icono">
                    <svg
                        width="55"
                        height="55"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M6 3H18L21 8L12 21L3 8L6 3Z"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M3 8H21"
                            stroke="currentColor"
                            strokeWidth="1.4"
                        />
                        <path
                            d="M8 3L7 8L12 21L17 8L16 3"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M7 8L12 3L17 8"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>

                <p className="codigo-elegante">
                    FORMAL/ELEGANTE
                </p>

                <div className="codigo-divider"></div>

                

            </div>
        </section>
    );
}