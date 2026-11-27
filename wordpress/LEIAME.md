# Plugin Mentez para o site aurelioazevedo.com (WordPress)

Coloca no site:

- **Botão flutuante de WhatsApp** em todas as páginas. Ele abre o atendente virtual ou o WhatsApp da clínica, conforme a escolha na Mentez.
- **Seção “Agendamento on-line”**, integrada à agenda da Mentez. Ela aparece no fim da página inicial e na página `/agendamento-online`, que o plugin cria ao ser ativado.
- **Troca dos links de WhatsApp antigos** do site pelo número escolhido na Mentez.

## Instalar

1. No WordPress, abra **Plugins → Adicionar novo → Enviar plugin**.
2. Envie o arquivo `mentez-agendamento.zip` (desta pasta) e clique em **Ativar**.
3. Se houver outro plugin de botão de WhatsApp (Joinchat, Click to Chat…), desative-o.

Você também pode baixar o plugin, já preenchido, pela Mentez: **Configurações → Agendamento online → Instalar no site**.

## Onde se configura

- **Na Mentez** (Configurações → Agendamento online → No seu site): o número do botão, a mensagem, o título e o texto da seção, além das regras de horários.
- **No WordPress** (Configurações → Mentez): a posição do botão, se a seção aparece na página inicial e a troca dos links antigos.

Para pôr a seção em qualquer página, use o bloco “Código curto” com `[mentez_agendamento]`. Em um botão do tema, o link `#whatsapp` abre o WhatsApp escolhido e o link `#agendar` leva até a seção.

# Página inicial em blocos (sem iframe)

O arquivo `pagina-inicial-blocos.html` traz a página inicial refeita com os blocos do próprio WordPress. Tudo nela pode ser editado no editor: textos, cores, botões e ordem das seções. O arquivo `previa-pagina-inicial.png` mostra como ela fica.

## Como colocar no site

1. Instale e ative primeiro o plugin `mentez-agendamento.zip`. É ele que mostra a seção de agendamento e o botão de WhatsApp.
2. Vá em **Páginas → Adicionar nova** e dê um título, por exemplo “Início”.
3. No canto superior direito, abra o menu **⋮** e escolha **Editor de código** (atalho Ctrl+Shift+Alt+M).
4. Abra `pagina-inicial-blocos.html`, copie todo o conteúdo e cole no campo de conteúdo.
5. No mesmo menu **⋮**, volte para o **Editor visual**.
6. Em **Página → Modelo**, escolha um modelo sem título e de largura total, se o tema tiver (nomes como “Sem título”, “Largura total”, “Tela cheia” ou “Canvas”).
7. Publique a página.
8. Em **Configurações → Leitura**, marque **Uma página estática** e escolha essa página como **Página inicial**.
9. Apague a página antiga com o iframe ou deixe-a como rascunho.

## Depois

- **Foto e logo:** adicione um bloco **Imagem** onde quiser. Por exemplo, no começo da seção “Quem sou eu” ou acima do título da abertura.
- **Botões:** os links `#agendar` levam à seção de agendamento e os links `#whatsapp` abrem o WhatsApp escolhido na Mentez.
- **Antes vs agora:**
  - o efeito de rolagem lateral dos serviços virou uma grade de cartões, que funciona melhor no celular e no editor;
  - o agendamento pelo Google Agenda (janela) foi trocado pelo agendamento da Mentez.
