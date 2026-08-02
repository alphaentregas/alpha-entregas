const header = document.querySelector("header");
const topo = document.getElementById("topo");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 50){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

    if(window.scrollY > 500){

        topo.style.display="flex";

    }else{

        topo.style.display="none";

    }

});

if (topo) {
    topo.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* ===========================
      MENU MOBILE
=========================== */

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("nav");

if (menuToggle && menu) {

    // Abre e fecha o menu
    menuToggle.addEventListener("click", () => {

        menu.classList.toggle("ativo");

        if (menu.classList.contains("ativo")) {

            menuToggle.innerHTML = "✕";
            menuToggle.setAttribute("aria-label", "Fechar menu");

        } else {

            menuToggle.innerHTML = "☰";
            menuToggle.setAttribute("aria-label", "Abrir menu");

        }

    });

    // Fecha o menu ao clicar em um link
    menu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("ativo");
            menuToggle.innerHTML = "☰";
            menuToggle.setAttribute("aria-label", "Abrir menu");

        });

    });

}

/* ========================= */
/* GALERIA - SWIPER */
/* ========================= */

const swiper = new Swiper(".galeriaSwiper",{

    loop:true,

    speed:800,

    spaceBetween:30,

    autoplay:{

        delay:4000,

        disableOnInteraction:false,

    },

    pagination:{

        el:".swiper-pagination",

        clickable:true,

    },

    navigation:{

        nextEl:".swiper-button-next",

        prevEl:".swiper-button-prev",

    },

    breakpoints:{

        0:{

            slidesPerView:1,

        },

        768:{

            slidesPerView:2,

        },

        1200:{

            slidesPerView:3,

        }

    }

});

/* ========================= */
/* GLIGHTBOX */
/* ========================= */

const lightbox = GLightbox({

    selector: ".glightbox",

    touchNavigation: true,

    loop: true,

    zoomable: true

});

/* ===========================
   FORMULÁRIO WHATSAPP
=========================== */

const formContato = document.getElementById("formContato");

if (formContato) {

    formContato.addEventListener("submit", function (e) {

        e.preventDefault();

        const nome = document.getElementById("nome").value;
        const mensagem = document.getElementById("mensagem").value;

        const texto = `Olá! Gostaria de solicitar um orçamento para uma entrega/coleta.

Nome: ${nome}

Mensagem:
${mensagem}`;

        const numero = "5547996799395";

        const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

        window.open(url, "_blank");

    });

}