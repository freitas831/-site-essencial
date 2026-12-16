Site Essencial

Modelo mestre de sites institucionais reutilizáveis

O Site Essencial é um modelo de site institucional de página única, desenvolvido para pequenos negócios que desejam apresentar sua empresa, divulgar serviços e facilitar o contato com clientes pela internet.

O projeto utiliza HTML, CSS e JavaScript, com estrutura reutilizável e personalização centralizada no arquivo "config.js".

---

1. Objetivo do projeto

Criar sites institucionais com visual profissional, navegação simples, layout responsivo e contato direto pelo WhatsApp.

O modelo foi desenvolvido para ser adaptado a diferentes segmentos comerciais. A estrutura principal é mantida, enquanto as informações, os serviços, as cores e as imagens são personalizados conforme cada empresa.

2. Tecnologias utilizadas

- HTML5: estrutura e organização do conteúdo.
- CSS3: aparência visual, cores, layout e adaptação para diferentes telas.
- JavaScript: funcionalidades e preenchimento dinâmico das informações.

O modelo funciona sem banco de dados ou backend.

3. Estrutura dos arquivos

site-essencial/
│
├── index.html
├── style.css
├── script.js
├── config.js
├── README.md
│
└── imagens/
    └── imagens da empresa (opcional)

Função de cada arquivo

Arquivo ou pasta| Função
"index.html"| Estrutura principal e seções do site.
"style.css"| Estilos, cores, layout e responsividade.
"script.js"| Funcionalidades e exibição dinâmica das informações.
"config.js"| Configurações e dados personalizáveis da empresa.
"README.md"| Documentação geral do projeto.
"imagens/"| Armazenamento das imagens utilizadas na galeria, quando houver.

4. Personalização do site

A personalização das informações de cada empresa é realizada principalmente pelo arquivo "config.js".

Não é necessário modificar a estrutura principal do HTML para trocar os dados previstos na configuração.

Informações personalizáveis

- Nome da empresa.
- Número de WhatsApp.
- Etiqueta, título e descrição da apresentação principal.
- Cores principais, secundárias e de destaque.
- Lista de serviços e respectivas descrições.
- Lista de diferenciais e respectivas descrições.
- Galeria opcional de imagens.
- Texto da seção Sobre.
- Endereço.
- Horários de funcionamento.
- Texto do rodapé.

Quantidade de serviços e diferenciais

As listas de serviços e diferenciais podem ser adaptadas conforme a necessidade de cada empresa, adicionando ou removendo itens diretamente no "config.js".

Número de WhatsApp

O número deve ser informado com código do país, DDD e número, somente com algarismos.

Exemplo:

whatsapp: "5591999999999",

O número acima é apenas ilustrativo e deve ser substituído pelo contato correto da empresa.

5. Galeria de imagens

O modelo possui uma galeria opcional para apresentar fotografias do estabelecimento, ambiente, produtos ou trabalhos realizados.

Para utilizá-la:

1. Crie ou utilize a pasta "imagens/".
2. Coloque nela os arquivos de imagem.
3. Cadastre cada imagem no campo "galeria" do arquivo "config.js".
4. Informe o caminho do arquivo e um texto alternativo.
5. Adicione uma legenda, se desejar.

Exemplo de cadastro

galeria: [
  {
    arquivo: "imagens/foto-1.webp",
    alt: "Ambiente interno da empresa",
    legenda: "Nosso espaço"
  }
],

Cada imagem pode conter:

- "arquivo": caminho da imagem.
- "alt": descrição textual da imagem.
- "legenda": texto opcional exibido junto à imagem.

A galeria fica oculta quando não há imagens cadastradas ou disponíveis para exibição.

6. Funcionalidades disponíveis

O modelo inclui:

- Cabeçalho com identificação da empresa.
- Navegação entre as seções da página.
- Apresentação principal da empresa.
- Exibição dinâmica dos serviços.
- Exibição dos diferenciais comerciais.
- Seção institucional Sobre.
- Galeria opcional de imagens.
- Informações de contato e localização.
- Exibição do endereço e dos horários de funcionamento.
- Botões de contato pelo WhatsApp.
- Formulário de contato que prepara uma mensagem com os dados preenchidos e direciona o visitante ao WhatsApp.
- Rodapé com informações da empresa.
- Layout responsivo para celulares, tablets e computadores.

Importante: o formulário não armazena informações em um banco de dados. Ele utiliza o WhatsApp para dar continuidade ao atendimento.

7. Responsividade e acessibilidade

O layout foi desenvolvido para se adaptar a diferentes tamanhos de tela, buscando manter uma navegação adequada em celulares, tablets e computadores.

O projeto também utiliza recursos básicos de acessibilidade, incluindo:

- Estrutura semântica HTML.
- Identificação da navegação principal.
- Link para pular diretamente ao conteúdo.
- Textos alternativos para imagens.
- Indicadores visuais de foco.
- Suporte à navegação por teclado.
- Respeito à preferência do usuário por redução de movimento.

8. Testes antes da publicação

Antes de disponibilizar o site ao público, recomenda-se verificar:

- Se o nome e as informações da empresa aparecem corretamente.
- Se o número de WhatsApp está correto.
- Se os botões de contato direcionam ao número desejado.
- Se o formulário prepara a mensagem corretamente.
- Se os serviços e diferenciais são exibidos.
- Se a galeria funciona com imagens cadastradas.
- Se a galeria permanece oculta quando não há imagens.
- Se os arquivos de imagem carregam corretamente.
- Se os links de navegação levam às seções correspondentes.
- Se o site apresenta corretamente em celulares e computadores.
- Se os recursos básicos de acessibilidade continuam funcionando.

9. Publicação e hospedagem

O projeto pode ser publicado em serviços de hospedagem compatíveis com sites estáticos.

Uma das opções é o GitHub Pages. Também podem ser utilizados outros serviços que aceitem arquivos HTML, CSS e JavaScript.

Para publicar:

1. Organize os arquivos do projeto.
2. Envie os arquivos para o serviço de hospedagem escolhido.
3. Certifique-se de que "index.html" esteja no diretório principal de publicação.
4. Configure a hospedagem conforme as instruções do provedor.
5. Caso utilize domínio próprio, configure o domínio e o DNS conforme as orientações do serviço.

O domínio e a hospedagem são serviços separados e podem envolver custos próprios.

10. Limitações do modelo

O Site Essencial foi desenvolvido para funcionar como um site institucional simples e estático.

O modelo não inclui:

- Sistema de login ou cadastro de usuários.
- Painel administrativo.
- Banco de dados.
- CRM.
- Chatbot ou inteligência artificial.
- Agendamento automático.
- Loja virtual.
- Processamento de pagamentos.
- Blog ou sistema de gerenciamento de conteúdo.
- Upload dinâmico de imagens pelos visitantes.
- Armazenamento de mensagens enviadas pelo formulário.

As alterações de conteúdo são realizadas diretamente nos arquivos do projeto, principalmente no "config.js".

11. Entrega do projeto

O projeto pode ser entregue ao cliente com os arquivos-fonte, permitindo acesso à estrutura do site e a possibilidade de realizar futuras alterações.

A documentação complementar inclui:

- Guia de Personalização: orientações para modificar as informações, cores, serviços, diferenciais e imagens.
- Guia de Publicação: orientações para organizar os arquivos e publicar o site em um serviço de hospedagem.

O cliente deve manter uma cópia de segurança dos arquivos e verificar as alterações antes de publicar uma nova versão.

---

Site Essencial — Sites institucionais simples, profissionais e personalizáveis.