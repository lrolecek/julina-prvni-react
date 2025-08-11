import {Hlavicka} from './components/Hlavicka/Hlavicka'
import {Paticka} from './components/Paticka/Paticka'
import {Obsah} from './components/Obsah/Obsah'

import {Osoba} from './components/Osoba/Osoba'

export function App() {
  return (
    <>
      <Osoba
        jmeno="Alena"
        prijmeni="Novakova"
        vek={23}
        jeRidic={true}
      />

      <Osoba
        jmeno="Jarda"
        prijmeni="Vomacka"
        vek={47}
        jeRidic={false}
      />

      <Hlavicka />
      <Obsah />
      <Paticka />
    </>
  )
}

export default App
