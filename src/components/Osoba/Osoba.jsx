import './Osoba.css'

import {useState} from 'react'

export function Osoba({jmeno, prijmeni, vek, jeRidic}) {


  const [pocet, setPocet] = useState(1)

  function priKliknuti() {
    console.log('klik na osobu', jmeno, prijmeni )
    setPocet(pocet + 1)
    console.log(pocet)
  }

  return (
    <div className="osoba">
      <h2>{jmeno} {prijmeni}</h2>
      <p>Věk: {vek} let</p>
      {jeRidic && <p>Může řídit auto.</p>}

      <button onClick={priKliknuti}>Zobrazit detail</button>

      <h1>{pocet}</h1>
    </div>
  )
}

/*
click
dblClick
mouseover
mouseout
keydown
keyup
*/



