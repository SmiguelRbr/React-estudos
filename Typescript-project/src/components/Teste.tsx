import { useRef, useEffect, useState } from 'react'
import "./css/teste.css"

function Teste() {
  const [showTeste, setShowTeste] = useState(true)
  const teste1Ref = useRef<HTMLDivElement>(null)
  const teste2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el1 = teste1Ref.current
    const el2 = teste2Ref.current

    if (el1 && el2) { 
      if (showTeste === false) {
        el1.style.display = 'none'
        el2.style.display = 'block'
      } else {
        el1.style.display = 'block'
        el2.style.display = 'none'
      }
    }
  }, [showTeste])

    return (
        <>
            <div className="teste1" ref={teste1Ref}>
                <p >Teste1</p>
            </div>

            <div className="teste2" ref={teste2Ref}>
                <p>Teste2</p>
            </div>
        </>
    )
}

export default Teste