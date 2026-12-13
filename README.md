Site Essencial

Modelo mestre de sites reutilizáveis

O Site Essencial é um modelo de site institucional desenvolvido para pequenos negócios que desejam apresentar seus serviços, divulgar informações comerciais e facilitar o contato com clientes pela internet.

O projeto utiliza HTML, CSS e JavaScript, com estrutura reutilizável e personalização por meio de arquivos de configuração.

---

1. Objetivo do projeto

Desenvolver sites institucionais de uma página, com visual profissional, navegação simples, responsividade e contato direto pelo WhatsApp.

O modelo foi pensado para ser reutilizado em diferentes segmentos comerciais, permitindo adaptar textos, cores, serviços, informações e imagens de acordo com cada empresa.

2. Tecnologias utilizadas

- HTML5: estrutura e conteúdo das páginas.
- CSS3: aparência visual, layout e responsividade.
- JavaScript: personalização dinâmica e funcionalidades.

Não é necessário utilizar banco de dados ou backend para o funcionamento do modelo.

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
    └── imagens da empresa

Função de cada arquivo

Arquivo| Função
"index.html"| Estrutura principal do site.
"style.css"| Estilos, cores, layout e responsividade.
"script.js"| Funcionalidades e preenchimento dinâmico do conteúdo.
"config.js"| Configurações e informações personalizáveis da empresa.
"README.md"| Documentação geral do projeto.
"imagens/"| Armazenamento das imagens utilizadas no site.

4. Personalização

A maior parte das informações específicas de cada empresa pode ser modificada pelo arquivo "config.js".

Entre os elementos personalizáveis estão:

- Nome e identidade da empresa.
- Número de WhatsApp.
- Apresentação principal.
- Cores do site.
- Lista de serviços.
- Diferenciais comerciais.
- Galeria de imagens.
- Texto da seção Sobre.
- Endereço e horários de funcionamento.
- Informações do rodapé.

A quantidade de serviços e diferenciais pode ser adaptada conforme a necessidade da empresa.

5. Galeria de imagens

O modelo possui uma galeria opcional para apresentar fotos da empresa, ambiente, produtos ou trabalhos realizados.

As imagens devem ser colocadas na pasta "imagens/" e cadastradas no campo "galeria" do arquivo "config.js".

Cada imagem pode possuir:

- Caminho do arquivo.
- Texto alternativo ("alt").
- Legenda opcional.

Exemplo de cadastro:

galeria: [
  {
    arquivo: "imagens/foto-1.webp",
    alt: "Ambiente interno da empresa",
    legenda: "Nosso espaço"
  }
]

A galeria fica oculta quando não existem imagens cadastradas ou disponíveis para exibição.

6. Funcionalidades

O modelo inclui:

- Layout responsivo para dispositivos móveis e computadores.
- Navegação entre as seções.
- Apresentação institucional.
- Exibição de serviços.
- Exibição de diferenciais.
- Seção Sobre.
- Galeria opcional de imagens.
- Informações de contato.
- Botões de contato pelo WhatsApp.
- Formulário que prepara uma mensagem para envio pelo WhatsApp.
- Endereço e horários de funcionamento.
- Recursos básicos de acessibilidade.

7. Responsividade e acessibilidade

O layout é adaptado para diferentes tamanhos de tela, buscando manter uma experiência de navegação adequada em celulares, tablets e computadores.

O projeto também utiliza recursos de acessibilidade, como:

- Estrutura semântica HTML.
- Navegação identificada por regiões.
- Link para pular diretamente ao conteúdo.
- Textos alternativos nas imagens.
- Indicadores de foco para navegação por teclado.
- Respeito à preferência por redução de movimento.

8. Testes e verificação

Antes de publicar o site, recomenda-se verificar:

- Exibição correta das informações da empresa.
- Funcionamento dos links de navegação.
- Funcionamento dos botões do WhatsApp.
- Envio correto dos dados do formulário para a mensagem.
- Exibição dos serviços e diferenciais.
- Funcionamento da galeria com e sem imagens.
- Carregamento correto das imagens.
- Aparência em diferentes tamanhos de tela.
- Funcionamento dos recursos de acessibilidade.

9. Publicação

O projeto pode ser publicado em serviços de hospedagem compatíveis com arquivos estáticos.

Uma das possibilidades é o GitHub Pages.

Para publicar, é necessário disponibilizar os arquivos do projeto em um repositório e configurar a hospedagem para utilizar o arquivo "index.html" como página inicial.

O domínio e a hospedagem podem ser configurados separadamente, conforme a necessidade da empresa.

10. Limitações do modelo

O Site Essencial foi desenvolvido para funcionar como um site institucional simples.

Não inclui:

- Sistema de login ou cadastro de usuários.
- Painel administrativo.
- Banco de dados.
- CRM.
- Chatbot ou inteligência artificial.
- Agendamento automático.
- Loja virtual.
- Processamento de pagamentos.
- Blog ou sistema de gerenciamento de conteúdo.
- Upload dinâmico de imagens pelo visitante.

As alterações de conteúdo são realizadas diretamente nos arquivos do projeto.

11. Entrega do projeto

O projeto pode ser entregue com todos os arquivos-fonte, permitindo que o cliente tenha acesso à estrutura e possa realizar futuras personalizações.

A documentação de personalização e o guia de publicação complementam este README, apresentando orientações práticas para modificar e disponibilizar o site.

---

Site Essencial — Sites institucionais simples, profissionais e personalizáveis.
