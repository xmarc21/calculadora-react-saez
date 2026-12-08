function Boton({ texto, className, manejarClick }) {
  return (
    <button className={className} onClick={manejarClick}>{texto}</button>
  )
}

export default Boton
