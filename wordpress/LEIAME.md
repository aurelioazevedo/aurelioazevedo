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
