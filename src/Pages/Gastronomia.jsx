
import { Card } from "../Componentes/Card";
import pavo from "../assets/pavo.jpeg";
import picana from "../assets/picana.jpeg";
import panetone from "../assets/panetone.jpeg";
import rosca from "../assets/roscanavideña.jpeg";
import turron from "../assets/turronnavideño.jpeg";
export function Gastronomia(props) {
    return (
        <>
        
        <div className="contenido" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', flexWrap: 'wrap', backgroundColor: "greenyellow"}}>
            <h1 style={{width: '100%', textAlign: 'center' , color: "white" , fontWeight: "bold"}}>GASTRONOMIA NAVIDEÑA</h1>
            <Card titulo="Pavo" descripcion="Carne tierna y aromática, rostizada lentamente hasta que la piel queda dorada. Se sirve como plato principal y suele estar relleno o glaseado. Es símbolo de abundancia y celebración." imagen={pavo}></Card>
            <Card titulo="Picana Boliviana" descripcion="Caldo festivo tradicional boliviano, preparado con varias carnes, choclo, papas, especias, vino o chicha. Es un plato cálido y profundo, pensado para compartir en familia en la medianoche." imagen={picana}></Card>
            <Card titulo="Panetone" descripcion="Pan dulce de masa esponjosa, con frutas confitadas o chispas de chocolate. Su aroma mantequilloso y ligero lo convierte en un clásico casi universal de la Navidad." imagen={panetone}></Card>
            <Card titulo="Rosca Navideña" descripcion="Pan dulce en forma circular, suave y aromático, decorado con azúcar o frutas. Representa prosperidad y continuidad, y suele servirse en desayunos o meriendas navideñas." imagen={rosca}></Card>
            <Card titulo="Turrón Navideño" descripcion="Dulce tradicional elaborado con miel, azúcar y almendras. Puede ser duro o blando, y es uno de los símbolos más antiguos de las fiestas, presente en muchas mesas alrededor del mundo." imagen={turron}></Card>
        </div>
        </>
        
    );
}