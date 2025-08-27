import { useRef, useEffect, useState } from 'react'
import './css/Auth.css'

function Cadastro() {
  const [animarCadastro, setAnimarCadastro] = useState(false);
  const formRef = useRef<HTMLFormElement>(null)
  const formRef2 = useRef<HTMLDivElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const form = formRef.current
    const form2 = formRef2.current
    const h1 = h1Ref.current

    if(form && h1 && form2){
      if(animarCadastro == true){
        form.style.display = 'none'
        h1.style.display = 'none'
        form2.style.display = 'flex'
      }
    }
  })
  
  return (
    <div className='container'>


      <div className={`login ${animarCadastro ? "animado" : ""}`} ref={formRef2}>
        <h1>Login</h1>

        <form action="" >
        <input type="email" placeholder='Email' required />
        <input type="password" placeholder='Senha' />
        </form>
      </div>

      <div className={`texto1 ${animarCadastro ? "animado" : ""}`} >
        <img src="https://img.freepik.com/vetores-gratis/profissionais-de-saude-de-desenhos-animados_23-2148909560.jpg" alt="" />
        <h3>Viva melhor! Melhore sua saúde aqui</h3>
      </div>

      <div className={`cadastro ${animarCadastro ? "animado" : ""}`} >
        <h1 ref={h1Ref}>Cadastro</h1>

        <form action="" ref={formRef}>
        <input type="text" placeholder='Nome' required />
        <input type="email" placeholder='Email' required />
        <input type="password" placeholder='Senha' />
        <input type="password" placeholder='Confirmação de senha' />

        <span>Já tem uma conta  <a href="#" onClick={(e) => {
            e.preventDefault();
            setAnimarCadastro(true); 
          }}>
            Clique Aqui
          </a></span>
        </form>
      </div>

      <div className="texto2">
          <p>blaballalalala2</p>
        </div>
    </div>
  )
}

export default Cadastro