
document.addEventListener("DOMContentLoaded", () => {
  if (typeof CONFIG === "undefined") {
    console.error("Arquivo config.js não encontrado.");
    return;
  }

  // Informações da empresa
  const empresa = CONFIG.empresa;
  const whatsapp = CONFIG.whatsapp;

  document.getElementById("empresa").textContent = empresa;
  document.getElementById("rodape").textContent =
    `${empresa} © ${new Date().getFullYear()}`;

  // Aplicar cores personalizadas
  const root = document.documentElement;

  root.style.setProperty("--cor-principal", CONFIG.cores.principal);
  root.style.setProperty("--cor-secundaria", CONFIG.cores.secundaria);
  root.style.setProperty("--cor-destaque", CONFIG.cores.destaque);

  // Criar serviços automaticamente
  const lista = document.getElementById("lista-servicos");

  CONFIG.servicos.forEach((servico) => {
    const card = document.createElement("article");
    card.className = "servico";

    const titulo = document.createElement("h3");
    titulo.textContent = servico.nome;

    const descricao = document.createElement("p");
    descricao.textContent = servico.descricao;

    const botao = document.createElement("a");
    botao.className = "botao";
    botao.textContent = "Solicitar informações";

    const mensagem = `Olá! Gostaria de saber mais sobre: ${servico.nome}.`;

    botao.href =
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`;

    botao.target = "_blank";
    botao.rel = "noopener noreferrer";

    card.append(titulo, descricao, botao);
    lista.appendChild(card);
  });

  // Botão principal de WhatsApp
  const botaoWhatsApp = document.getElementById("whatsapp");

  botaoWhatsApp.href =
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(
      `Olá! Gostaria de conhecer melhor os serviços da ${empresa}.`
    )}`;

  botaoWhatsApp.target = "_blank";
  botaoWhatsApp.rel = "noopener noreferrer";
});
