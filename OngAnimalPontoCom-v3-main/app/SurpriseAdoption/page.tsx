
"use client"
import { useState } from "react"
import styles from "./page.module.css"


const pets = [

{
name:"Luna",
image:"/images/luna.jpg",
age:"2 meses",
size:"Pequeno",
temperament:"curiosa e tranquila",
rescue:"Resgatada há dois dias"
},

{
name:"Rex",
image:"/images/rex.jpg",
age:"3 meses",
size:"Médio",
temperament:"brincalhão e carinhoso",
rescue:"Resgatado há um mês"
},

{
name:"Nina",
image:"/images/nina.jpg",
age:"6 meses",
size:"Médio",
temperament:"tranquila e carinhosa",
rescue:"Resgatada há duas semanas"
}

]

export default function SurpriseAdoption(){

const [loading,setLoading] = useState(false)
const [pet,setPet] = useState<any>(null)

const [showForm,setShowForm] = useState(false)
const [petName,setPetName] = useState("")
const [successMessage,setSuccessMessage] = useState(false)

function handlePlay(){

setLoading(true)

setTimeout(()=>{

const randomPet = pets[Math.floor(Math.random()*pets.length)]

setPet(randomPet)

setLoading(false)

},2000)

}

return(

<>


<header>

<nav className="navbar navbar-expand-lg navbar-dark">

<div className="container-fluid">

<a className="navbar-brand" href="/">

<div className="logo">
<img src="/images/Logo.png"/>
</div>

</a>

<button
className="navbar-toggler"
type="button"
data-bs-toggle="collapse"
data-bs-target="#mainMenu"


>

<span className="navbar-toggler-icon"></span> </button>

<div className="collapse navbar-collapse" id="mainMenu">

<ul className="navbar-nav ms-auto mb-2 mb-lg-0">

<li className="nav-item">
<a className="nav-link" href="/HowToHelp">COMO AJUDAR</a>
</li>

<li className="nav-item dropdown">

<a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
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

{!pet && (

<div className={styles.card}>

<h2>Adoção surpresa</h2>

<p>
Na adoção surpresa, você não escolhe o pet — é uma escolha feita de forma aleatória.
                Isso significa que o animal que será apresentado é uma surpresa, 
                tornando a experiência divertida e emocionante. 
                É uma maneira diferente de adotar, onde o coração se abre para o inesperado 
                e o carinho acontece sem planejamento.
</p>

<button className={styles.playButton} onClick={handlePlay}>
Play
</button>

</div>

)}

{pet && (

<div className={styles.petCard}>

<img src={pet.image} className={styles.petImage}/>

<div className={styles.petInfo}>

<h3>{pet.name}</h3>

<p>Idade: {pet.age}</p>
<p>Porte: {pet.size}</p>
<p>Temperamento: {pet.temperament}</p>

<p className={styles.rescueText}>{pet.rescue}</p>

<button
className={styles.adoptButton}
onClick={()=>{

setPetName(pet.name)
setShowForm(true)

}}


>

Adotar

</button>

</div>

</div>

)}

</main>


{loading && (

<div className={styles.loadingScreen}>

<div className={styles.spinner}></div>

<p>Carregando seu pet...</p>

</div>

)}



{successMessage && (

<div className={styles.successBox}>
Mensagem enviada🐾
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
onClick={()=>setShowForm(false)}

>

✕ </button>

</div>

<form
className={styles.form}
onSubmit={(e)=>{

e.preventDefault()

setShowForm(false)
setSuccessMessage(true)

setTimeout(()=>{
setSuccessMessage(false)
},3000)

}}

>

<label>Nome completo</label> <input type="text" required/>

<label>E-mail</label> <input type="email" required/>

<label>Telefone</label> <input
type="tel"
required
maxLength={11}
placeholder="Digite seu telefone"
onInput={(e:any)=>{
e.target.value = e.target.value.replace(/\D/g,'')
}}
/>

<label>Pet escolhido</label> <input type="text" value={petName} readOnly/>

<label>Por que deseja adotar?</label>

<textarea rows={4}></textarea>

<div className={styles.buttons}>

<button
type="button"
className={styles.cancel}
onClick={()=>setShowForm(false)}

>

Cancelar </button>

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
