# Modelo de Site para Barbearia — Contexto do produto

## Usuários

Clientes de uma barbearia buscando cortes, barba ou produtos e querendo
consultar serviços, horários e informações de contato.

## Objetivo

Facilitar a descoberta dos serviços e a solicitação de um horário. Endereço,
funcionamento e contato também devem ser fáceis de encontrar.

## Restrições importantes

- Usar português do Brasil e preços em reais.
- Preservar a identidade urbana escura da marca.
- Manter a experiência responsiva, especialmente em dispositivos móveis, e
acessível por teclado e leitores de tela.
- O pedido de horário (serviço, barbeiro, dia e hora) abre o WhatsApp com uma mensagem pré-preenchida; a solicitação
só é enviada quando a pessoa a confirma no WhatsApp. O site não confirma
horários nem processa compras. O carrinho fica apenas neste navegador.
- O contato é feito por WhatsApp, telefone ou mapa.
- Com `calendarApiUrl` preenchido, o site marca direto no Google Agenda do
  barbeiro (ver `google-agenda/COMO-INSTALAR.md`) e só confirma quando a agenda responde.
- `serviceMode` em `src/config/site.ts` define agendamento ou ordem de chegada.
- Não afirmar que uma reserva foi confirmada, uma compra processada ou uma
mensagem enviada pelo site.

## Evidências disponíveis

O projeto contém catálogo de serviços e produtos, preços, endereço, horários,
telefone e WhatsApp de demonstração. Esses dados são configuráveis em
`src/config/site.ts` e `src/data/barbershop.ts`. Não há pesquisa de usuários,
métricas de uso ou integração com um sistema de agendamento ou pagamento.

## Pontos a confirmar

- Substituir os dados ilustrativos de marca, endereço, horários, telefone e
  WhatsApp pelos dados confirmados da barbearia antes da publicação.
- Confirmar a veracidade das estatísticas comerciais exibidas no site.
- Definir como pedidos serão recebidos e processados fora desta demonstração.

## Preferência de fluxo

Para novos trabalhos visuais, começar pela implementação direta no código
(code-led) e revisar a experiência no navegador.
