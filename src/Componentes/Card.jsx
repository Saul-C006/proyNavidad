export function Card(props) {
    return (
        <div className="card">
            <div className="card" style={{width: "20rem"}}>
                <img src={props.imagen} style={{width: "20rem", height: "15rem"}} className="card-img-top" alt="..."/>
                    <div className="card-body">
                        <h5 className="card-title">{props.titulo}</h5>
                        <p className="card-text">{props.descripcion}</p>
                        <a href="#" className="btn btn-primary">Visitar</a>
                    </div>
            </div>
        </div>
    );
}