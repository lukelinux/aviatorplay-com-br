/** Testes da Pages Function do formulário de contato (functions/api/contato.js). */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { handleContact, validate } from '../functions/api/contato.js';

const ORIGIN = 'https://aviatorplay.com.br';
const ENV = { RESEND_API_KEY: 'chave-de-teste', CONTACT_TO: 'destino@example.com', CONTACT_FROM: 'AviatorPlay <contato@example.com>' };
const VALID = { nome: 'Maria Silva', email: 'maria@example.com', assunto: 'correcao', pagina: `${ORIGIN}/probabilidades/`, mensagem: 'O RTP citado precisa de fonte.', aceite: 'sim' };

function req(fields, headers = { Origin: ORIGIN }) {
  const body = new URLSearchParams(fields);
  return new Request(`${ORIGIN}/api/contato`, { method: 'POST', body, headers: { 'Content-Type': 'application/x-www-form-urlencoded', ...headers } });
}
const fakeFetch = (ok = true) => {
  const calls = [];
  const fn = async (url, init) => { calls.push({ url, init }); return new Response('{}', { status: ok ? 200 : 500 }); };
  fn.calls = calls;
  return fn;
};

test('envio válido: chama a API de e-mail com reply_to e redireciona para /contato/enviado/', async () => {
  const f = fakeFetch();
  const res = await handleContact(req(VALID), ENV, f);
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('Location'), `${ORIGIN}/contato/enviado/`);
  assert.equal(f.calls.length, 1);
  const payload = JSON.parse(f.calls[0].init.body);
  assert.equal(payload.reply_to, VALID.email);
  assert.deepEqual(payload.to, [ENV.CONTACT_TO]);
  assert.match(payload.text, /O RTP citado precisa de fonte\./);
});

test('campo-isca preenchido: finge sucesso e não envia', async () => {
  const f = fakeFetch();
  const res = await handleContact(req({ ...VALID, website: 'spam' }), ENV, f);
  assert.equal(res.headers.get('Location'), `${ORIGIN}/contato/enviado/`);
  assert.equal(f.calls.length, 0);
});

test('validação rejeita dados inválidos', () => {
  const form = (o) => new URLSearchParams({ ...VALID, ...o });
  for (const [o, err] of [[{ nome: 'A' }, 'nome'], [{ email: 'x@' }, 'email'], [{ assunto: 'aposta' }, 'assunto'], [{ pagina: 'javascript:alert(1)' }, 'pagina'], [{ mensagem: 'curta' }, 'mensagem'], [{ aceite: '' }, 'aceite']]) {
    assert.equal(validate(form(o)).error, err);
  }
});

test('erros redirecionam para /contato/erro/ sem enviar', async () => {
  const f = fakeFetch();
  const res = await handleContact(req({ ...VALID, aceite: '' }), ENV, f);
  assert.equal(res.headers.get('Location'), `${ORIGIN}/contato/erro/?motivo=aceite`);
  assert.equal(f.calls.length, 0);
});

test('sem variáveis de ambiente o envio falha de forma segura', async () => {
  const res = await handleContact(req(VALID), {}, fakeFetch());
  assert.equal(res.headers.get('Location'), `${ORIGIN}/contato/erro/?motivo=indisponivel`);
});

test('falha do provedor de e-mail leva à página de erro', async () => {
  const res = await handleContact(req(VALID), ENV, fakeFetch(false));
  assert.equal(res.headers.get('Location'), `${ORIGIN}/contato/erro/?motivo=envio`);
});

test('origem de outro site é recusada', async () => {
  const res = await handleContact(req(VALID, { Origin: 'https://golpe.example' }), ENV, fakeFetch());
  assert.equal(res.status, 403);
});

test('CSP permite enviar formulário só para o próprio site', () => {
  const headers = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
  assert.match(headers, /form-action 'self'/);
});
