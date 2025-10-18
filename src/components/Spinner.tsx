import './Styles/Spinner.css'

export default function Spinner() {

    const text = " - Libros - Cargando"
    const deg = 360 / text.length

  return (
    <div className="spinner-wrapper">
        <div className="text-wrapper">
            <h2>
                {
                    text.split("").map((letter, i) => 
                        <span key={i} style={{position: "absolute", transform: `rotate(${deg * i}deg)`}}>{letter}</span>
                    )
                }
            </h2>
        </div>
    </div>
  )
}
