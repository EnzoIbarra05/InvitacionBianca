import "./Donde.css";

export default function Donde() {

    const abrirMaps = () => {
        window.open(
            "https://www.google.com/maps/search/?api=1&query=Quinta+Fermina+Eventos,+Acceso+Sur+-+Lateral+Este+4389,+Mendoza",
            "_blank"
        );
    };

    return (
        <section className="donde-container">

            <div className="donde-content">

                <h2 className="donde-titulo">
                    DÓNDE?
                </h2>

                <div className="donde-icono">
    🪩
</div>

                <h3 className="donde-lugar">
                    QUINTA FERMINA
                </h3>

                <p className="donde-direccion">
                    ACCESO SUR · LATERAL ESTE 4389
                </p>

                <button
                    className="donde-boton"
                    onClick={abrirMaps}
                >
                    CÓMO LLEGAR
                </button>

            </div>

        </section>
    );
}