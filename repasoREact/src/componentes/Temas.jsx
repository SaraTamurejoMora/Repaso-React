
import data from "../data/temasReact.json";

function Temas(){
    return(
            <div>
      {data.temas.map((categoria) => (
        <div key={categoria.categoria}>
          <h2>{categoria.categoria}</h2>
          <p>{categoria.descripcion}</p>
          <ul>
            {categoria.items.map((item) => (
              <li key={item.id}>
                <strong>{item.titulo}:</strong> {item.detalle}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    )
}

export default Temas