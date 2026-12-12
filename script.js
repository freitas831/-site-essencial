
document.addEventListener("DOMContentLoaded", () => {

  /* =================================
     1. VERIFICAR CONFIGURAÇÃO
  ================================= */

  if (typeof CONFIG === "undefined" || !CONFIG) {
    console.error(
      "Erro: arquivo config.js não encontrado ou configuração indisponível."
    );
    return;
  }

  const obter = (id) => document.getElementById(id);

  const textoSeguro = (valor, padrao = "") => {
    if (valor === null || valor === undefined) {
      return padrao;
    }

    return String(valor).trim();
  };

  const definirTexto = (id, valor) => {
    const elemento = obter(id);

    if (!elemento) {
      console.warn(`Elemento HTML não encontrado: #${id}`);
      return;
    }

    elemento.textContent = textoSeguro(valor);
  };

  /* =================================
     2. VALIDAR WHATSAPP
  ================================= */

  const numeroWhatsApp = textoSeguro(CONFIG.whatsapp)
    .replace(/\D/g, "");

  const whatsappValido = /^\d{12,13}$/.test(numeroWhatsApp);

  const criarLinkWhatsApp = (mensagem) => {
    if (!whatsappValido) {
      console.warn(
        "Número de WhatsApp inválido. Confira o arquivo config.js."
      );
      return null;
    }

    return (
      `https://wa.me/${numeroWhatsApp}` +
      `?text=${encodeURIComponent(mensagem)}`
    );
  };

  const configurarLinkWhatsApp = (elemento, mensagem) => {
    if (!elemento) {
      console.warn("Link de WhatsApp não encontrado no HTML.");
      return;
    }

    const link = criarLinkWhatsApp(mensagem);

    if (!link) {
      elemento.removeAttribute("href");
      elemento.setAttribute("aria-disabled", "true");
      return;
    }

    elemento.href = link;
    elemento.target = "_blank";
    elemento.rel = "noopener noreferrer";
    elemento.removeAttribute("aria-disabled");
  };

  /* =================================
     3. IDENTIDADE DA EMPRESA
  ================================= */

  const empresa = textoSeguro(CONFIG.empresa, "Empresa");

  document.title = `${empresa} | Site Oficial`;

  definirTexto("empresa", empresa);
  definirTexto("empresa-rodape", empresa);

  definirTexto(
    "rodape",
    `${empresa} © ${new Date().getFullYear()}`
  );

  definirTexto("rodape-descricao", CONFIG.rodape);

  /* =================================
     4. CORES PERSONALIZADAS
  ================================= */

  const root = document.documentElement;
  const cores = CONFIG.cores || {};

  if (cores.principal) {
    root.style.setProperty(
      "--cor-principal",
      textoSeguro(cores.principal)
    );
  }

  if (cores.secundaria) {
    root.style.setProperty(
      "--cor-secundaria",
      textoSeguro(cores.secundaria)
    );
  }

  if (cores.destaque) {
    root.style.setProperty(
      "--cor-destaque",
      textoSeguro(cores.destaque)
    );
  }

  /* =================================
     5. APRESENTAÇÃO PRINCIPAL
  ================================= */

  const apresentacao = CONFIG.apresentacao || {};

  definirTexto("hero-tag", apresentacao.etiqueta);
  definirTexto("hero-titulo", apresentacao.titulo);
  definirTexto("hero-descricao", apresentacao.descricao);

  /* =================================
     6. SERVIÇOS - QUANTIDADE LIVRE
  ================================= */

  const listaServicos = obter("lista-servicos");

  if (listaServicos) {
    listaServicos.replaceChildren();

    const servicos = Array.isArray(CONFIG.servicos)
      ? CONFIG.servicos
      : [];

    const fragmentoServicos =
      document.createDocumentFragment();

    servicos.forEach((servico) => {

      if (!servico || typeof servico !== "object") {
        return;
      }

      const nome = textoSeguro(servico.nome);
      const descricaoTexto = textoSeguro(servico.descricao);

      if (!nome) {
        console.warn("Um serviço sem nome foi ignorado.");
        return;
      }

      const card = document.createElement("article");
      card.className = "card-servico";

      const titulo = document.createElement("h3");
      titulo.textContent = nome;

      const descricao = document.createElement("p");
      descricao.textContent = descricaoTexto;

      card.append(titulo, descricao);

      const link = criarLinkWhatsApp(
        `Olá! Gostaria de saber mais sobre: ${nome}.`
      );

      if (link) {
        const botao = document.createElement("a");

        botao.className = "botao";
        botao.textContent = "Solicitar informações";
        botao.href = link;
        botao.target = "_blank";
        botao.rel = "noopener noreferrer";

        card.appendChild(botao);
      }

      fragmentoServicos.appendChild(card);
    });

    listaServicos.appendChild(fragmentoServicos);

  } else {
    console.warn("Elemento #lista-servicos não encontrado.");
  }

  /* =================================
     7. DIFERENCIAIS
  ================================= */

  const listaDiferenciais = obter("lista-diferenciais");

  if (listaDiferenciais) {
    listaDiferenciais.replaceChildren();

    const diferenciais = Array.isArray(CONFIG.diferenciais)
      ? CONFIG.diferenciais
      : [];

    const fragmentoDiferenciais =
      document.createDocumentFragment();

    diferenciais.forEach((item) => {

      if (!item || typeof item !== "object") {
        return;
      }

      const nome = textoSeguro(item.nome);
      const descricaoTexto = textoSeguro(item.descricao);

      if (!nome) {
        console.warn("Um diferencial sem nome foi ignorado.");
        return;
      }

      const card = document.createElement("article");
      card.className = "card-diferencial";

      const titulo = document.createElement("h3");
      titulo.textContent = nome;

      const descricao = document.createElement("p");
      descricao.textContent = descricaoTexto;

      card.append(titulo, descricao);

      fragmentoDiferenciais.appendChild(card);
    });

    listaDiferenciais.appendChild(fragmentoDiferenciais);

  } else {
    console.warn("Elemento #lista-diferenciais não encontrado.");
  }

  /* =================================
     8. SOBRE A EMPRESA
  ================================= */

  definirTexto("sobre-descricao", CONFIG.sobre);

  /* =================================
     9. INFORMAÇÕES DE CONTATO
  ================================= */

  const contato = CONFIG.contato || {};

  definirTexto("endereco", contato.endereco);
  definirTexto("horarios", contato.horarios);

  configurarLinkWhatsApp(
    obter("contato-whatsapp"),
    `Olá! Gostaria de conhecer melhor os serviços da ${empresa}.`
  );

  /* =================================
     10. FORMULÁRIO DE CONTATO
  ================================= */

  const formulario = obter("form-contato");

  if (formulario) {

    formulario.addEventListener("submit", (evento) => {

      evento.preventDefault();

      const campoNome = obter("nome");
      const campoAssunto = obter("assunto");
      const campoMensagem = obter("mensagem");

      if (!campoNome || !campoAssunto || !campoMensagem) {
        console.error(
          "Erro: verifique os campos do formulário no HTML."
        );

        alert(
          "Não foi possível processar o formulário. Entre em contato pelo WhatsApp."
        );

        return;
      }

      const nome = campoNome.value.trim();
      const assunto = campoAssunto.value.trim();
      const mensagem = campoMensagem.value.trim();

      if (!nome || !assunto || !mensagem) {
        alert("Preencha todos os campos antes de continuar.");
        return;
      }

      if (!whatsappValido) {
        alert(
          "O WhatsApp da empresa está configurado incorretamente. Entre em contato por outro canal."
        );
        return;
      }

      const texto =
        `Olá! Meu nome é ${nome}.\n\n` +
        `Assunto: ${assunto}\n\n` +
        `Mensagem: ${mensagem}`;

      const link = criarLinkWhatsApp(texto);

      if (!link) {
        return;
      }

      const novaAba = window.open(link, "_blank");

      if (novaAba) {
        novaAba.opener = null;
      } else {
        window.location.assign(link);
      }

    });

  } else {
    console.warn("Formulário #form-contato não encontrado.");
  }

  /* =================================
     11. VERIFICAÇÃO FINAL
  ================================= */

  if (!whatsappValido) {
    console.warn(
      "Atenção: confira o número do WhatsApp no arquivo config.js. " +
      "Utilize código do país, DDD e número."
    );
  }

  console.info("Site Essencial: inicialização concluída.");

});
