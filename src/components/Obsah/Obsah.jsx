import {Placka} from '../Placka/Placka'

export function Obsah() {
  return (
    <main>
      <Placka
        nazev="Pracka"
        popis="Pere pradlo a zdima."
        cena={9790}
        sleva={20}
        jeSkladem={true}
        jeNovinka={true}
      />
      <Placka
        nazev="Zehlicka"
        popis="Hladi vlnky na obleceni"
        cena={2490}
        sleva={0}
        skladem={false}
        novinka={false}
      />
    </main>
  )
}
