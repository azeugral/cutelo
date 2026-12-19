/* Cutelo — MVP navegável. JS puro, dados de exemplo no localStorage. */
const NOME = 'Cutelo';
const CHAVE = 'cutelo-mvp-v1';

const FUNCOES = {
  balcao:    { nome: 'Balcão', h: 25 },
  desossa:   { nome: 'Desossa', h: 32 },
  porcion:   { nome: 'Porcionamento', h: 24 },
  linguica:  { nome: 'Linguiça e temperados', h: 26 },
  churrasco: { nome: 'Churrasco · evento', h: 35 },
};
const TAXA = 0.12;
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const PERIODOS = ['Manhã', 'Tarde', 'Noite'];

/* ---------- utilidades ---------- */
const hoje = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const dia = off => { const d = hoje(); d.setDate(d.getDate() + off); return d.toISOString().slice(0, 10); };
const dt = iso => new Date(iso + 'T12:00:00');
const fmtDia = iso => { const d = dt(iso); return `${DIAS[d.getDay()]} ${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`; };
const brl = v => 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const horas = (i, f) => { const [a, b] = i.split(':').map(Number), [c, e] = f.split(':').map(Number); let m = (c * 60 + e) - (a * 60 + b); if (m <= 0) m += 1440; return m / 60; };
const hh = h => h.replace(':00', 'h').replace(':', 'h');
const iniciais = n => n.split(' ').filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase();
const passou = iso => dt(iso) < hoje();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function sugerido(funcao, data, ini, fim) {
  const d = dt(data);
  let v = horas(ini, fim) * FUNCOES[funcao].h;
  if (d.getDay() === 0 || d.getDay() === 6) v *= 1.15;
  if (d.getMonth() === 11) v *= 1.1;
  return Math.round(v / 10) * 10;
}

/* ---------- dados de exemplo ---------- */
function semente() {
  const acougueiros = [
    { id: 'r1', nome: 'Reginaldo Souza', bairro: 'Saúde', km: 2.1, anos: 22, turnos: 64, esp: { desossa: 4.9, balcao: 4.6, porcion: 4.7 }, ferramenta: true, cursos: ['Boas práticas (ANVISA)', 'Atestado de saúde'], bio: 'Desossa de dianteiro e traseiro, 15 anos em frigorífico e 7 em balcão de bairro. Levo faca, chaira e luva de aço.' },
    { id: 'a2', nome: 'Marcos Tavares', bairro: 'Ipiranga', km: 3.4, anos: 15, turnos: 41, esp: { balcao: 4.8, linguica: 4.9 }, ferramenta: true, cursos: ['Boas práticas (ANVISA)'], bio: 'Balcão e linguiça artesanal. Bom de atendimento, conheço os cortes do cliente de bairro.' },
    { id: 'a3', nome: 'Edson Lima', bairro: 'Jabaquara', km: 4.0, anos: 30, turnos: 112, esp: { desossa: 5.0, porcion: 4.8 }, ferramenta: true, cursos: ['Boas práticas (ANVISA)', 'Atestado de saúde', 'NR-36'], bio: 'Trinta anos de desossa. Rendimento alto e acabamento limpo, faço peça para churrascaria.' },
    { id: 'a4', nome: 'Juliana Prado', bairro: 'Vila Mariana', km: 1.2, anos: 6, turnos: 23, esp: { churrasco: 4.9, porcion: 4.6, balcao: 4.5 }, ferramenta: false, cursos: ['Boas práticas (ANVISA)', 'Curso Açougueiro de Valor'], bio: 'Cortes de churrasco e porcionamento para vitrine. Trabalho também em evento.' },
    { id: 'a5', nome: 'Antônio Ferreira', bairro: 'Cursino', km: 5.6, anos: 18, turnos: 57, esp: { balcao: 4.7, desossa: 4.5 }, ferramenta: true, cursos: ['Atestado de saúde'], bio: 'Balcão em supermercado e açougue de bairro. Disponível fim de semana.' },
    { id: 'a6', nome: 'Wellington Dias', bairro: 'Sacomã', km: 6.3, anos: 9, turnos: 30, esp: { churrasco: 4.8, linguica: 4.4 }, ferramenta: true, cursos: ['Boas práticas (ANVISA)'], bio: 'Assador e açougueiro. Monto kit churrasco e atendo evento.' },
    { id: 'a7', nome: 'Paulo Henrique Reis', bairro: 'Moema', km: 2.8, anos: 2, turnos: 0, esp: { balcao: 0, porcion: 0 }, ferramenta: false, cursos: ['Curso Açougueiro de Valor'], bio: 'Formado no curso de açougueiro este ano. Procurando os primeiros turnos.' },
    { id: 'a8', nome: 'Sebastião Nunes', bairro: 'Vila Clementino', km: 1.9, anos: 35, turnos: 88, esp: { desossa: 4.8, balcao: 4.9, linguica: 4.7 }, ferramenta: true, cursos: ['Boas práticas (ANVISA)', 'Atestado de saúde'], bio: 'Fui dono de açougue por 20 anos. Cubro folga e férias.' },
  ];
  const depos = {
    r1: [['Desossou três traseiros em quatro horas, sem sobra de carne no osso.', 'Empório do Boi · desossa'], ['Pontual e organizado. Já virou o primeiro que a gente chama.', 'Casa de Carnes Primavera · balcão']],
    a3: [['O melhor rendimento que já vi aqui.', 'Mercado São Judas · desossa']],
    a8: [['Conhece cliente de bairro, o balcão andou sozinho.', 'Açougue Bom Corte · balcão']],
  };
  const turnosAcougue = [
    { id: 't1', data: dia(1), ini: '07:00', fim: '15:00', funcao: 'balcao', valor: sugerido('balcao', dia(1), '07:00', '15:00'), obs: 'Sábado de movimento. Uniforme fornecido.', ferramenta: false, status: 'aberto', candidatos: ['a2', 'a5', 'a8'], contratado: null, nota: null },
    { id: 't2', data: dia(3), ini: '05:00', fim: '13:00', funcao: 'desossa', valor: sugerido('desossa', dia(3), '05:00', '13:00'), obs: 'Chegam 4 traseiros. Trazer faca e luva de aço.', ferramenta: true, status: 'confirmado', candidatos: ['a3', 'r1'], contratado: 'a3', nota: null },
    { id: 't3', data: dia(-2), ini: '08:00', fim: '16:00', funcao: 'porcion', valor: sugerido('porcion', dia(-2), '08:00', '16:00'), obs: 'Bandejas de vitrine para o fim de semana.', ferramenta: false, status: 'confirmado', candidatos: ['a4'], contratado: 'a4', nota: null },
    { id: 't4', data: dia(-6), ini: '07:00', fim: '15:00', funcao: 'balcao', valor: sugerido('balcao', dia(-6), '07:00', '15:00'), obs: '', ferramenta: false, status: 'concluido', candidatos: ['r1'], contratado: 'r1', nota: 5 },
  ];
  const turnosFora = [
    { id: 'f1', loja: 'Empório do Boi', bairro: 'Ipiranga', km: 3.9, data: dia(2), ini: '05:00', fim: '13:00', funcao: 'desossa', valor: sugerido('desossa', dia(2), '05:00', '13:00'), obs: 'Desossa de traseiro para a semana.', ferramenta: true, status: 'confirmado' },
    { id: 'f2', loja: 'Mercado São Judas', bairro: 'Jabaquara', km: 4.4, data: dia(1), ini: '10:00', fim: '18:00', funcao: 'churrasco', valor: sugerido('churrasco', dia(1), '10:00', '18:00'), obs: 'Ilha de churrasco na entrada da loja.', ferramenta: false, status: 'aberto' },
    { id: 'f3', loja: 'Açougue Bom Corte', bairro: 'Vila Clementino', km: 1.6, data: dia(4), ini: '07:00', fim: '13:00', funcao: 'balcao', valor: sugerido('balcao', dia(4), '07:00', '13:00'), obs: 'Cobrir folga do balconista.', ferramenta: false, status: 'candidatado' },
    { id: 'f4', loja: 'Supermercado Cidade Nova', bairro: 'Cursino', km: 5.1, data: dia(5), ini: '06:00', fim: '14:00', funcao: 'porcion', valor: sugerido('porcion', dia(5), '06:00', '14:00'), obs: 'Véspera de feriado, porcionar para vitrine.', ferramenta: false, status: 'aberto' },
    { id: 'f5', loja: 'Casa do Churrasco Saúde', bairro: 'Saúde', km: 0.9, data: dia(6), ini: '08:00', fim: '16:00', funcao: 'linguica', valor: sugerido('linguica', dia(6), '08:00', '16:00'), obs: 'Produção de linguiça toscana e cuiabana.', ferramenta: false, status: 'aberto' },
    { id: 'f6', loja: 'Empório do Boi', bairro: 'Ipiranga', km: 3.9, data: dia(8), ini: '05:00', fim: '13:00', funcao: 'desossa', valor: sugerido('desossa', dia(8), '05:00', '13:00'), obs: 'Trazer faca e luva de aço.', ferramenta: true, status: 'aberto' },
  ];
  const disp = {};
  DIAS.forEach((d, i) => { disp[i] = [i === 5 || i === 6 || i === 0, i === 6 || i === 3, false]; });
  const pix = [
    { loja: 'Casa de Carnes Primavera', funcao: 'balcao', data: dia(-6), valor: turnosAcougue[3].valor, st: 'pago' },
    { loja: 'Empório do Boi', funcao: 'desossa', data: dia(-9), valor: 290, st: 'pago' },
    { loja: 'Mercado São Judas', funcao: 'desossa', data: dia(-13), valor: 290, st: 'pago' },
    { loja: 'Açougue Bom Corte', funcao: 'balcao', data: dia(-16), valor: 180, st: 'pago' },
  ];
  return { acougueiros, depos, turnosAcougue, turnosFora, disp, pix, seq: 10 };
}

let S;
try { S = JSON.parse(localStorage.getItem(CHAVE)) || semente(); } catch (e) { S = semente(); }
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} };
salvar();

const pessoa = id => S.acougueiros.find(a => a.id === id);
const notaGeral = a => { const v = Object.values(a.esp).filter(x => x > 0); return v.length ? (v.reduce((s, x) => s + x, 0) / v.length) : 0; };
const MEU_ACOUGUE = { nome: 'Casa de Carnes Primavera', bairro: 'Vila Mariana', km: 0 };

/* status do turno no lado do açougue (turno passado sem nota vira "avaliar") */
function stAcougue(t) {
  if (t.status === 'confirmado' && passou(t.data)) return 'avaliar';
  if (t.status === 'aberto' && passou(t.data)) return 'expirado';
  return t.status;
}
const ROT = { aberto: 'Aberto', confirmado: 'Confirmado', avaliar: 'Avaliar', concluido: 'Concluído', expirado: 'Expirou' };

/* ---------- toast ---------- */
let tt;
function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2600); }

/* ---------- peças ---------- */
function etiqueta(t, { loja, bairro, km, rodape, link }) {
  const tag = link ? 'a' : 'div';
  return `<${tag} class="etq" ${link ? `href="${link}"` : ''}>
    <div class="etq-topo">${esc(loja)} <span>${esc(bairro)}</span></div>
    <div class="etq-campos">
      <div class="etq-campo"><small>Função</small><b>${FUNCOES[t.funcao].nome}</b></div>
      <div class="etq-campo"><small>Data</small><b>${fmtDia(t.data)}</b></div>
      <div class="etq-campo"><small>Turno</small><b>${hh(t.ini)}–${hh(t.fim)} · ${horas(t.ini, t.fim)} h</b></div>
      <div class="etq-campo"><small>Distância</small><b>${km != null ? km.toFixed(1).replace('.', ',') + ' km' : '—'}</b></div>
    </div>
    <div class="etq-total"><div><small>Valor do turno</small><div class="etq-valor">${brl(t.valor)}</div></div><div class="barras"></div></div>
    ${rodape ? `<div class="rodape-etq">${rodape}</div>` : ''}
  </${tag}>`;
}

function qrSvg(seed) {
  let x = 0; for (const c of seed) x = (x * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => { x = (x * 1103515245 + 12345) >>> 0; return x / 4294967296; };
  const n = 25; let r = '';
  const finder = (cx, cy) => `<rect x="${cx}" y="${cy}" width="7" height="7" fill="#1B1A17"/><rect x="${cx + 1}" y="${cy + 1}" width="5" height="5" fill="#FBFAF6"/><rect x="${cx + 2}" y="${cy + 2}" width="3" height="3" fill="#1B1A17"/>`;
  const livre = (i, j) => !((i < 8 && j < 8) || (i > n - 9 && j < 8) || (i < 8 && j > n - 9));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (livre(i, j) && rnd() > .52) r += `<rect x="${i}" y="${j}" width="1" height="1"/>`;
  return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" width="190" height="190" style="display:block;margin:1rem auto;background:#FBFAF6;outline:2px solid #1B1A17" shape-rendering="crispEdges"><g fill="#1B1A17">${r}</g>${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`;
}

function cartaoPessoa(a, { turno, botoes = true }) {
  const forte = Object.entries(a.esp).sort((x, y) => y[1] - x[1]);
  const novo = a.turnos === 0;
  return `<div class="cand">
    <a class="cand-topo" href="#acougue/perfil/${a.id}${turno ? '?t=' + turno.id : ''}">
      <div class="ini g">${iniciais(a.nome)}</div>
      <div><b>${esc(a.nome)}</b><span>${esc(a.bairro)} · ${a.km.toFixed(1).replace('.', ',')} km</span><span>${a.anos} anos de ofício · ${novo ? 'sem turnos ainda' : a.turnos + ' turnos'}</span>
      ${novo ? '<span class="tag avaliar" style="min-width:0;margin-top:.4rem">Novo</span>' : `<span class="nota" style="margin-top:.3rem;display:block">${notaGeral(a).toFixed(1).replace('.', ',')}</span>`}</div>
    </a>
    <div class="cand-meio">
      <div class="esp">${forte.map(([f, n]) => `<span class="${turno && f === turno.funcao ? 'forte' : ''}">${FUNCOES[f].nome}${n ? ' ' + n.toFixed(1).replace('.', ',') : ''}</span>`).join('')}</div>
      <div class="selos">${a.ferramenta ? '<span><i>✓</i> Ferramenta própria</span>' : ''}${a.cursos.includes('Boas práticas (ANVISA)') ? '<span><i>✓</i> Boas práticas</span>' : ''}${a.cursos.includes('Atestado de saúde') ? '<span><i>✓</i> Atestado</span>' : ''}</div>
    </div>
    ${botoes ? `<div class="cand-pe">
      <a class="btn claro" href="#acougue/perfil/${a.id}${turno ? '?t=' + turno.id : ''}">Ver perfil</a>
      ${turno ? `<button class="btn" data-acao="contratar" data-t="${turno.id}" data-p="${a.id}">Contratar</button>` : `<button class="btn" data-acao="convidar" data-p="${a.id}">Convidar</button>`}
    </div>` : ''}
  </div>`;
}

/* ---------- telas do açougue ---------- */
function telaPainel() {
  const ts = [...S.turnosAcougue].sort((a, b) => a.data.localeCompare(b.data));
  const proximos = ts.filter(t => !passou(t.data));
  const pend = ts.filter(t => stAcougue(t) === 'avaliar');
  const gasto = ts.filter(t => ['concluido', 'avaliar'].includes(stAcougue(t)) || (t.status === 'confirmado')).reduce((s, t) => s + t.valor * (1 + TAXA), 0);
  const abertos = proximos.filter(t => t.status === 'aberto');
  const cands = abertos.reduce((s, t) => s + t.candidatos.length, 0);
  const favs = S.acougueiros.filter(a => ['r1', 'a3', 'a8'].includes(a.id));
  return `
  <div class="quem"><div><h1>${MEU_ACOUGUE.nome}</h1><p>${MEU_ACOUGUE.bairro} · São Paulo · Plano por turno</p></div>
    <a class="btn boi" href="#acougue/publicar">Publicar turno</a></div>
  <div class="kpis">
    <div class="kpi"><small>Próximos turnos</small><b>${proximos.length}</b></div>
    <div class="kpi"><small>Candidatos esperando</small><b>${cands}</b></div>
    <div class="kpi"><small>Para avaliar</small><b>${pend.length}</b></div>
    <div class="kpi"><small>Gasto no mês</small><b>${brl(Math.round(gasto)).replace(',00', '')}</b></div>
  </div>
  <div class="duas-col">
    <div>
      <div class="card"><div class="card-cab"><h2>Turnos</h2><a class="btn claro sm" href="#acougue/publicar">Novo</a></div>
        <div>${ts.length ? ts.slice().sort((a, b) => passou(a.data) - passou(b.data) || (passou(a.data) ? b.data.localeCompare(a.data) : a.data.localeCompare(b.data))).map(t => {
          const st = stAcougue(t), p = t.contratado && pessoa(t.contratado);
          const d = dt(t.data);
          return `<a class="linha" href="#acougue/turno/${t.id}">
            <div class="data-bloco"><small>${DIAS[d.getDay()]}</small><b>${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}</b></div>
            <div class="o"><b>${FUNCOES[t.funcao].nome} · ${hh(t.ini)}–${hh(t.fim)}</b><span>${p ? esc(p.nome) : t.candidatos.length + ' candidato' + (t.candidatos.length === 1 ? '' : 's')}</span></div>
            <div class="v">${brl(t.valor)}</div>
            <span class="tag ${st === 'expirado' ? 'concluido' : st}">${st === 'aberto' && t.candidatos.length ? t.candidatos.length + ' candidato' + (t.candidatos.length > 1 ? 's' : '') : ROT[st]}</span>
          </a>`;
        }).join('') : '<div class="vazio">Nenhum turno ainda.</div>'}</div>
      </div>
    </div>
    <div>
      <div class="card"><div class="card-cab"><h2>Favoritos</h2><a class="btn claro sm" href="#acougue/acougueiros">Buscar</a></div>
        <div>${favs.map(a => `<a class="mini" href="#acougue/perfil/${a.id}"><div class="ini">${iniciais(a.nome)}</div><div><b>${esc(a.nome)}</b><span>${Object.keys(a.esp).map(f => FUNCOES[f].nome).slice(0, 2).join(' · ')}</span></div><span class="nota">${notaGeral(a).toFixed(1).replace('.', ',')}</span></a>`).join('')}</div>
      </div>
      <div class="card"><div class="card-cab"><h2>Livres esta semana</h2></div>
        <div>${S.acougueiros.filter(a => !favs.includes(a)).slice(0, 4).map(a => `<a class="mini" href="#acougue/perfil/${a.id}"><div class="ini">${iniciais(a.nome)}</div><div><b>${esc(a.nome)}</b><span>${a.km.toFixed(1).replace('.', ',')} km · ${a.anos} anos</span></div>${a.turnos ? `<span class="nota">${notaGeral(a).toFixed(1).replace('.', ',')}</span>` : '<span class="mono" style="font-size:.72rem;color:var(--boi)">NOVO</span>'}</a>`).join('')}</div>
      </div>
    </div>
  </div>`;
}

let rascunho = null;
function telaPublicar(q) {
  const base = q.p ? { p: q.p } : {};
  if (!rascunho) rascunho = { data: dia(hoje().getDay() === 6 ? 7 : 6 - hoje().getDay()), ini: '07:00', fim: '15:00', funcao: 'balcao', obs: '', ferramenta: false, valor: null, ...base };
  const r = rascunho;
  const sug = sugerido(r.funcao, r.data, r.ini, r.fim);
  const v = r.valor || sug;
  const convidado = r.p && pessoa(r.p);
  return `
  <a class="voltar" href="#acougue/painel">← Painel</a>
  <div class="quem"><div><h1>Publicar turno</h1><p>${convidado ? `O convite vai direto para ${esc(convidado.nome)}. Se ele recusar, o turno abre para todos.` : 'Quem marcou disponibilidade no horário recebe o aviso na hora.'}</p></div></div>
  <div class="duas-col">
    <div><div class="card"><div class="card-corpo">
      <form class="form" id="formTurno">
        <div class="campo cheio"><span class="rot">Função</span>
          <div class="chips">${Object.entries(FUNCOES).map(([k, f]) => `<button type="button" class="chip ${r.funcao === k ? 'on' : ''}" data-acao="funcao" data-f="${k}">${f.nome}</button>`).join('')}</div></div>
        <div class="campo"><label for="fData">Data</label><input id="fData" type="date" name="data" value="${r.data}" min="${dia(0)}"></div>
        <div class="campo"><label for="fValor">Valor do turno (R$)</label><input id="fValor" type="number" name="valor" min="80" step="10" value="${v}"></div>
        <div class="campo"><label for="fIni">Entrada</label><input id="fIni" type="time" name="ini" value="${r.ini}"></div>
        <div class="campo"><label for="fFim">Saída</label><input id="fFim" type="time" name="fim" value="${r.fim}"></div>
        <div class="campo cheio"><label for="fObs">Recado para o açougueiro</label><textarea id="fObs" name="obs" placeholder="Ex.: chegam 4 traseiros, uniforme fornecido, entrada pelos fundos.">${esc(r.obs)}</textarea></div>
        <label class="check cheio campo" style="flex-direction:row"><input type="checkbox" name="ferramenta" ${r.ferramenta ? 'checked' : ''}> Precisa trazer faca, chaira e luva de aço</label>
        <div class="form-acoes"><a class="btn claro" href="#acougue/painel">Cancelar</a><button class="btn boi" type="submit">Publicar turno</button></div>
      </form>
    </div></div></div>
    <div><div class="previa-lado">
      <span class="rot">Como o açougueiro vê</span>
      ${etiqueta({ ...r, valor: v }, { loja: MEU_ACOUGUE.nome, bairro: MEU_ACOUGUE.bairro, km: 2.1, rodape: `<span>Sugerido ${brl(sug)}</span><b>${v >= sug ? 'Valor bom' : 'Abaixo do sugerido'}</b>` })}
      <div class="card" style="margin-top:1.2rem"><div class="resumo">
        <div><span>Açougueiro recebe</span><span>${brl(v)}</span></div>
        <div><span>Taxa ${NOME} (12%)</span><span>${brl(v * TAXA)}</span></div>
        <div><span>Você paga</span><span>${brl(v * (1 + TAXA))}</span></div>
      </div></div>
    </div></div>
  </div>`;
}

function telaTurnoAcougue(id) {
  const t = S.turnosAcougue.find(x => x.id === id);
  if (!t) return '<div class="vazio">Turno não encontrado.</div>';
  const st = stAcougue(t), p = t.contratado && pessoa(t.contratado);
  let corpo = '';
  if (st === 'aberto') {
    const cs = t.candidatos.map(pessoa).sort((a, b) => (b.esp[t.funcao] || 0) - (a.esp[t.funcao] || 0));
    corpo = `<h2 style="font-size:1.35rem;margin:2rem 0 1rem;text-align:center">${cs.length ? `${cs.length} candidato${cs.length > 1 ? 's' : ''}, ordenados pela nota em ${FUNCOES[t.funcao].nome.toLowerCase()}` : 'Ainda sem candidatos'}</h2>
      ${cs.length ? `<div class="cands">${cs.map(a => cartaoPessoa(a, { turno: t })).join('')}</div>` : '<div class="vazio">Avisamos quem está livre no horário. Troque para a visão Açougueiro e candidate-se para ver chegar aqui.</div>'}`;
  } else if (st === 'confirmado') {
    corpo = `<div class="duas-col" style="margin-top:1.6rem"><div>${cartaoPessoa(p, { botoes: false })}</div>
      <div><div class="card"><div class="card-cab"><h2>Check-in no balcão</h2></div><div class="card-corpo" style="text-align:center">
      <p style="font-size:.9rem;color:var(--tinta-2)">Deixe este QR no balcão. ${esc(p.nome.split(' ')[0])} lê com o celular na entrada e na saída.</p>${qrSvg(t.id)}
      <button class="btn claro sm" data-acao="cancelar" data-t="${t.id}">Cancelar turno</button></div></div></div></div>`;
  } else if (st === 'avaliar') {
    corpo = `<div class="card" style="margin-top:1.6rem;max-width:640px;margin-inline:auto"><div class="card-cab"><h2>Como foi o turno de ${esc(p.nome.split(' ')[0])}?</h2></div>
      <div class="card-corpo" style="text-align:center;display:grid;gap:1.1rem;justify-items:center">
      <p style="color:var(--tinta-2);font-size:.93rem">A nota vale para ${FUNCOES[t.funcao].nome.toLowerCase()}. O pagamento de ${brl(t.valor)} é liberado assim que você avaliar.</p>
      <div class="estrelas" id="estrelas">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-acao="estrela" data-n="${n}" aria-label="${n}">★</button>`).join('')}</div>
      <label class="check"><input type="checkbox" id="fav" checked> Adicionar aos favoritos</label>
      <button class="btn boi" data-acao="avaliar" data-t="${t.id}" id="btnAvaliar" disabled>Avaliar e liberar pagamento</button></div></div>`;
  } else if (st === 'concluido') {
    corpo = `<div class="aviso" style="margin-top:1.6rem;text-align:center">Turno concluído. Você deu <b>${'★'.repeat(t.nota)}</b> para ${esc(p.nome)}. Pagamento liberado via Pix.</div>`;
  } else {
    corpo = '<div class="vazio">Esse turno passou sem ninguém contratado.</div>';
  }
  return `<a class="voltar" href="#acougue/painel">← Painel</a>
    <div class="quem"><div><h1>${FUNCOES[t.funcao].nome} · ${fmtDia(t.data)}</h1><p>${hh(t.ini)}–${hh(t.fim)} · ${brl(t.valor)} · ${t.obs ? esc(t.obs) : 'sem recado'}</p></div><span class="tag ${st === 'expirado' ? 'concluido' : st}">${ROT[st]}</span></div>
    ${corpo}`;
}

let filtroBusca = 'todas';
function telaBusca() {
  const lista = S.acougueiros.filter(a => a.id !== 'r1' || true)
    .filter(a => filtroBusca === 'todas' || a.esp[filtroBusca] !== undefined)
    .sort((a, b) => filtroBusca === 'todas' ? a.km - b.km : (b.esp[filtroBusca] || 0) - (a.esp[filtroBusca] || 0));
  return `<div class="quem"><div><h1>Açougueiros na região</h1><p>${lista.length} perto de ${MEU_ACOUGUE.bairro}, com perfil conferido.</p></div></div>
    <div class="filtros">${[['todas', 'Todas as funções'], ...Object.entries(FUNCOES).map(([k, f]) => [k, f.nome])].map(([k, n]) => `<button class="chip ${filtroBusca === k ? 'on' : ''}" data-acao="filtroBusca" data-f="${k}">${n}</button>`).join('')}</div>
    <div class="cands">${lista.map(a => cartaoPessoa(a, {})).join('')}</div>`;
}

function telaPerfil(id, q) {
  const a = pessoa(id); if (!a) return '<div class="vazio">Perfil não encontrado.</div>';
  const t = q.t && S.turnosAcougue.find(x => x.id === q.t);
  const dep = S.depos[a.id] || [];
  return `<a class="voltar" href="${t ? '#acougue/turno/' + t.id : '#acougue/acougueiros'}">← ${t ? 'Candidatos' : 'Açougueiros'}</a>
  <div class="card"><div class="perfil-topo"><div class="ini g">${iniciais(a.nome)}</div>
    <div><h1>${esc(a.nome)}</h1><p style="color:var(--tinta-2)">${esc(a.bairro)} · ${a.km.toFixed(1).replace('.', ',')} km · ${a.anos} anos de ofício · ${a.turnos} turnos no ${NOME}</p></div>
    ${t && t.status === 'aberto' ? `<button class="btn boi" data-acao="contratar" data-t="${t.id}" data-p="${a.id}">Contratar para ${fmtDia(t.data)}</button>` : `<button class="btn boi" data-acao="convidar" data-p="${a.id}">Convidar para um turno</button>`}
  </div></div>
  <div class="duas-col" style="margin-top:1.5rem">
    <div>
      <div class="card"><div class="card-cab"><h2>Nota por função</h2></div><div class="card-corpo notas-esp">
        ${Object.entries(a.esp).map(([f, n]) => `<div class="barra-nota"><span>${FUNCOES[f].nome}</span><div class="trilho"><i style="width:${n / 5 * 100}%"></i></div><b>${n ? n.toFixed(1).replace('.', ',') : '—'}</b></div>`).join('')}
      </div></div>
      <div class="card"><div class="card-cab"><h2>O que os açougues disseram</h2></div><div class="card-corpo">
        ${dep.length ? dep.map(([d, o]) => `<div class="depo">"${esc(d)}"<small>${esc(o)}</small></div>`).join('') : '<div class="vazio" style="padding:1rem">Ainda sem avaliações. O primeiro turno sai com selo "novo".</div>'}
      </div></div>
    </div>
    <div>
      <div class="card"><div class="card-cab"><h2>Sobre</h2></div><div class="card-corpo" style="font-size:.95rem">${esc(a.bio)}</div></div>
      <div class="card"><div class="card-cab"><h2>Documentos e ferramentas</h2></div><div class="card-corpo" style="display:grid;gap:.6rem;font-size:.92rem">
        ${a.cursos.map(c => `<div><span style="color:var(--verde);font-weight:700">✓</span> ${esc(c)}</div>`).join('')}
        <div>${a.ferramenta ? '<span style="color:var(--verde);font-weight:700">✓</span> Leva faca, chaira e luva de aço' : '<span style="color:var(--tinta-2)">— Usa a ferramenta do açougue</span>'}</div>
      </div></div>
    </div>
  </div>`;
}

/* ---------- telas do açougueiro ---------- */
const EU = 'r1';
let filtroFreela = 'todas';
function turnosParaMim() {
  const meus = S.turnosAcougue.filter(t => !passou(t.data) && (t.status === 'aberto' || t.contratado === EU)).map(t => ({
    ...t, loja: MEU_ACOUGUE.nome, bairro: MEU_ACOUGUE.bairro, km: 2.1, interno: true,
    status: t.contratado === EU ? 'confirmado' : t.candidatos.includes(EU) ? 'candidatado' : t.status === 'aberto' ? 'aberto' : 'fechado',
  })).filter(t => t.status !== 'fechado');
  return [...meus, ...S.turnosFora.filter(t => !passou(t.data))].sort((a, b) => a.data.localeCompare(b.data));
}

function rodapeFreela(t) {
  if (t.status === 'confirmado') return '<span>Seu turno</span><b>Confirmado</b>';
  if (t.status === 'candidatado') return '<span>Candidatura enviada</span><b class="novo">Aguardando</b>';
  return `<span>${t.ferramenta ? 'Levar ferramenta' : 'Ferramenta do açougue'}</span><b>${t.interno ? 'Novo' : 'Aberto'}</b>`;
}

function telaFreelaTurnos() {
  const lista = turnosParaMim().filter(t => t.status === 'aberto' || t.status === 'candidatado').filter(t => filtroFreela === 'todas' || t.funcao === filtroFreela);
  return `<div class="celular">
    <div class="quem"><div><h1>Turnos perto de você</h1><p>Saúde · raio de 8 km · ${lista.length} abertos</p></div></div>
    <div class="filtros">${[['todas', 'Todos'], ...Object.entries(FUNCOES).map(([k, f]) => [k, f.nome])].map(([k, n]) => `<button class="chip ${filtroFreela === k ? 'on' : ''}" data-acao="filtroFreela" data-f="${k}">${n}</button>`).join('')}</div>
    <div class="pilha">${lista.length ? lista.map(t => etiqueta(t, { loja: t.loja, bairro: t.bairro, km: t.km, rodape: rodapeFreela(t), link: '#freela/turno/' + t.id })).join('') : '<div class="vazio">Nenhum turno nessa função agora. Marque sua disponibilidade em Agenda para receber o aviso.</div>'}</div>
  </div>`;
}

function telaFreelaTurno(id) {
  const t = turnosParaMim().find(x => x.id === id);
  if (!t) return '<div class="celular"><a class="voltar" href="#freela/turnos">← Turnos</a><div class="vazio">Esse turno já foi preenchido.</div></div>';
  const minha = pessoa(EU).esp[t.funcao];
  let acao = '';
  if (t.status === 'aberto') acao = `<button class="btn boi" style="width:100%" data-acao="candidatar" data-t="${t.id}">Quero esse turno</button>`;
  else if (t.status === 'candidatado') acao = `<div class="aviso" style="text-align:center">Candidatura enviada. Você recebe o aviso no WhatsApp quando o açougue decidir.</div><button class="btn claro" style="width:100%" data-acao="desistir" data-t="${t.id}">Desistir da candidatura</button>`;
  else acao = `<div class="card"><div class="card-cab"><h2>Check-in</h2></div><div class="card-corpo" style="text-align:center"><p style="font-size:.9rem;color:var(--tinta-2)">Chegando no balcão, leia o QR do açougue para registrar a entrada.</p><button class="btn" style="width:100%;margin-top:1rem" data-acao="checkin">Ler QR do balcão</button></div></div>`;
  return `<div class="celular">
    <a class="voltar" href="#freela/${t.status === 'confirmado' ? 'agenda' : 'turnos'}">← ${t.status === 'confirmado' ? 'Agenda' : 'Turnos'}</a>
    ${etiqueta(t, { loja: t.loja, bairro: t.bairro, km: t.km, rodape: rodapeFreela(t) })}
    <div class="card" style="margin:1.2rem 0"><div class="card-corpo" style="display:grid;gap:.7rem;font-size:.93rem">
      <div><span class="rot">Recado do açougue</span><div>${t.obs ? esc(t.obs) : 'Sem recado.'}</div></div>
      <div><span class="rot">Ferramenta</span><div>${t.ferramenta ? 'Levar faca, chaira e luva de aço' : 'O açougue fornece'}</div></div>
      <div><span class="rot">Sua nota nessa função</span><div class="mono">${minha ? '★ ' + minha.toFixed(1).replace('.', ',') : 'Ainda sem nota'}</div></div>
      <div><span class="rot">Pagamento</span><div>Pix em até 24 h depois do check-out</div></div>
    </div></div>
    <div style="display:grid;gap:1rem">${acao}</div>
  </div>`;
}

function telaAgenda() {
  const conf = turnosParaMim().filter(t => t.status === 'confirmado' || t.status === 'candidatado');
  return `<div class="celular">
    <div class="quem"><div><h1>Agenda</h1><p>Seus turnos e os horários em que você aceita convite.</p></div></div>
    <div class="pilha" style="margin-bottom:2rem">${conf.length ? conf.map(t => etiqueta(t, { loja: t.loja, bairro: t.bairro, km: t.km, rodape: rodapeFreela(t), link: '#freela/turno/' + t.id })).join('') : '<div class="vazio">Nenhum turno marcado.</div>'}</div>
    <h2 style="font-size:1.2rem;margin-bottom:.4rem;text-align:center">Quando estou livre</h2>
    <p style="text-align:center;color:var(--tinta-2);font-size:.88rem;margin-bottom:1rem">Toque para marcar. Os açougues da região veem você como disponível nesses horários.</p>
    <div class="disp"><span class="h"></span>${PERIODOS.map(p => `<span class="h">${p}</span>`).join('')}
      ${[1, 2, 3, 4, 5, 6, 0].map(d => `<span class="d">${DIAS[d]}</span>${PERIODOS.map((p, i) => `<button data-acao="disp" data-d="${d}" data-i="${i}" class="${S.disp[d][i] ? 'on' : ''}" aria-pressed="${S.disp[d][i]}">${S.disp[d][i] ? 'LIVRE' : '—'}</button>`).join('')}`).join('')}
    </div>
  </div>`;
}

function telaGanhos() {
  const total = S.pix.filter(p => p.st === 'pago').reduce((s, p) => s + p.valor, 0);
  const prox = turnosParaMim().filter(t => t.status === 'confirmado').reduce((s, t) => s + t.valor, 0);
  return `<div class="celular">
    <div class="quem"><div><h1>Ganhos</h1><p>Pix na chave cadastrada · CPF ***.481.***-07</p></div></div>
    <div class="card"><div class="ganho-total"><small>Recebido no mês</small><b>${brl(total)}</b><small>+ ${brl(prox)} dos turnos confirmados</small></div></div>
    <div class="card" style="margin-top:1.2rem"><div class="card-cab"><h2>Pagamentos</h2></div>
      <div>${S.pix.map(p => `<div class="pix"><div>${esc(p.loja)}<br><span>${FUNCOES[p.funcao].nome} · ${fmtDia(p.data)}</span></div><div><b>${brl(p.valor)}</b><div class="st" style="color:${p.st === 'pago' ? 'var(--verde)' : 'var(--ambar)'}">${p.st === 'pago' ? 'Pix enviado' : 'Liberando'}</div></div></div>`).join('')}</div>
    </div>
  </div>`;
}

function telaMeuPerfil() {
  const a = pessoa(EU);
  return `<div class="celular">
    <div class="card"><div class="perfil-topo" style="grid-template-columns:auto 1fr"><div class="ini g">${iniciais(a.nome)}</div><div><h1>${esc(a.nome)}</h1><p style="color:var(--tinta-2);font-size:.9rem">${a.anos} anos de ofício · ${a.turnos} turnos · <span class="nota">${notaGeral(a).toFixed(1).replace('.', ',')}</span></p></div></div></div>
    <div class="card" style="margin-top:1.2rem"><div class="card-cab"><h2>Funções que eu faço</h2></div><div class="card-corpo">
      <div class="chips">${Object.entries(FUNCOES).map(([k, f]) => `<button class="chip ${a.esp[k] !== undefined ? 'on' : ''}" data-acao="minhaFuncao" data-f="${k}">${f.nome}</button>`).join('')}</div></div></div>
    <div class="card" style="margin-top:1.2rem"><div class="card-cab"><h2>Nota por função</h2></div><div class="card-corpo notas-esp">
      ${Object.entries(a.esp).map(([f, n]) => `<div class="barra-nota"><span>${FUNCOES[f].nome}</span><div class="trilho"><i style="width:${n / 5 * 100}%"></i></div><b>${n ? n.toFixed(1).replace('.', ',') : '—'}</b></div>`).join('')}</div></div>
    <div class="card" style="margin-top:1.2rem"><div class="card-cab"><h2>Documentos</h2></div><div class="card-corpo" style="display:grid;gap:.6rem;font-size:.92rem">
      ${a.cursos.map(c => `<div style="display:flex;justify-content:space-between;gap:1rem"><span><span style="color:var(--verde);font-weight:700">✓</span> ${esc(c)}</span><span class="mono" style="font-size:.72rem;color:var(--tinta-2)">VÁLIDO</span></div>`).join('')}
      <label class="check" style="margin-top:.4rem"><input type="checkbox" data-acao="ferramenta" ${a.ferramenta ? 'checked' : ''}> Levo faca, chaira e luva de aço</label>
    </div></div>
  </div>`;
}

/* ---------- roteador ---------- */
const ABAS = {
  acougue: [['painel', 'Painel'], ['publicar', 'Publicar turno'], ['acougueiros', 'Açougueiros']],
  freela: [['turnos', 'Turnos'], ['agenda', 'Agenda'], ['ganhos', 'Ganhos'], ['perfil', 'Perfil']],
};

function rota() {
  const h = location.hash.slice(1) || 'acougue/painel';
  const [caminho, qs] = h.split('?');
  const [modo, tela, id] = caminho.split('/');
  const q = Object.fromEntries(new URLSearchParams(qs || ''));
  return { modo: modo === 'freela' ? 'freela' : 'acougue', tela: tela || (modo === 'freela' ? 'turnos' : 'painel'), id, q };
}

function render() {
  const r = rota();
  document.querySelectorAll('.modo a').forEach(a => a.classList.toggle('on', a.dataset.modo === r.modo));
  const pend = S.turnosAcougue.filter(t => !passou(t.data) && t.status === 'aberto').reduce((s, t) => s + t.candidatos.length, 0);
  const abas = ABAS[r.modo].map(([k, n]) => {
    const ativo = r.tela === k || (k === 'painel' && r.tela === 'turno') || (k === 'acougueiros' && r.tela === 'perfil' && r.modo === 'acougue') || (k === 'turnos' && r.tela === 'turno');
    const badge = k === 'painel' && pend ? `<span class="n">${pend}</span>` : '';
    return `<a href="#${r.modo}/${k}" class="${ativo ? 'on' : ''}">${n}${badge}</a>`;
  }).join('');
  document.getElementById('abas').innerHTML = abas;
  const nb = document.getElementById('navBaixo');
  nb.innerHTML = abas; nb.style.gridTemplateColumns = `repeat(${ABAS[r.modo].length},1fr)`;
  const T = document.getElementById('tela');
  if (r.tela !== 'publicar') rascunho = null;
  let html;
  if (r.modo === 'acougue') {
    html = r.tela === 'publicar' ? telaPublicar(r.q) : r.tela === 'turno' ? telaTurnoAcougue(r.id) : r.tela === 'acougueiros' ? telaBusca() : r.tela === 'perfil' ? telaPerfil(r.id, r.q) : telaPainel();
  } else {
    html = r.tela === 'turno' ? telaFreelaTurno(r.id) : r.tela === 'agenda' ? telaAgenda() : r.tela === 'ganhos' ? telaGanhos() : r.tela === 'perfil' ? telaMeuPerfil() : telaFreelaTurnos();
  }
  T.innerHTML = html;
  document.title = `${NOME} · ${r.modo === 'acougue' ? 'Açougue' : 'Açougueiro'}`;
}

function rerender() { const y = scrollY; render(); scrollTo(0, y); }

window.addEventListener('hashchange', () => { render(); scrollTo(0, 0); });

/* ---------- ações ---------- */
let estrela = 0;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-acao]'); if (!b) return;
  const a = b.dataset.acao;
  if (a === 'ferramenta') { pessoa(EU).ferramenta = b.checked; salvar(); return; }
  e.preventDefault();
  if (a === 'reset') { S = semente(); salvar(); rascunho = null; toast('Demo reiniciada com os dados de exemplo.'); render(); return; }
  if (a === 'funcao') { lerForm(); rascunho.funcao = b.dataset.f; rascunho.valor = null; rerender(); return; }
  if (a === 'contratar') {
    const t = S.turnosAcougue.find(x => x.id === b.dataset.t), p = pessoa(b.dataset.p);
    t.status = 'confirmado'; t.contratado = p.id; salvar();
    toast(`${p.nome.split(' ')[0]} confirmado para ${fmtDia(t.data)}. Avisamos no WhatsApp.`);
    location.hash = '#acougue/turno/' + t.id; return;
  }
  if (a === 'convidar') { rascunho = null; location.hash = '#acougue/publicar?p=' + b.dataset.p; return; }
  if (a === 'cancelar') {
    const t = S.turnosAcougue.find(x => x.id === b.dataset.t);
    t.status = 'aberto'; t.candidatos = t.candidatos.filter(c => c !== t.contratado); t.contratado = null; salvar();
    toast('Turno reaberto. Os outros candidatos foram avisados.'); rerender(); return;
  }
  if (a === 'estrela') {
    estrela = +b.dataset.n;
    document.querySelectorAll('#estrelas button').forEach(x => x.classList.toggle('on', +x.dataset.n <= estrela));
    document.getElementById('btnAvaliar').disabled = false; return;
  }
  if (a === 'avaliar') {
    const t = S.turnosAcougue.find(x => x.id === b.dataset.t), p = pessoa(t.contratado);
    t.status = 'concluido'; t.nota = estrela;
    const atual = p.esp[t.funcao] || estrela; p.esp[t.funcao] = Math.round(((atual * p.turnos + estrela) / (p.turnos + 1)) * 10) / 10; p.turnos++;
    salvar(); estrela = 0; toast(`Pagamento de ${brl(t.valor)} liberado para ${p.nome.split(' ')[0]}.`); rerender(); return;
  }
  if (a === 'filtroBusca') { filtroBusca = b.dataset.f; rerender(); return; }
  if (a === 'filtroFreela') { filtroFreela = b.dataset.f; rerender(); return; }
  if (a === 'candidatar' || a === 'desistir') {
    const id = b.dataset.t, interno = S.turnosAcougue.find(x => x.id === id);
    if (interno) interno.candidatos = a === 'candidatar' ? [...new Set([...interno.candidatos, EU])] : interno.candidatos.filter(c => c !== EU);
    else S.turnosFora.find(x => x.id === id).status = a === 'candidatar' ? 'candidatado' : 'aberto';
    salvar();
    toast(a === 'candidatar' ? (interno ? 'Candidatura enviada. Troque para a visão Açougue para ver chegar.' : 'Candidatura enviada ao açougue.') : 'Candidatura retirada.');
    rerender(); return;
  }
  if (a === 'checkin') { toast('Entrada registrada às ' + new Date().toTimeString().slice(0, 5) + '. Bom turno!'); return; }
  if (a === 'disp') { const d = b.dataset.d, i = +b.dataset.i; S.disp[d][i] = !S.disp[d][i]; salvar(); rerender(); return; }
  if (a === 'minhaFuncao') { const me = pessoa(EU), f = b.dataset.f; if (me.esp[f] !== undefined) { if (Object.keys(me.esp).length > 1) delete me.esp[f]; } else me.esp[f] = 0; salvar(); rerender(); return; }
});

function lerForm() {
  const f = document.getElementById('formTurno'); if (!f || !rascunho) return;
  const fd = new FormData(f);
  rascunho.data = fd.get('data') || rascunho.data; rascunho.ini = fd.get('ini') || rascunho.ini; rascunho.fim = fd.get('fim') || rascunho.fim;
  rascunho.obs = fd.get('obs') || ''; rascunho.ferramenta = !!fd.get('ferramenta');
  const v = +fd.get('valor'); rascunho.valor = v && v !== sugerido(rascunho.funcao, rascunho.data, rascunho.ini, rascunho.fim) ? v : rascunho.valor;
}

document.addEventListener('change', e => {
  if (!e.target.closest('#formTurno')) return;
  const nome = e.target.name;
  lerForm();
  if (nome === 'valor') rascunho.valor = +e.target.value || null;
  else if (['data', 'ini', 'fim'].includes(nome)) rascunho.valor = null;
  rerender();
});

document.addEventListener('submit', e => {
  if (e.target.id !== 'formTurno') return;
  e.preventDefault(); lerForm();
  const r = rascunho, valor = r.valor || sugerido(r.funcao, r.data, r.ini, r.fim);
  const t = { id: 't' + (++S.seq), data: r.data, ini: r.ini, fim: r.fim, funcao: r.funcao, valor, obs: r.obs, ferramenta: r.ferramenta, status: 'aberto', candidatos: [], contratado: null, nota: null };
  if (r.p) t.candidatos = [r.p];
  S.turnosAcougue.push(t); salvar(); rascunho = null;
  toast(r.p ? `Convite enviado para ${pessoa(r.p).nome.split(' ')[0]}.` : 'Turno publicado. Avisamos 6 açougueiros livres no horário.');
  location.hash = '#acougue/turno/' + t.id;
});

render();
