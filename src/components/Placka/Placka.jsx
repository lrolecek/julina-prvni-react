import './Placka.css'

export function Placka({nazev, popis, cena, sleva, jeSkladem, jeNovinka}) {

  const cenasDph = cena * 1.21




  return (
    <div className="placka">
      <h2>{nazev}</h2>

      {
        jeNovinka
        ? <p>NOVINKA</p>
        : null
      }

      { jeNovinka && <p>NOVINKA</p> }

      <p>{popis}</p>
      <p><strong>{cenasDph} Kč</strong></p>
      <p>
        {
          /*
          ternarni operator
          podminka ? 'hodnota ano' : 'hodnota ne'
          */
          sleva > 0
          ? `Sleva ${sleva}%`
          : 'Na zboží není sleva'
        }
      </p>
      {
        jeSkladem
        ? <>
            <button>Koupit</button>
            <p>mame na to super vzhodnou nabidku</p>
          </>
        : <p>Není skladem</p>
      }

    </div>
  )
}



const osoba = {
  jmeno: 'Alena',
  vek: 19,
  ridicak: true,
}

// const jmeno = osoba.jmeno
// const vek = osoba.vek
// const ridicak = osoba.ridicak

const {jmeno, vek, ridicak} = osoba

console.log( jmeno )
console.log( vek )
console.log( ridicak )