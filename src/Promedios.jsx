import { useState } from 'react'

function Promedios() {
  const [promedio, setPromedio] = useState('')
  const valor = parseFloat(promedio)
  const tieneValor = promedio.trim() !== ''
  const esNumero = !Number.isNaN(valor)
  const aprueba = esNumero && valor >= 6
  const reprueba = esNumero && valor < 6

  return (
    <section className="card">
      <h1>Promedio</h1>
      <label htmlFor="promedio-input">
        Promedio
        <input
          id="promedio-input"
          type="number"
          min="1"
          max="7.0"
          step="0.1"
          value={promedio}
          onChange={(event) => {
            const rawValue = event.target.value
            const value = rawValue.trim()

            if (value === '') {
              setPromedio('')
              return
            }

            if (value.startsWith('-')) {
              setPromedio('')
              return
            }

            const numberValue = parseFloat(value)
            if (Number.isNaN(numberValue)) {
              return
            }

            if (numberValue < 1) {
              setPromedio('1.0')
            } else if (numberValue > 7) {
              setPromedio('7.0')
            } else {
              setPromedio(value)
            }
          }}
          onKeyDown={(event) => {
            if (event.key === '-' || event.key === 'e' || event.key === 'E') {
              event.preventDefault()
            }
          }}
          placeholder="Ingresa tu nota"
        />
      </label>

      <p className={`resultado ${aprueba ? 'aprobado' : reprueba ? 'reprobado' : ''}`}>
        Su promedio es:{' '}
        {tieneValor && esNumero ? valor.toFixed(1) : tieneValor ? 'Valor inválido' : ''}
      </p>

      {aprueba && <p className="mensaje aprobado">App - ¡Felicidades, aprobaste!</p>}
      {reprueba && <p className="mensaje reprobado">Rep - Lo siento, reprobaste.</p>}
    </section>
  )
}

export default Promedios
