"use client"
import { useState } from "react"
import styles from "./page.module.css"

export default function RegularAdoption() {

  const [showForm, setShowForm] = useState(false)
  const [petName, setPetName] = useState("")
  const [successMessage, setSuccessMessage] = useState(false)

  function openForm(name: string) {
    setPetName(name)
    setShowForm(true)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    setShowForm(false)
    setSuccessMessage(true)

    setTimeout(() => {
      setSuccessMessage(false)
    }, 3000)
  }

  return (
    <>
      
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark">
          <div className="container-fluid">

            <a className="navbar-brand" href="/">
              <div className="logo">
                <img src="/images/Logo.png" alt="Logo AnimalPontoCom" />
              </div>
            </a>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainMenu"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="mainMenu">
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

                <li className="nav-item">
                  <a className="nav-link" href="/HowToHelp">COMO AJUDAR</a>
                </li>

                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                    ADOÇÃO
                  </a>

                  <ul className="dropdown-menu">
                    <li>
                      <a className="dropdown-item" href="/RegularAdoption">
                        Adoção normal
                      </a>
                    </li>

                    <li>
                      <a className="dropdown-item" href="/SurpriseAdoption">
                        Adoção surpresa
                      </a>
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/Events">EVENTOS</a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/AboutUs">SOBRE NÓS</a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/BePartner">SEJA PARCEIRO</a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/Faqs">FAQ</a>
                </li>

                <li className="search-icon">
                  <a href="/Search">
                    <i className="fas fa-search ms-3"></i>
                  </a>
                </li>

              </ul>
            </div>

          </div>
        </nav>
      </header>


      
      <main className={styles.container}>

        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1>Adote com consciência</h1>

              <p>
                A adoção responsável é um gesto de amor que transforma vidas.
                Ao adotar, você assume o compromisso de cuidar, proteger e
                oferecer um lar seguro para um animal que precisa de carinho.
                Mais do que companhia, você estará dando uma nova chance de vida.
              </p>
            </div>
          </div>
        </section>


       
        {[
          { name: "Rex", idade: "3 meses", porte: "Médio", temp: "brincalhão e carinhoso", img: "rex.jpg", rescue: true },
          { name: "Luna", idade: "2 meses", porte: "Pequeno", temp: "dócil e brincalhona", img: "luna.jpg" },
          { name: "Thor", idade: "1 ano", porte: "Grande", temp: "protetor e leal", img: "thor.jpg" },
          { name: "Nina", idade: "6 meses", porte: "Médio", temp: "tranquila e carinhosa", img: "nina.jpg" },
          { name: "Bidu", idade: "4 meses", porte: "Pequeno", temp: "brincalhão", img: "bidu.jpg" }
        ].map((pet) => (
          <div key={pet.name} className={styles.petCard}>

            <img
              src={`/images/${pet.img}`}
              alt={pet.name}
              className={styles.petImage}
            />

            <div className={styles.petInfo}>
              <h3>{pet.name}</h3>
              <p>Idade: {pet.idade}</p>
              <p>Porte: {pet.porte}</p>
              <p>Temperamento: {pet.temp}</p>

              {pet.rescue && (
                <p className={styles.rescueText}>Resgatado há um mês</p>
              )}

              <button
                className={styles.adoptButton}
                onClick={() => openForm(pet.name)}
              >
                Adotar
              </button>

            </div>
          </div>
        ))}

      </main>


      
      {successMessage && (
        <div className={styles.successBox}>
          Mensagem enviada com sucesso! 🐾
          <br />
          Entraremos em contato!
        </div>
      )}


     
      {showForm && (
        <div className={styles.modalOverlay}>

          <div className={styles.modal}>

            <div className={styles.modalHeader}>
              <h2>Formulário de Adoção - {petName}</h2>

              <button
                className={styles.closeButton}
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>

              <label>Nome completo</label>
              <input type="text" required />

              <label>E-mail</label>
              <input type="email" required />

              <label>Telefone</label> <input
                type="tel"
                required
                maxLength={11}
                placeholder="Digite seu telefone"
                onInput={(e:any)=>{
                e.target.value = e.target.value.replace(/\D/g,'')
                }}
                />

              <label>Pet escolhido</label>
              <input type="text" value={petName} readOnly />

              <label>Por que deseja adotar?</label>
              <textarea rows={4}></textarea>

              <div className={styles.buttons}>

                <button
                  type="button"
                  className={styles.cancel}
                  onClick={() => setShowForm(false)}
                >
                  Cancelar
                </button>

                <button type="submit" className={styles.send}>
                  Enviar
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

     
      <div className="faixa-inferior"></div>

    </>
  )
}