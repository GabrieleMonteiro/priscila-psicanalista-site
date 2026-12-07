
// =========================================
// CONFIGURAÇÕES DO SITE
// =========================================

const SITE_CONFIG = {
  whatsapp: "5511983122680",

  whatsappMessage: {
    pt: "Olá, gostaria de marcar uma consulta!",
    en: "Hello, I would like to schedule an appointment!"
  },

  instagram: "https://www.instagram.com/psique.autoconhecimento?exln=N3JmcGExbGZvZ2Uw",

  address: "Alameda Prof. Lucas Nogueira Garcez, 2630 - Jardim Paulista, Atibaia - SP, 12947-000",

  googleReviewsUrl: "https://share.google/Ed6hcndH3ZEnP3c6x",

  googleReviewsEmbedUrl: ""
};


// =========================================
// DICIONÁRIO DE TRADUÇÃO
// =========================================

const translations = {
  en: {
    // Acessibilidade e navegação
    "Pular para o conteúdo": "Skip to content",
    "Priscila, página inicial": "Priscila, home page",
    "Espaço para a logo da Priscila": "Space for Priscila's logo",
    "Logo de Priscila": "Priscila's logo",
    "Navegação principal": "Main navigation",
    "Abrir menu": "Open menu",
    "Fechar menu": "Close menu",
    "Navegar pelas seções": "Navigate through sections",
    "Navegar pela página": "Navigate the page",

    "Início": "Home",
    "Sobre mim": "About me",
    "A psicanálise": "Psychoanalysis",
    "Atendimento": "Appointments",
    "Como funciona": "How it works",
    "Você também merece ser prioridade": "You also deserve to be a priority",
    "Avaliações": "Reviews",
    "Localização": "Location",

    "Agendar conversa": "Schedule a conversation",

    // Início
    "Um espaço de escuta e acolhimento": "A space for listening and support",
    "Se cuidar faz bem.": "Taking care of yourself feels good.",
    "Cuidar da mente": "Taking care of your mind",
    "é o começo de tudo.": "is where it all begins.",
    "Um convite para olhar para si com mais atenção, compreender sua história e encontrar espaço para aquilo que você sente.": "An invitation to look within, understand your story, and make room for what you feel.",
    "Quero agendar uma consulta": "I would like to schedule an appointment",
    "Conheça meu trabalho": "Discover my work",
    "Atendimentos presenciais e online": "In-person and online sessions",
    "um tempo": "some time",
    "para": "for",
    "você": "yourself",
    "Escuta • Presença • Cuidado": "Listening • Presence • Care",
    "Role para conhecer a Priscila": "Scroll to discover Priscila",
    "role para descobrir": "scroll to discover",

    // Novas seções
    "Credenciais": "Credentials",
    "Formação e trajetória": "Education and professional background",
    "Minhas": "My",
    "credenciais.": "credentials.",
    "Conheça os documentos de associação ao Conselho Brasileiro de Psicanálise Clínica (CBPC).": "Explore my membership documents from the Brazilian Council of Clinical Psychoanalysis (CBPC).",
    "Credencial — frente": "Credential — front",
    "Credencial — verso": "Credential — back",
    "Certificado de associado": "Membership certificate",
    "Ampliar documento": "View full document",
    "Escolha o endereço de atendimento presencial mais perto de você.": "Choose the in-person consultation location nearest to you.",
    "Unidade 1": "Location 1",
    "Unidade 2": "Location 2",
    "Conecte-se comigo": "Connect with me",
    "Onde me encontrar": "Where to find me",
    "Onde me": "Where to",
    "encontrar.": "find me.",
    "Conheça também meus perfis nas plataformas de atendimento e informações profissionais.": "Explore my profiles on professional information and appointment platforms.",
    "Conheça meu perfil profissional": "Explore my professional profile",

    // Sobre mim
    "Prazer, sou a Priscila": "Nice to meet you, I'm Priscila",
    "Por trás de cada história,": "Behind every story,",
    "existe alguém que pode ajudar você a encontrar novos caminhos.": "there is someone who can help you find new paths.",

    "01 / Sobre mim": "01 / About me",
    "02 / Onde me localizar": "02 / Where to find me",
    "03 / Especialidade": "03 / Specialty",

    "Quem sou eu?": "Who am I?",
    "Me chamo Priscila e sou psicanalista e palestrante. Acredito na importância de um espaço em que cada pessoa possa falar livremente, no seu próprio tempo, sem julgamentos.": "My name is Priscila, and I am a psychoanalyst and speaker. I believe in the importance of a space where everyone can speak freely, at their own pace, without judgment.",
    "Meu trabalho é oferecer uma escuta atenta e acolhedora, respeitando a singularidade de cada trajetória e construindo, junto com você, um espaço de reflexão.": "My work is to offer attentive and supportive listening, respecting each person's unique journey and creating a space for reflection together with you.",
    "Formação - CEP/Mackenzie/Libano": "Education - CEP/Mackenzie/Lebanon",
    "Registro de associação - CBPC: 2022-6037": "Association registration - CBPC: 2022-6037",
    "Vamos conversar": "Let's talk",

    "Onde me localizar": "Where to find me",
    "Um ambiente pensado": "A space designed",
    "para acolher.": "to welcome you.",
    "Os encontros presenciais acontecem em um espaço preparado para proporcionar privacidade, tranquilidade e conforto.": "In-person sessions take place in a space designed to provide privacy, peace, and comfort.",
    "Também são realizados atendimentos online, para que você possa cuidar de si de onde estiver.": "Online sessions are also available, allowing you to take care of yourself wherever you are.",
    "Ver localização": "View location",

    "Especialidade": "Specialty",
    "Conhecer a si também": "Knowing yourself is also",
    "é uma forma de cuidado.": "a form of self-care.",
    "A psicanálise propõe um espaço de fala e escuta, no qual pensamentos, sentimentos e experiências podem ser explorados com atenção.": "Psychoanalysis offers a space for speaking and listening, where thoughts, feelings, and experiences can be explored with care.",
    "Cada processo é singular: não existe uma fórmula pronta, mas um percurso construído a partir da história de cada pessoa.": "Every process is unique. There is no ready-made formula, but rather a journey shaped by each person's story.",
    "Entenda a psicanálise": "Understand psychoanalysis",

    "Escolher apresentação": "Choose a presentation",
    "Slide 1": "Slide 1",
    "Slide 2": "Slide 2",
    "Slide 3": "Slide 3",
    "Slide anterior": "Previous slide",
    "Próximo slide": "Next slide",

    // Frase de destaque
    "Você não precisa ter todas as respostas para dar o primeiro passo.": "You don't need to have all the answers to take the first step.",
    "Permita-se começar de onde está.": "Allow yourself to begin where you are.",

    // Psicanálise
    "Um olhar para dentro": "A look within",
    "O que é a": "What is",
    "psicanálise?": "psychoanalysis?",
    "A psicanálise é uma abordagem que busca compreender aspectos da vida emocional e da experiência humana por meio da fala e da escuta.": "Psychoanalysis is an approach that seeks to understand aspects of emotional life and human experience through speaking and listening.",
    "Ao falar sobre o que vive, sente e pensa, você pode ampliar a compreensão sobre si e sobre a maneira como se relaciona com o mundo.": "By talking about what you experience, feel, and think, you can deepen your understanding of yourself and the way you relate to the world.",
    "Não é sobre encontrar respostas prontas. É sobre construir um espaço para elaborar suas próprias questões.": "It is not about finding ready-made answers. It is about creating a space to explore your own questions.",
    "Saiba mais sobre o atendimento": "Learn more about appointments",

    // Como funciona
    "Um encontro começa": "A session begins",
    "com uma conversa.": "with a conversation.",
    "O primeiro passo é simples: entrar em contato, conhecer os detalhes e encontrar um formato de atendimento que faça sentido para você.": "The first step is simple: get in touch, learn the details, and find a type of session that works for you.",

    "Atendimento online": "Online sessions",
    "O cuidado pode chegar até você.": "Care can reach you.",
    "As sessões online acontecem por videochamada, em um horário combinado. Você participa de um lugar reservado, onde se sinta confortável e tenha privacidade para conversar.": "Online sessions take place through video calls at a scheduled time. You can join from a private place where you feel comfortable and have privacy to talk.",
    "De onde você estiver": "Wherever you are",

    "Entre em contato": "Get in touch",
    "Envie uma mensagem pelo WhatsApp para demonstrar seu interesse e tirar suas primeiras dúvidas.": "Send a message via WhatsApp to express your interest and ask your first questions.",

    "Combine seu horário": "Schedule your appointment",
    "Vocês conversam sobre disponibilidade, formato do atendimento e os detalhes necessários para o encontro.": "You will discuss availability, the session format, and the details needed for your appointment.",

    "Nossa sessão": "Our session",
    "No horário marcado, você participa da sessão presencialmente ou acessa a videochamada. É um espaço de fala e escuta, respeitando seu tempo e sua história.": "At the scheduled time, you can attend in person or join the video call. It is a space for speaking and listening, respecting your time and your story.",

    "Conversar sobre um atendimento": "Talk about an appointment",

    // Prioridade
    "Cuidar de si é importante": "Taking care of yourself matters",
    "Você também merece": "You also deserve",
    "ser prioridade.": "to be a priority.",
    "Às vezes, a rotina fica tão cheia que deixamos nossas próprias necessidades para depois. Reservar um momento para si pode ser um passo importante.": "Sometimes life gets so busy that we put our own needs aside. Taking a moment for yourself can be an important step.",

    "Se escutar": "Listen to yourself",
    "Ter um espaço para expressar sentimentos, pensamentos e questões que fazem parte da sua vida.": "Have a space to express feelings, thoughts, and questions that are part of your life.",

    "Se compreender": "Understand yourself",
    "Olhar para a própria história e refletir sobre experiências, escolhas e relações.": "Look at your own story and reflect on experiences, choices, and relationships.",

    "Respeitar seu tempo": "Respect your own pace",
    "Construir um percurso singular, sem comparações e sem a pressão de ter tudo resolvido.": "Build your own unique journey, without comparisons or the pressure to have everything figured out.",

    // Avaliações
    "Experiências e confiança": "Experiences and trust",
    "O que estão falando": "What people are saying",
    "sobre mim?": "about me?",
    "Conheça as experiências compartilhadas por quem já passou por esse espaço de escuta e acolhimento.": "Discover the experiences shared by people who have already been part of this space for listening and support.",

    "Google": "Google",
    "PERFIL NO GOOGLE MAPS": "GOOGLE MAPS PROFILE",
    "As avaliações de quem já conhece meu trabalho.": "Reviews from people who know my work.",
    "As opiniões são publicadas diretamente no Google. Você pode conferir os comentários e avaliações no perfil profissional.": "Reviews are published directly on Google. You can read the comments and ratings on the professional profile.",
    "Confira as avaliações no perfil profissional do Google.": "See the reviews on the professional Google profile.",
    "Ver avaliações no Google": "See Google reviews",
    "As avaliações e os comentários são publicados por usuários diretamente no Google.": "Reviews and comments are published directly on Google by users.",

    // Agendamento
    "Seu primeiro passo": "Your first step",
    "Que tal reservar": "How about making",
    "um tempo para": "some time for",
    "você?": "yourself?",
    "Entre em contato para tirar dúvidas sobre os atendimentos e conversar sobre os próximos passos.": "Get in touch to ask questions about appointments and discuss the next steps.",
    "Falar pelo WhatsApp": "Contact via WhatsApp",

    "Tire suas dúvidas": "Ask your questions",
    "Conheça o formato dos atendimentos e combine os detalhes.": "Learn about the session format and arrange the details.",

    "Agende seu horário": "Schedule your appointment",
    "O agendamento é feito diretamente pelo WhatsApp.": "Appointments are scheduled directly through WhatsApp.",

    // Localização
    "Como chegar": "How to get here",
    "Um espaço para": "A space to",
    "se sentir à vontade.": "feel comfortable.",
    "Os atendimentos presenciais acontecem em:": "In-person sessions take place at:",
    "Também há possibilidade de atendimento online.": "Online sessions are also available.",
    "Abrir rota no Google Maps": "Get directions on Google Maps",
    "Estamos te esperando": "We are waiting for you",
    "O mapa será atualizado com o endereço do consultório.": "The map will be updated with the office address.",
    "Ver no Google Maps": "View on Google Maps",
    "LOCALIZAÇÃO": "LOCATION",
    "Atendimento presencial e online": "In-person and online sessions",

    // Rodapé
    "Um espaço de escuta, acolhimento e cuidado com a sua história.": "A space for listening, support, and care for your story.",
    "Explore": "Explore",
    "Vamos conversar?": "Shall we talk?",
    "WhatsApp": "WhatsApp",
    "Instagram": "Instagram",
    "Voltar ao início": "Back to top",
    "Site desenvolvido por Gabriele R. Monteiro.": "Website developed by Gabriele R. Monteiro.",
    "As informações deste site são institucionais e não substituem uma avaliação profissional individual.": "The information on this website is for general purposes and does not replace an individual professional assessment.",

    // Outros
    "Change language": "Change language",
    "psicanalista": "PSYCHOANALYST",
    "Cada processo tem seu próprio tempo.": "Every process has its own time.",
    "Envie uma mensagem para iniciar a conversa.": "Send a message to start the conversation.",
    "Voltar ao início ↑": "Back to top ↑",
    "PSICANALISTA": "PSYCHOANALYST",
    "Priscila Monteiro. Todos os direitos reservados.": "Priscila Monteiro. All rights reserved.",


"Minha": "My",
"credencial.": "credential.",
"Credencial": "Credential",
"Conheça meu documento de associação ao Conselho Brasileiro de Psicanálise Clínica (CBPC).": "Explore my membership credential from the Brazilian Council of Clinical Psychoanalysis (CBPC)."

  }
};


// =========================================
// INICIALIZAÇÃO DO SITE
// =========================================

document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // IDIOMA
  // =========================================

  const languageToggle = document.querySelector("#language-toggle");

  let currentLanguage = localStorage.getItem("site-language") || "pt";

  if (!["pt", "en"].includes(currentLanguage)) {
    currentLanguage = "pt";
  }

  // Guarda o conteúdo original de cada nó de texto.
  const originalTextNodes = new Map();

  const textWalker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        const parent = node.parentElement;

        if (!parent) return NodeFilter.FILTER_REJECT;

        if (parent.closest("script, style, noscript")) {
          return NodeFilter.FILTER_REJECT;
        }

        if (!node.textContent.trim()) {
          return NodeFilter.FILTER_REJECT;
        }

        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  let textNode;

  while ((textNode = textWalker.nextNode())) {
    originalTextNodes.set(textNode, textNode.textContent);
  }

  // Traduções de atributos de acessibilidade.
  const attributeTranslations = {
    "aria-label": {
      "Priscila, página inicial": "Priscila, home page",
      "Espaço para a logo da Priscila": "Space for Priscila's logo",
      "Navegação principal": "Main navigation",
      "Abrir menu": "Open menu",
      "Fechar menu": "Close menu",
      "Navegar pelas seções": "Navigate through sections",
      "Role para conhecer a Priscila": "Scroll to discover Priscila",
      "Escolher apresentação": "Choose a presentation",
      "Slide 1": "Slide 1",
      "Slide 2": "Slide 2",
      "Slide 3": "Slide 3",
      "Slide anterior": "Previous slide",
      "Próximo slide": "Next slide",
      "Fale com Priscila pelo WhatsApp": "Contact Priscila via WhatsApp",
      "Change language": "Change language"
    },

    "alt": {
      "Certificado de associado ao CBPC": "CBPC membership certificate",
      "Verso da credencial de associação": "Back of membership credential",
      "Frente da credencial de associação": "Front of membership credential",
      "Logo de Priscila": "Priscila's logo",
      "Ambiente tranquilo e acolhedor com luz natural": "A peaceful and welcoming space with natural light",
      "Priscila, psicanalista": "Priscila, psychoanalyst",
      "Sala de atendimento com decoração natural e aconchegante": "A cozy consultation room with natural decor",
      "Luz suave atravessando uma paisagem natural": "Soft light shining through a natural landscape",
      "Paisagem serena com montanhas e natureza": "A peaceful landscape with mountains and nature"
    }
  };

  // Guarda os atributos originais.
  const originalAttributes = new Map();

  document.querySelectorAll("[aria-label], img[alt]").forEach(element => {
    const attributes = {};

    ["aria-label", "alt"].forEach(attribute => {
      if (element.hasAttribute(attribute)) {
        attributes[attribute] = element.getAttribute(attribute);
      }
    });

    originalAttributes.set(element, attributes);
  });

  const normalizeText = text => text.trim().replace(/\s+/g, " ");


  // =========================================
  // WHATSAPP
  // =========================================

  const updateWhatsAppLinks = () => {

    const message = SITE_CONFIG.whatsappMessage[currentLanguage];

    const whatsappUrl =
      `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

    document.querySelectorAll("[data-whatsapp]").forEach(link => {
      link.href = whatsappUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

  };


  // =========================================
  // ATUALIZAÇÃO DO IDIOMA
  // =========================================

  const translatePage = language => {

    currentLanguage = language;

    document.documentElement.lang =
      language === "en" ? "en" : "pt-BR";

    const dictionary = translations[language] || {};

    // Traduz os textos sem remover elementos HTML.
    originalTextNodes.forEach((originalText, node) => {

      const key = normalizeText(originalText);

      if (language === "pt") {
        node.textContent = originalText;
        return;
      }

      const translated = dictionary[key];

      if (translated) {

        const leadingSpace = originalText.match(/^\s*/)?.[0] || "";
        const trailingSpace = originalText.match(/\s*$/)?.[0] || "";

        node.textContent = leadingSpace + translated + trailingSpace;

      } else {

        node.textContent = originalText;

      }

    });

    // Traduz atributos de acessibilidade.
    originalAttributes.forEach((attributes, element) => {

      Object.entries(attributes).forEach(([attribute, originalValue]) => {

        if (language === "pt") {
          element.setAttribute(attribute, originalValue);
          return;
        }

        const translated =
          attributeTranslations[attribute]?.[originalValue];

        if (translated) {
          element.setAttribute(attribute, translated);
        }

      });

    });

    // Título e descrição da página.
    document.title = language === "en"
      ? "Priscila Monteiro | Psychoanalysis and care"
      : "Priscila | Psicanálise e cuidado";

    const description = document.querySelector('meta[name="description"]');

    if (description) {
      description.content = language === "en"
        ? "Discover the work of Priscila Monteiro, psychoanalyst. A space for listening, support, and emotional care."
        : "Conheça o trabalho de Priscila, psicanalista. Um espaço de escuta, acolhimento e cuidado com a saúde emocional.";
    }

    // Botão de idioma.
    if (languageToggle) {

      languageToggle.textContent =
        language === "en" ? "PT" : "EN";

      languageToggle.setAttribute(
        "aria-label",
        language === "en"
          ? "Change language to Portuguese"
          : "Change language to English"
      );

    }

    // Menu responsivo.
    const menuToggle = document.querySelector(".menu-toggle");

    if (menuToggle) {

      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute(
        "aria-label",
        isOpen
          ? (language === "en" ? "Close menu" : "Fechar menu")
          : (language === "en" ? "Open menu" : "Abrir menu")
      );

    }

    // Atualiza os links do WhatsApp com a mensagem no idioma escolhido.
    updateWhatsAppLinks();

    // Guarda o idioma escolhido.
    localStorage.setItem("site-language", language);

  };


  // =========================================
  // BOTÃO DE IDIOMA
  // =========================================

  if (languageToggle) {

    languageToggle.addEventListener("click", () => {

      const nextLanguage =
        currentLanguage === "pt" ? "en" : "pt";

      translatePage(nextLanguage);

    });

  }


  // =========================================
  // GOOGLE REVIEWS
  // =========================================

  document.querySelectorAll("[data-google-reviews]").forEach(link => {

    if (SITE_CONFIG.googleReviewsUrl.trim()) {

      link.href = SITE_CONFIG.googleReviewsUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

    } else {

      link.href = "#avaliacoes";

    }

  });

  // Incorporação opcional das avaliações.
  const reviewsEmbed = document.querySelector("#google-reviews-embed");

  if (reviewsEmbed && SITE_CONFIG.googleReviewsEmbedUrl.trim()) {

    const frame = document.createElement("iframe");

    frame.src = SITE_CONFIG.googleReviewsEmbedUrl;
    frame.title = "Avaliações do perfil profissional no Google";
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer-when-downgrade";

    reviewsEmbed.replaceChildren(frame);
    reviewsEmbed.style.display = "block";

  }


  // =========================================
  // INSTAGRAM
  // =========================================

  document.querySelectorAll("[data-instagram]").forEach(link => {

    if (SITE_CONFIG.instagram.trim()) {

      link.href = SITE_CONFIG.instagram;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

    } else {

      link.href = "#";

      link.addEventListener("click", event => {
        event.preventDefault();

        alert(
          currentLanguage === "en"
            ? "Add the Instagram link in js/script.js."
            : "Adicione o link do Instagram no arquivo js/script.js."
        );

      });

    }

  });


  // =========================================
  // MENU RESPONSIVO
  // =========================================

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

      const isOpen = mainNav.classList.toggle("is-open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen
          ? (currentLanguage === "en" ? "Close menu" : "Fechar menu")
          : (currentLanguage === "en" ? "Open menu" : "Abrir menu")
      );

    });

    mainNav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        mainNav.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
          "aria-label",
          currentLanguage === "en" ? "Open menu" : "Abrir menu"
        );

      });

    });

  }


  // =========================================
  // MENU PERSONALIZADO DE NAVEGAÇÃO
  // =========================================

  const customSelect = document.querySelector("#section-navigation");

  if (customSelect) {

    const trigger = customSelect.querySelector(".custom-select-trigger");
    const optionsContainer = customSelect.querySelector(".custom-select-options");
    const options = [...customSelect.querySelectorAll("[data-section]")];

    let closeTimer;

    // Abre o menu
    const openMenu = (focusFirst = false) => {

      clearTimeout(closeTimer);

      optionsContainer.hidden = false;

      requestAnimationFrame(() => {
        customSelect.classList.add("is-open");
      });

      trigger.setAttribute("aria-expanded", "true");

      if (focusFirst) {
        options[0]?.focus();
      }

    };

    // Fecha o menu
    const closeMenu = (returnFocus = false) => {

      customSelect.classList.remove("is-open");

      trigger.setAttribute("aria-expanded", "false");

      closeTimer = setTimeout(() => {
        optionsContainer.hidden = true;
      }, 220);

      if (returnFocus) {
        trigger.focus();
      }

    };

    // Alterna abertura e fechamento
    trigger.addEventListener("click", () => {

      const isOpen = customSelect.classList.contains("is-open");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    });

    // Navegação pelas opções
    options.forEach((option, index) => {

      option.addEventListener("click", () => {

        const target = option.dataset.section;

        // Atualiza a opção selecionada
        options.forEach(item => {

          item.classList.remove("is-selected");
          item.setAttribute("aria-selected", "false");

        });

        option.classList.add("is-selected");
        option.setAttribute("aria-selected", "true");

        // Fecha o menu
        closeMenu();

        // Fecha o menu principal em telas menores
        if (mainNav && menuToggle) {

          mainNav.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");

          menuToggle.setAttribute(
            "aria-label",
            currentLanguage === "en" ? "Open menu" : "Abrir menu"
          );

        }

        // Navega até a seção escolhida
        const destination = document.querySelector(target);

        if (destination) {

          destination.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });

        }

      });

      // Navegação com teclado
      option.addEventListener("keydown", event => {

        let nextIndex = index;

        if (event.key === "ArrowDown") {
          event.preventDefault();
          nextIndex = (index + 1) % options.length;
        }

        else if (event.key === "ArrowUp") {
          event.preventDefault();
          nextIndex = (index - 1 + options.length) % options.length;
        }

        else if (event.key === "Home") {
          event.preventDefault();
          nextIndex = 0;
        }

        else if (event.key === "End") {
          event.preventDefault();
          nextIndex = options.length - 1;
        }

        if (nextIndex !== index) {
          options[nextIndex].focus();
        }

      });

    });

    // Teclado no botão principal
    trigger.addEventListener("keydown", event => {

      if (event.key === "ArrowDown") {
        event.preventDefault();
        openMenu(true);
      }

    });

    // Fecha com ESC
    customSelect.addEventListener("keydown", event => {

      if (event.key === "Escape") {

        event.preventDefault();
        closeMenu(true);

      }

    });

    // Fecha quando clicar fora
    document.addEventListener("click", event => {

      if (!customSelect.contains(event.target)) {
        closeMenu();
      }

    });

  }


  // =========================================
  // SLIDER DE APRESENTAÇÃO
  // =========================================

  const slider = document.querySelector("[data-slider]");

  if (slider) {

    const track = slider.querySelector("[data-track]");
    const cards = [...track.children];
    const dots = [...slider.querySelectorAll(".dot")];

    let current = 0;

    const showSlide = index => {

      current = (index + cards.length) % cards.length;

      track.style.transform = `translateX(-${current * 100}%)`;

      cards.forEach((card, i) => {
        card.setAttribute("aria-hidden", String(i !== current));
      });

      dots.forEach((dot, i) => {

        dot.classList.toggle("is-active", i === current);

        if (i === current) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }

      });

    };

    slider.querySelector("[data-prev]").addEventListener(
      "click",
      () => showSlide(current - 1)
    );

    slider.querySelector("[data-next]").addEventListener(
      "click",
      () => showSlide(current + 1)
    );

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => showSlide(i));
    });

    showSlide(0);

  }


  // =========================================
  // ANIMAÇÃO AO ROLAR A PÁGINA
  // =========================================

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);

        }

      });

    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));

  } else {

    revealItems.forEach(item => item.classList.add("is-visible"));

  }


  // =========================================
  // CARREGAMENTO DA LOGO
  // =========================================

  document.querySelectorAll(".brand-logo").forEach(mark => {

    const logo = mark.querySelector(".logo-image");
    const fallback = mark.querySelector(".logo-fallback");

    if (!logo) return;

    logo.addEventListener("load", () => {

      logo.hidden = false;

      if (fallback) fallback.hidden = true;

    });

    logo.addEventListener("error", () => {

      logo.hidden = true;

      if (fallback) fallback.hidden = false;

    });

    if (logo.complete && logo.naturalWidth > 0) {

      logo.hidden = false;

      if (fallback) fallback.hidden = true;

    }

  });


  // =========================================
  // VOLTAR AO TOPO
  // =========================================

  document.querySelectorAll("[data-back-top]").forEach(link => {

    link.addEventListener("click", event => {

      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      history.replaceState(null, "", "#topo");

    });

  });


  // =========================================
  // ANO AUTOMÁTICO
  // =========================================

  const year = document.querySelector("[data-year]");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // =========================================
  // APLICA IDIOMA INICIAL
  // =========================================

  translatePage(currentLanguage);

});
