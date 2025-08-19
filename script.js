// ===== FAQ interativo =====
document.querySelectorAll(".pergunta").forEach(item => {
    item.addEventListener("click", () => {
        const resposta = item.querySelector("p");
        resposta.style.display = resposta.style.display === "block" ? "none" : "block";
    });
});

// ===== Destacar link ativo no menu (scroll spy) =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 70;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("ativo");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("ativo");
        }
    });
});

// ===== Animação ao aparecer na tela =====
const elementos = document.querySelectorAll(".caixa-grande, .caixa-menor, .pergunta");

const aparecer = () => {
    const triggerBottom = window.innerHeight * 0.8;

    elementos.forEach(el => {
        const boxTop = el.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
            el.classList.add("show");
        } else {
            el.classList.remove("show");
        }
    });
};

window.addEventListener("scroll", aparecer);
aparecer();

// ===== Botão voltar ao topo =====
const btnTopo = document.createElement("button");
btnTopo.id = "btnTopo";
btnTopo.innerHTML = "⬆";
document.body.appendChild(btnTopo);

btnTopo.style.display = "none"; // inicia escondido

window.addEventListener("scroll", () => {
    btnTopo.style.display = window.scrollY > 300 ? "block" : "none";
});

btnTopo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
// ===== Botão "Ver mais" dentro das caixas =====
document.querySelectorAll(".btn-vermais").forEach(botao => {
    botao.addEventListener("click", () => {
        const itens = botao.nextElementSibling; // pega o .itens-ocultos logo após o botão
        itens.style.display = itens.style.display === "block" ? "none" : "block";
        
        // muda o texto do botão
        botao.textContent = itens.style.display === "block" ? "Ver menos" : "Ver mais";
    });
});
