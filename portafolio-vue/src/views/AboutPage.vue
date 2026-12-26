<template>
    <div class="about">
        <div class="textAbout">
            <h1 class="titulo">Sobre mí</h1><br>
            <p>Soy profesor de música y doy clases desde hace unos 9 años. Enseñar me acostumbró
                a explicar temas difíciles con palabras simples, a planificar y a trabajar en equipo.
                También a mantener la calma bajo presión y a resolver imprevistos sin perder el foco.
                <br><br>
                Empecé a estudiar programación por mi cuenta en 2021, y en 2022 completé el primer año
                de Ingeniería en Informática en la Universidad Nacional Arturo Jauretche. Desde 2025
                curso la Tecnicatura Universitaria en Programación en la UTN, y espero recibirme
                a mediados de 2027.
                <br><br>
                Hoy me enfoco en el backend con Java y Spring Boot, con bases de datos relacionales
                (MySQL) y no relacionales (MongoDB). También hago frontend con TypeScript y React.</p>
        </div>
        <div class="textLearn">
            <h3><u>ESTUDIOS:</u></h3>
            <b><u>INFORMÁTICA:</u></b>
            <ul>
                <li>Tecnicatura Universitaria en Programación, Universidad Tecnológica Nacional (2025 - actualidad, egreso previsto 2027)</li>
                <li>JavaScript, programador web, Udemy (2024)</li>
                <li>Python, programador avanzado, Udemy (2024)</li>
                <li>Argentina Programa 4.0, Universidad Nacional de Luján (2023)</li>
                <li>Ingeniería en Informática, primer año completo, Universidad Nacional Arturo Jauretche (2022)</li>
            </ul>
            <b><u>DOCENCIA:</u></b>
            <ul>
                <li>Profesorado de Música, Escuela de Arte República de Italia (2011 - 2019)</li>
            </ul>
            
        </div>
        <h1 class="titulo">HABILIDADES</h1>
        <ul class="habilidades">
            <li><strong>Backend:</strong> Java, Spring Boot, JPA/Hibernate, Node.js, Python</li>
            <li><strong>Bases de datos:</strong> SQL, MySQL, MongoDB</li>
            <li><strong>Frontend:</strong> TypeScript, JavaScript, React, Vue, HTML, CSS</li>
            <li><strong>Herramientas:</strong> Git, GitHub, Postman, IntelliJ IDEA, VS Code</li>
        </ul>
    </div>
</template>

<script>
export default {
    name:'AboutPage'
}
</script>

<style scoped>
.about {
    background-image: url('@/assets/dev_3.jpg');
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    background-attachment: fixed; /* Fija la imagen en su lugar */
    min-height: 100vh;   /* Asegura que cubra el 100% de la altura de la pantalla */
    width: 100vw;       /* Asegura que cubra el 100% del ancho de la pantalla */
    overflow-x: hidden; /* Evita cualquier scroll horizontal innecesario */
    padding: 3px;
}

.habilidades {
    width: 80%;                           /* Mismo ancho que Estudios */
    text-align: left;
    list-style: none;                     /* Saca las viñetas */
    background-color: rgba(0, 0, 0, 0.5); /* Fondo negro con 50% de transparencia */
    color: white;
    padding: 15px;
    border-radius: 10px;
    margin: 20px auto;                    /* Centra el bloque */
}

.habilidades li {
    margin: 10px 0;                       /* Separa los renglones */
}

.about {
    color: white;

    opacity: 0;                              /* el titulo comienza invisible */
    animation: fadeIn 1s ease-out forwards;  /* duracion 1 segundos */
}
@keyframes fadeIn{
    to{
        opacity:1;                            /* aparece */
    }
}

.textLearn {
    width: 80%;
    text-align:left;
    background-color: rgba(0, 0, 0, 0.5); /* Fondo negro con 50% de transparencia */
    color: white;                         /* Color del texto en blanco */
    padding: 15px;                        /* Espacio interno alrededor del texto */
    border-radius: 10px;                  /* Bordes redondeados */
    margin: 20px auto;                    /* Margen externo para separar de otros elementos */
    
}

.textAbout p {
    width: 80%;
    text-align: justify;
    background-color: rgba(0, 0, 0, 0.5); /* Fondo negro con 50% de transparencia */
    color: white;                         /* Color del texto en blanco */
    padding: 15px;                        /* Espacio interno alrededor del texto */
    border-radius: 10px;                  /* Bordes redondeados */
    margin: 20px auto;                    /* Margen externo para separar de otros elementos */
    font-size: 1.3rem;
}

.titulo {
    border-radius: 10px;
    padding: 5px;
    background-color: transparent;/* Fondo transparente */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.9);

    color: #3493bc;
    font-family: 'Arial', sans-serif;
    text-shadow:
        -2px -2px 7px #000,   /* Sombra hacia la esquina superior izquierda (negra) */
        2px -2px 0 transparent,    /* Sombra hacia la esquina superior derecha (negra) */
        -2px 2px 0 #000,    /* Sombra hacia la esquina inferior izquierda (negra) */
        2px 2px 0 transparent;     /* Sombra hacia la esquina inferior derecha (negra) */
        position: relative;
    display: inline-block;
    margin: 20px auto;
}

.titulo::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 5px;
    background-color: #3065e9;
    bottom: 0;
    left: 0;
    transform: scaleX(0);
    transform-origin: bottom right;
    transition: transform 0.5s ease-out;
    border-radius: 5px;
}

.titulo:hover::after {
    transform: scaleX(1); /* Anima el subrayado al pasar el mouse */
    transform-origin: bottom left;
}


</style>