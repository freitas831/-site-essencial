
document.addEventListener("DOMContentLoaded", () => {

  // VERIFICAR CONFIGURAÇÃO
  if (typeof CONFIG === "undefined") {
    console.error("Arquivo config.js não encontrado.");
    return;
  }

  const obter = (id) => document.getElementById(id);

  const numeroWhatsApp = String(CONFIG.whatsapp || "")
    .replace(/\D/g, "");

  const criarLinkWhatsApp = (mensagem) => {
    return `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
  };

  // IDENTIDADE DA EMPRESA
  document.title = `Site Essencial | ${CONFIG.empresa}`;

  obter("empresa").textContent = CONFIG.empresa;
  obter("empresa-rodape").textContent = CONFIG.empresa;

  obter("rodape").textContent =
    `${CONFIG.empresa} © ${new Date().getFullYear()}`;

  obter("rodape-descricao").textContent = CONFIG.rodape;

  // CORES
  const root = document.documentElement;

  root.style.setProperty("--cor-principal", CONFIG.cores.principal);
  root.style.setProperty("--cor-secundaria", CONFIG.cores.secundaria);
  root.style.setProperty("--cor-destaque", CONFIG.cores.destaque);

  // APRESENTAÇÃO PRINCIPAL
  obter("hero-tag").textContent = CONFIG.apresentacao.etiqueta;
  obter("hero-titulo").textContent = CONFIG.apresentacao.titulo;
  obter("hero-descricao").textContent = CONFIG.apresentacao.descricao;

  // SERVIÇOS - QUANTIDADE FLEXÍVEL
  const listaServicos = obter("lista-servicos");
  listaServicos.innerHTML = "";

  (Array.isArray(CONFIG.servicos) ? CONFIG.servicos : []).forEach((servico) => {

    const card = document.createElement("article");
    card.className = "card-servico";

    const titulo = document.createElement("h3");
    titulo.textContent = servico.nome;

    const descricao = document.createElement("p");
    descricao.textContent = servico.descricao;

    const botao = document.createElement("a");
    botao.className = "botao";
    botao.textContent = "Solicitar informações";
    botao.href = criarLinkWhatsApp(
      `Olá! Gostaria de saber mais sobre: ${servico.nome}.`
    );

    botao.target = "_blank";
    botao.rel = "noopener noreferrer";

    card.append(titulo, descricao, botao);
    listaServicos.appendChild(card);
  });

  // DIFERENCIAIS - QUANTIDADE FLEXÍVEL
  const listaDiferenciais = obter("lista-diferenciais");
  listaDiferenciais.innerHTML = "";

  (Array.isArray(CONFIG.diferenciais) ? CONFIG.diferenciais : []).forEach((item) => {

    const card = document.createElement("article");
    card.className = "card-diferencial";

    const titulo = document.createElement("h3");
    titulo.textContent = item.nome;

    const descricao = document.createElement("p");
    descricao.textContent = item.descricao;

    card.append(titulo, descricao);
    listaDiferenciais.appendChild(card);
  });

  // SOBRE A EMPRESA
  obter("sobre-descricao").textContent = CONFIG.sobre;

  // INFORMAÇÕES DE CONTATO
  obter("endereco").textContent = CONFIG.contato.endereco;
  obter("horarios").textContent = CONFIG.contato.horarios;

  const linkContato = obter("contato-whatsapp");

  linkContato.href = criarLinkWhatsApp(
    `Olá! Gostaria de conhecer melhor os serviços da ${CONFIG.empresa}.`
  );

  linkContato.target = "_blank";
  linkContato.rel = "noopener noreferrer";

  // FORMULÁRIO DE CONTATO
  const formulario = obter("form-contato");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = obter("nome").value.trim();
    const assunto = obter("assunto").value.trim();
    const mensagem = obter("mensagem").value.trim();

    if (!nome || !assunto || !mensagem) {
      alert("Preencha todos os campos antes de continuar.");
      return;
    }

    const texto =
      `Olá! Meu nome é ${nome}.\n\n` +
      `Assunto: ${assunto}\n\n` +
      `Mensagem: ${mensagem}`;

    window.open(
      criarLinkWhatsApp(texto),
      "_blank",
      "noopener,noreferrer"
    );
  });

  // ALERTA PARA CONFIGURAÇÃO INCOMPLETA
  if (!/^\d{12,13}$/.test(numeroWhatsApp)) {
    console.warn(
      "Confira o número do WhatsApp no arquivo config.js."
    );
  }

});
