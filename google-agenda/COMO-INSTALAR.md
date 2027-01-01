# Como ligar o site ao Google Agenda

Faça uma vez para cada barbearia. Use uma conta do Google só para isso, separada da pessoal.

## 1. Colar o código

1. No computador, entre na conta e abra https://script.google.com.
2. Clique em **Novo projeto** e dê o nome da barbearia.
3. Apague o que estiver na tela e cole todo o conteúdo de `Codigo.gs`.
4. Confira no começo do código o nome da barbearia, os barbeiros, os serviços e os horários.
5. Clique em **Salvar**.

## 2. Criar as agendas

1. No alto da tela, escolha a função **configurar** e clique em **Executar**.
2. O Google pede autorização para mexer na agenda. Confira se é a conta certa e autorize.
   Como o código é seu e não passou por revisão do Google, pode aparecer um aviso de
   "app não verificado". Só continue se o projeto for este que você acabou de criar.
3. Abra o Google Agenda: aparece uma agenda para cada barbeiro. Elas vêm desmarcadas;
   marque a caixinha ao lado do nome para ver os horários.

## 3. Gerar o link

1. Clique em **Implantar** > **Nova implantação** (o Google pode pedir a autorização de novo) e escolha o tipo **App da Web**.
2. Em **Executar como**, escolha **Eu**.
3. Em **Quem pode acessar**, escolha **Qualquer pessoa**. O site só consegue ver
   horários livres e marcar; nomes e telefones não aparecem para quem visita.
4. Clique em **Implantar** e copie o link que termina em `/exec`.
5. Cole o link em `calendarApiUrl`, no arquivo `src/config/site.ts`, e publique o site.

## 4. Mostrar no celular do barbeiro

1. No Google Agenda, no computador, abra as configurações da agenda dele.
2. Em **Compartilhar com pessoas específicas**, coloque o e-mail do barbeiro com a
   permissão **Fazer alterações nos eventos**.
3. Ele aceita o convite por e-mail. No aplicativo Google Agenda, a agenda precisa estar marcada.

## O que explicar ao barbeiro

- Cliente que chega sem marcar também precisa ser anotado nessa agenda.
- Qualquer evento nela bloqueia o horário. Para folga ou feriado, crie um evento de dia inteiro.
- Para cancelar, é só apagar o evento. O horário volta a aparecer no site.

## Se mudar preço, serviço ou horário

Mude no site e no começo de `Codigo.gs`. Depois, em **Implantar** > **Gerenciar implantações**,
edite a implantação e escolha **Nova versão**. Assim o link continua o mesmo.
