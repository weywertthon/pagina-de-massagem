<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Serenita</title>
    <link rel="stylesheet" href="style.css">

     <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
     <style>
        *{
    margin: 0;
    padding: 0;
    text-decoration: none;
    box-sizing: border-box;


}
body {
    background-color: rgb(248, 191, 127);
    
}
.logo {
    position: fixed;
    padding: 0 100px;
    width: 1700px;
    height: 250px;
    justify-content: center;
}
.logo img {
    
    width: 1700px;
    height: 250px;
    object-fit:fill;
}

header h1 {
    position: absolute;
    padding: 28px 0;
    margin-left: 350px;
    color: rgb(152, 121, 80);
    font-family: arial, sans-serif;
    font-size: 60px;
    transition: 0.5s;
    cursor: pointer;
    z-index: 2;
}
header h1:hover{
    font-size: 70px;
}


header p {
    position: absolute;
    margin-left: 350px;
    bottom: 780px;
    font-size: 30px;
    font-family: arial, sans-serif;
    color: #836739;
    z-index: 2;
}

button {
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 10px 30px;
  margin-left: 450px;
  bottom: 700px;
  transition: 0.5s;
  position: absolute;
  font-size: 17px;
  cursor: pointer;
  background: #836739;
  border: none;
  color: #fff;
}

button:hover {
  letter-spacing: 0.25em;
  background: #e1c109;;
  color: #e1c109;
  box-shadow: 0 0 45px #e1c109;
}

button::before {
  content: '';
  position: absolute;
  inset: 2px;
  background: #836739;;
}

button span {
  position: relative;
  z-index: 1;
}

button i {
  position: absolute;
  inset: 0;
  display: block;
}

button i::before {
  content: '';
  position: absolute;
  border: 2px solid #e1c109;
  width: 7px;
  height: 4px;
  top: -3.5px;
  left: 80%;
  background: #222222;
  transform: translateX(-50%);
  transition: 0.5s;
}

button:hover i::before {
  width: 20px;
  left: 20%;
}

button i::after {
  content: '';
  position: absolute;
  border: 2px solid #e1c109;
  width: 7px;
  height: 4px;
  bottom: -3.5px;
  left: 20%;
  background: #222222;
  transform: translateX(-50%);
  transition: 0.5s;
}

button:hover i::after {
  width: 20px;
  left: 80%;
}

.benefits {
  display: grid;
  width: 70%;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  padding: 120px 0;
  bottom: 40px;
  left: 100px;
  position: absolute;
}

.benefit-card {
  background: linear-gradient(145deg, #e1c109, #836739);
  border: 1px solid #222222;
  border-radius: 30px;
  padding: 100px 10px;
  text-align: center;
  position: relative;
  overflow: hidden;
  transition: 0.5s ease;
}
.benefit-card::before{
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(90deg, #4c3c21, #c1a231c6, #714705db);
  border-radius: 30px;
  opacity: 0;
  z-index: -1;
}

.benefit-card:hover::before {
  opacity: 1;
}

.benefit-card:hover {
  transform: translateY(-10px);
  background: #c78407;
  cursor: pointer;
}

.benefit-card h3 {
  color: #ffeb11ec;
  line-height: 2.9;
  font-size: 30px;
}
p {
  color: #fff;
  font-family: Arial, Helvetica, sans-serif;
}

.form {
  width: 15%;
  height: 35%;
  position: absolute;
  background-color: rgb(158, 133, 64);
  display: flex;
  justify-content: center;
  border-radius: 30px;
  left: 1600px;
  bottom: 220px;
}

.input label{
  position: absolute;
  color: rgb(241, 220, 192);
  font-family: Arial, Helvetica, sans-serif;
  padding: 0 56px; 
}

input {
  padding: 12px 0;
  margin-top: 4px;
  outline: none;
  display: flex;
  align-items: center;
  
}

input:focus {
  border-color: #fedb17;
  box-shadow: 0 5px 8px rgba(245, 234, 31, 0.3),
    0 10px 20px rgba(242, 224, 21, 0.993),
    0 15px 40px rgba(187, 220, 19, 0.15),
    0 20px 60px rgba(200, 123, 47, 0.1);
    
}

.content {
 width: 100%;
 height: 20%;
 
}







     </style>
</head>

<body>
    <header>

        <div class="logo">
            <img src="./massa12 (1).png" alt="">
        </div>
        <h1>Serenita</h1>
        <p>Seu corpo merece amor</p>
        <button>
            <span>agende aqui</span><i></i>
        </button>
    </header>

    <section class="benefits conteiner">
        <article class="benefit-card">
            <h3>RELAXAMENTO</h3>
            <p>Você não precisa de mais um dia difícil, precisa de um momento de paz,
                seu corpo merece esse cuidado.
            </p>
        </article>

        <article class="benefit-card">
            <h3>BEM-ESTAR</h3>
            <p>Aqui, cada detalhe é pensado para proporcionar bem-estar, conforto e tranquilidade, porque você merece
                esse cuidado.
            </p>
        </article>

        <article class="benefit-card">
            <h3>QUALIDADE DE VIDA</h3>
            <p>Pare por um instante, respire fundo…
                Cuidar de você hoje é investir no seu amanhã.Mais equilíbrio, menos estresse.
            </p>
        </article>
    </section>

    <section class="form">
        
            <form class="input">
                <label for="nome">nome</label><br>
                <input type="text" id="nome" name="nome" placeholder="digite seu nome"><br>

                <label for="email">e-mail</label><br>
                <input type="email" id="email" name="email" placeholder="digite seu e-mail"><br>

                <label for="number">contato</label><br>
                <input type="nember" id="number" name="number" placeholder="deixe seu contato">

                <button class="submit">agendar</button>

            </form>
        
    </section>
</body>
<footer class="footer-conteiner">
  

    
</footer>
</html>