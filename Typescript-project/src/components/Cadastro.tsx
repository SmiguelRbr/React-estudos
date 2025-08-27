import { useRef, useEffect, useState } from 'react'
import './css/Auth.css'

function Cadastro() {
  const [animarCadastro, setAnimarCadastro] = useState(false);
  const formRef = useRef<HTMLFormElement>(null)
  const formRef2 = useRef<HTMLDivElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const texto1Ref = useRef<HTMLDivElement>(null)
  const texto2Ref = useRef<HTMLDivElement>(null)


  useEffect(() => {
    const texto1 = texto1Ref.current

    if(texto1){
      if(animarCadastro == true){
        texto1.style.display = ''
      } else {
        // Restaura elementos quando volta ao cadastro
        texto1.style.display = 'flex'
      }
    }
  })
  
  return (
    <div className='container'>


      <div className={`login ${animarCadastro ? "animado" : "reverso"}`} ref={formRef2}>
        <h1>Login</h1>

        <form action="" >
        <input type="email" placeholder='Email' required />
        <input type="password" placeholder='Senha' />


         <span>Não tem uma conta? <a href="#" onClick={(e) => {
            e.preventDefault();
            setAnimarCadastro(false); 
          }}>
            Clique Aqui
          </a></span>
        </form>

       
      </div>

      <div className={`texto1 ${animarCadastro ? "animado" : "reverso"}`} ref={texto1Ref} >
        <img src="https://img.freepik.com/vetores-gratis/profissionais-de-saude-de-desenhos-animados_23-2148909560.jpg" alt="" />
        <h3>Viva melhor! Melhore sua saúde aqui</h3>
      </div>

      <div className={`cadastro ${animarCadastro ? "animado" : "reverso"}`} >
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

      <div className={`texto2 ${animarCadastro ? "animado" : "reverso"}`} ref={texto2Ref}>
        <img src="https://img.freepik.com/vetores-gratis/medicos-e-enfermeiros-pormenorizados_52683-60321.jpg" alt="" />
          <h3>Algum Texto ai</h3>
        </div>
    </div>
  )
}

export default Cadastro