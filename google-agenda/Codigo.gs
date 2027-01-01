/**
 * Agenda da barbearia: liga o site ao Google Agenda.
 * Cole no Google Apps Script e siga o COMO-INSTALAR.md.
 * Os ids, as durações e os horários precisam ser iguais aos do site.
 */
var BARBEARIA = 'Barbearia Cobogó';

var BARBEIROS = {
  'brb-lucas': 'Lucas Ferreira',
  'brb-rafael': 'Rafael Duarte',
  'brb-thiago': 'Thiago Nogueira',
  'brb-marcelo': 'Marcelo Costa'
};

var SERVICOS = {
  'srv-corte-bronx': { nome: 'Corte Social', minutos: 40 },
  'srv-skin-fade': { nome: 'Degradê', minutos: 45 },
  'srv-corte-maquina': { nome: 'Corte na Máquina', minutos: 30 },
  'srv-design-barba': { nome: 'Barba', minutos: 30 },
  'srv-barba-tradicional': { nome: 'Barba na Navalha', minutos: 40 },
  'srv-camuflagem': { nome: 'Pigmentação', minutos: 30 },
  'srv-combo-bronx': { nome: 'Corte + Barba', minutos: 75 },
  'srv-detox-facial': { nome: 'Limpeza de Pele', minutos: 35 },
  'srv-ritual-executivo': { nome: 'Corte + Barba + Sobrancelha', minutos: 90 }
};

// 0 = domingo, 6 = sábado. Pausa de almoço: [['09:00', '12:00'], ['14:00', '19:00']].
var HORARIOS = {
  0: [],
  1: [['09:00', '19:00']],
  2: [['09:00', '19:00']],
  3: [['09:00', '19:00']],
  4: [['09:00', '19:00']],
  5: [['09:00', '19:00']],
  6: [['09:00', '19:00']]
};

var INTERVALO_MINUTOS = 30;
var DIAS_A_FRENTE = 14;
var FUSO = '-03:00'; // Maranhão
var MAX_POR_TELEFONE = 2; // marcações futuras por número
var MAX_POR_HORA = 30; // marcações pelo site, somando todo mundo

/** Rode uma vez: cria uma agenda para cada barbeiro nesta conta do Google. */
function configurar() {
  var guardadas = PropertiesService.getScriptProperties();
  Object.keys(BARBEIROS).forEach(function (id) {
    if (!guardadas.getProperty(id)) {
      var agenda = CalendarApp.createCalendar(BARBEARIA + ' - ' + BARBEIROS[id]);
      guardadas.setProperty(id, agenda.getId());
    }
  });
}

/** O site pede os horários livres dos próximos dias. */
function doGet(pedido) {
  return responder(function () {
    var p = pedido.parameter;
    return { ok: true, dias: horariosLivres(p.servico, p.barbeiro || '', new Date()) };
  });
}

/** O site marca um horário. */
function doPost(pedido) {
  return responder(function () {
    return marcar(JSON.parse(pedido.postData.contents), new Date());
  });
}

function responder(acao) {
  var resposta;
  try {
    resposta = acao();
  } catch (erro) {
    console.error(erro);
    resposta = { ok: false, erro: 'falha' };
  }
  return ContentService.createTextOutput(JSON.stringify(resposta)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function horariosLivres(servicoId, barbeiroId, agora) {
  var minutos = servico(servicoId).minutos;
  var dias = proximosDias(agora);
  var inicio = instante(dias[0], '00:00');
  var fim = new Date(instante(dias[dias.length - 1], '00:00').getTime() + 864e5);
  var ocupados = barbeiros(barbeiroId).map(function (id) {
    return agenda(id).getEvents(inicio, fim).map(periodo);
  });

  var livres = {};
  dias.forEach(function (dia) {
    livres[dia] = horariosDoDia(dia, minutos, agora).filter(function (hora) {
      return ocupados.some(function (lista) {
        return estaLivre(lista, instante(dia, hora), minutos);
      });
    });
  });
  return livres;
}

function marcar(dados, agora) {
  var nome = String(dados.nome || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  var telefone = String(dados.telefone || '').replace(/\D/g, '');
  if (nome.length < 2 || !/^\d{10,11}$/.test(telefone)) {
    return { ok: false, erro: 'dados' };
  }

  var escolhido = servico(dados.servico);
  var candidatos = barbeiros(dados.barbeiro || '');
  var dia = String(dados.dia);
  var hora = String(dados.hora);
  if (
    proximosDias(agora).indexOf(dia) < 0 ||
    horariosDoDia(dia, escolhido.minutos, agora).indexOf(hora) < 0
  ) {
    return { ok: false, erro: 'ocupado' };
  }

  // Uma marcação por vez: evita dois clientes no mesmo horário.
  var trava = LockService.getScriptLock();
  trava.waitLock(8000);
  try {
    if (limiteAtingido(telefone, agora)) return { ok: false, erro: 'limite' };

    var inicio = instante(dia, hora);
    var fim = new Date(inicio.getTime() + escolhido.minutos * 6e4);
    for (var i = 0; i < candidatos.length; i++) {
      var id = candidatos[i];
      var lista = agenda(id).getEvents(inicio, fim).map(periodo);
      if (!estaLivre(lista, inicio, escolhido.minutos)) continue;

      agenda(id)
        .createEvent(escolhido.nome + ' - ' + nome, inicio, fim, {
          description:
            'Cliente: ' + nome +
            '\nWhatsApp: https://wa.me/55' + telefone +
            '\nMarcado pelo site.'
        })
        .setTag('telefone', telefone);
      contarMarcacao();
      return { ok: true, barbeiro: id };
    }
    return { ok: false, erro: 'ocupado' };
  } finally {
    trava.releaseLock();
  }
}

function limiteAtingido(telefone, agora) {
  if (Number(CacheService.getScriptCache().get('hora') || 0) >= MAX_POR_HORA) return true;
  var fim = new Date(agora.getTime() + (DIAS_A_FRENTE + 1) * 864e5);
  var total = 0;
  Object.keys(BARBEIROS).forEach(function (id) {
    agenda(id).getEvents(agora, fim).forEach(function (evento) {
      if (evento.getTag('telefone') === telefone) total++;
    });
  });
  return total >= MAX_POR_TELEFONE;
}

function contarMarcacao() {
  var cache = CacheService.getScriptCache();
  cache.put('hora', String(Number(cache.get('hora') || 0) + 1), 3600);
}

function servico(id) {
  if (!Object.prototype.hasOwnProperty.call(SERVICOS, id)) throw new Error('Serviço: ' + id);
  return SERVICOS[id];
}

/** Sem preferência, vale qualquer barbeiro. */
function barbeiros(id) {
  if (!id) return Object.keys(BARBEIROS);
  if (!Object.prototype.hasOwnProperty.call(BARBEIROS, id)) throw new Error('Barbeiro: ' + id);
  return [id];
}

function agenda(id) {
  var encontrada = CalendarApp.getCalendarById(
    PropertiesService.getScriptProperties().getProperty(id)
  );
  if (!encontrada) throw new Error('Agenda não encontrada. Rode configurar: ' + id);
  return encontrada;
}

function periodo(evento) {
  return [evento.getStartTime().getTime(), evento.getEndTime().getTime()];
}

/** Qualquer evento na agenda ocupa o horário, inclusive um "Folga" de dia inteiro. */
function estaLivre(lista, inicio, minutos) {
  var de = inicio.getTime();
  var ate = de + minutos * 6e4;
  return lista.every(function (p) {
    return p[1] <= de || p[0] >= ate;
  });
}

function proximosDias(agora) {
  var hoje = new Date(agora.getTime() - 3 * 36e5); // mesmo fuso de FUSO
  var dias = [];
  for (var i = 0; i < DIAS_A_FRENTE; i++) {
    dias.push(new Date(hoje.getTime() + i * 864e5).toISOString().slice(0, 10));
  }
  return dias;
}

function horariosDoDia(dia, minutos, agora) {
  var horas = [];
  var semana = new Date(dia + 'T12:00:00Z').getUTCDay();
  HORARIOS[semana].forEach(function (turno) {
    for (var m = emMinutos(turno[0]); m + minutos <= emMinutos(turno[1]); m += INTERVALO_MINUTOS) {
      var hora = ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2);
      if (instante(dia, hora) > agora) horas.push(hora);
    }
  });
  return horas;
}

function emMinutos(hora) {
  var partes = hora.split(':').map(Number);
  return partes[0] * 60 + partes[1];
}

function instante(dia, hora) {
  return new Date(dia + 'T' + hora + ':00' + FUSO);
}
