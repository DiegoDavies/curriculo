const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('hidden') === false;
  mobileMenuButton.setAttribute('aria-expanded', String(isOpen));
  mobileMenuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenuButton.setAttribute('aria-expanded', 'false');
    mobileMenuButton.setAttribute('aria-label', 'Abrir menu');
  });
});

const themeToggle = document.getElementById('theme-toggle');
const themeToggleMobile = document.getElementById('theme-toggle-mobile');
const html = document.documentElement;

function toggleTheme() {
  if (html.classList.contains('dark')) {
    html.classList.remove('dark');
    themeToggle.classList.add('light');
    themeToggleMobile.classList.add('light');
    localStorage.setItem('theme', 'light');
  } else {
    html.classList.add('dark');
    themeToggle.classList.remove('light');
    themeToggleMobile.classList.remove('light');
    localStorage.setItem('theme', 'dark');
  }
}

themeToggle.addEventListener('click', toggleTheme);
themeToggleMobile.addEventListener('click', toggleTheme);

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  html.classList.add('dark');
  themeToggle.classList.remove('light');
  themeToggleMobile.classList.remove('light');
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    if (targetId === '#') { window.scrollTo({ top: 0 }); return; }

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.setAttribute('tabindex', '-1');
      targetElement.focus({ preventScroll: true });
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    }
  });
});

const sections = document.querySelectorAll('section');
sections.forEach(section => {
  section.classList.add('section-fade-in');
});

const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

sections.forEach(section => {
  observer.observe(section);
});

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.classList.add('shadow-md');
  } else {
    navbar.classList.remove('shadow-md');
  }
});

const nomeMeses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

document.querySelectorAll(".data-experiencia").forEach(el => {
    const [anoInicio, mesInicio] = el.dataset.inicio.split("-").map(Number);
    const inicio = new Date(anoInicio, mesInicio - 1);

    let fim;
    if (el.dataset.fim) {
        const [anoFim, mesFim] = el.dataset.fim.split("-").map(Number);
        fim = new Date(anoFim, mesFim - 1);
    } else {
        fim = new Date();
    }

    let anos = fim.getFullYear() - inicio.getFullYear();
    let meses = fim.getMonth() - inicio.getMonth();

    if (meses < 0) {
        anos--;
        meses += 12;
    }

    const inicioStr = `${nomeMeses[inicio.getMonth()]} de ${inicio.getFullYear()}`;
    const fimStr = el.dataset.fim ?
        `${nomeMeses[fim.getMonth()]} de ${fim.getFullYear()}` :
        "o momento";

    let duracao = "";
    if (anos > 0)
        duracao += `${anos} ano${anos > 1 ? 's' : ''}`;
    if (meses > 0) {
        if (duracao)
            duracao += " ";
        duracao += `${meses} ${meses > 1 ? 'meses' : 'mês'}`;
    }

    el.textContent = `${inicioStr} - ${fimStr} · ${duracao}`;
});

function formatarWhatsapp(e) {
  let valor = e.target.value.replace(/\D/g, "");

  if (valor.length > 11) {
    valor = valor.slice(0, 11);
  }

  if (valor.length <= 10) {
    valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  } else {
    valor = valor.replace(/^(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
  }

  e.target.value = valor;
}

function permitirSomenteNumeros(e) {
  const codigo = e.charCode ? e.charCode : e.keyCode;
  if (codigo < 48 || codigo > 57) {
    e.preventDefault();
  }
}

// Native FormSubmit navigation is preserved, including CAPTCHA and redirect.
const contactForm = document.querySelector('form');
const submitButton = contactForm?.querySelector('button[type="submit"]');
const formStatus = document.getElementById('form-status');
function resetFormState() {
  if (!submitButton) return;
  submitButton.disabled = false;
  submitButton.textContent = 'Enviar mensagem';
  contactForm.removeAttribute('aria-busy');
  formStatus.textContent = '';
}
contactForm?.addEventListener('submit', (event) => {
  if (!navigator.onLine) {
    event.preventDefault();
    formStatus.textContent = 'Sem conexão. Verifique sua internet e tente novamente.';
    return;
  }
  contactForm.setAttribute('aria-busy', 'true');
  submitButton.disabled = true;
  submitButton.textContent = 'Enviando...';
  formStatus.textContent = 'Aguarde o redirecionamento para a verificação de envio.';
  // Restore retry ability if the provider navigation does not complete.
  window.setTimeout(resetFormState, 15000);
});
window.addEventListener('pageshow', resetFormState);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.add('hidden');
    mobileMenuButton.setAttribute('aria-expanded', 'false');
    mobileMenuButton.setAttribute('aria-label', 'Abrir menu');
    mobileMenuButton.focus();
  }
});
const year = document.getElementById('copyright-year');
if (year) year.textContent = new Date().getFullYear();
