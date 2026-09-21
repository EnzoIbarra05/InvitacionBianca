
import "./Confirmacion.css";

export default function Confirmacion() {
    const telefono = "5492613092827";

    const mensaje = encodeURIComponent(
        "¡Hola Bianca! Quiero confirmar mi asistencia a tus 15 años 💜"
    );

    const whatsappUrl = `https://wa.me/${telefono}?text=${mensaje}`;

    return (
       <section className="confirmacion-container"> <div className="confirmacion-content"> <h2 className="confirmacion-titulo"> CONFIRMÁ TU ASISTENCIA </h2> <div className="confirmacion-divider"></div> <p className="confirmacion-texto"> Tu presencia hará que este día <br /> sea aún más especial. </p> <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="confirmacion-boton" > CONFIRMAR ASISTENCIA </a> </div> </section>
    );
}