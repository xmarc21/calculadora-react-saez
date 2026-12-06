function Display({ anterior, actual }) {
  return (
    <div className="display">
      <div id="valor-anterior">{anterior}</div>
      <div id="valor-actual">{actual}</div>
    </div>
  )
}

export default Display
