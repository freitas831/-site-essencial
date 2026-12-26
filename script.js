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
     7. GALERIA DE IMAGENS
  ================================= */

  const listaGaleria = obter("lista-galeria");
  const secaoGaleria = obter("galeria");

  const linksGaleria = document.querySelectorAll(
    'a[href="#galeria"]'
  );

  // Oculta todos os links da galeria inicialmente.
  linksGaleria.forEach((link) => {
    link.hidden = true;
  });

  const atualizarVisibilidadeGaleria = () => {

    if (!listaGaleria || !secaoGaleria) {
      return;
    }

    const possuiImagens = listaGaleria.children.length > 0;

    secaoGaleria.hidden = !possuiImagens;

    linksGaleria.forEach((link) => {
      link.hidden = !possuiImagens;
    });
  };

  if (listaGaleria && secaoGaleria) {

    listaGaleria.replaceChildren();

    // Oculta a galeria inicialmente.
    atualizarVisibilidadeGaleria();

    const imagens = Array.isArray(CONFIG.galeria)
      ? CONFIG.galeria
      : [];

    const fragmentoGaleria =
      document.createDocumentFragment();

    imagens.forEach((item) => {

      if (!item || typeof item !== "object") {
        return;
      }

      const arquivo = textoSeguro(item.arquivo);

      if (!arquivo) {
        console.warn("Uma imagem sem caminho foi ignorada.");
        return;
      }

      let enderecoImagem;

      try {
        enderecoImagem = new URL(
          arquivo,
          document.baseURI
        );

        if (
          enderecoImagem.protocol !== "http:" &&
          enderecoImagem.protocol !== "https:"
        ) {
          console.warn("Formato de endereço de imagem inválido.");
          return;
        }

      } catch (erro) {
        console.warn("Caminho de imagem inválido:", arquivo);
        return;
      }

      const figura = document.createElement("figure");
      figura.className = "card-galeria";

      const imagem = document.createElement("img");

      imagem.className = "imagem-galeria";
      imagem.src = enderecoImagem.href;
      imagem.alt = textoSeguro(
        item.alt,
        "Imagem da empresa"
      );

      imagem.loading = "lazy";
      imagem.decoding = "async";

      // Remove o cartão caso a imagem não seja encontrada.
      imagem.addEventListener("error", () => {
        console.warn(
          "Não foi possível carregar a imagem:",
          arquivo
        );

        figura.remove();

        // Atualiza a seção e os links após a falha.
        atualizarVisibilidadeGaleria();
      });

      figura.appendChild(imagem);

      const legenda = textoSeguro(item.legenda);

      if (legenda) {
        const textoLegenda = document.createElement("figcaption");

        textoLegenda.textContent = legenda;

        figura.appendChild(textoLegenda);
      }

      fragmentoGaleria.appendChild(figura);
    });

    listaGaleria.appendChild(fragmentoGaleria);

    // Exibe a seção e os links somente quando existem cartões.
    atualizarVisibilidadeGaleria();

  } else {
    console.warn(
      "Elementos da galeria não encontrados no HTML."
    );
  }

  /* =================================
     8. DIFERENCIAIS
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
     9. SOBRE A EMPRESA
  ================================= */

  definirTexto("sobre-descricao", CONFIG.sobre);

  /* =================================
     10. INFORMAÇÕES DE CONTATO
  ================================= */

  const contato = CONFIG.contato || {};

  definirTexto("endereco", contato.endereco);
  definirTexto("horarios", contato.horarios);

  configurarLinkWhatsApp(
    obter("contato-whatsapp"),
    `Olá! Gostaria de conhecer melhor os serviços da ${empresa}.`
  );

  /* =================================
     11. FORMULÁRIO DE CONTATO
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
     12. VERIFICAÇÃO FINAL
  ================================= */

  if (!whatsappValido) {
    console.warn(
      "Atenção: confira o número do WhatsApp no arquivo config.js. " +
      "Utilize código do país, DDD e número."
    );
  }

  console.info("Site Essencial: inicialização concluída.");

});
