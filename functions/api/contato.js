/**
 * Cloudflare Pages Function: POST /api/contato
 *
 * Recebe o formulário de /contato/, valida e envia por e-mail (API do Resend).
 * Nada é gravado no servidor. Variáveis de ambiente (Cloudflare Pages → Settings →
 * Environment variables, como segredo):
 *   RESEND_API_KEY  chave da API do Resend
 *   CONTACT_TO      e-mail que recebe as mensagens
 *   CONTACT_FROM    remetente verificado no Resend (ex.: "AviatorPlay <contato@aviatorplay.com.br>")
 * Sem essas variáveis, o envio falha de forma segura e o visitante vê a página de erro.
 */

export const SUBJECTS = {
  duvida: 'Dúvida sobre conteúdo',
  correcao: 'Pedido de correção',
  privacidade: 'Privacidade e dados pessoais',
  outro: 'Outro assunto',
};

const MAX_BODY_BYTES = 20_000;
const EMAIL_RE = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,180}\.[a-z]{2,24}$/i;

/** Valida os campos. Retorna { ok, data } ou { ok: false, error }. */
export function validate(form) {
  const get = (k) => String(form.get(k) ?? '').trim();
  // Campo-isca: pessoas não veem; robôs costumam preencher.
  if (get('website') !== '') return { ok: false, spam: true, error: 'spam' };

  const data = {
    nome: get('nome'),
    email: get('email'),
    assunto: get('assunto'),
    pagina: get('pagina'),
    mensagem: get('mensagem'),
    aceite: get('aceite'),
  };
  if (data.nome.length < 2 || data.nome.length > 100) return { ok: false, error: 'nome' };
  if (data.email.length > 200 || !EMAIL_RE.test(data.email)) return { ok: false, error: 'email' };
  if (!Object.hasOwn(SUBJECTS, data.assunto)) return { ok: false, error: 'assunto' };
  if (data.pagina && (data.pagina.length > 300 || !/^https?:\/\/\S+$/i.test(data.pagina))) return { ok: false, error: 'pagina' };
  if (data.mensagem.length < 10 || data.mensagem.length > 5000) return { ok: false, error: 'mensagem' };
  if (data.aceite !== 'sim') return { ok: false, error: 'aceite' };
  return { ok: true, data };
}

export function buildEmail(data, env) {
  const lines = [
    `Nome: ${data.nome}`,
    `E-mail: ${data.email}`,
    `Assunto: ${SUBJECTS[data.assunto]}`,
    data.pagina ? `Página: ${data.pagina}` : null,
    '',
    data.mensagem,
    '',
    '-- Enviado pelo formulário de contato do AviatorPlay.',
  ].filter((l) => l !== null);
  return {
    from: env.CONTACT_FROM,
    to: [env.CONTACT_TO],
    reply_to: data.email,
    subject: `[AviatorPlay] ${SUBJECTS[data.assunto]}: ${data.nome}`.slice(0, 160),
    text: lines.join('\n'),
  };
}

const redirect = (origin, path) => Response.redirect(new URL(path, origin).href, 303);

export async function handleContact(request, env, fetchImpl = fetch) {
  const url = new URL(request.url);
  const fail = (motivo) => redirect(url.origin, `/contato/erro/?motivo=${motivo}`);

  // Só aceita envios feitos a partir do próprio site.
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return new Response('Origem não permitida', { status: 403 });

  const length = Number(request.headers.get('Content-Length') ?? 0);
  if (length > MAX_BODY_BYTES) return fail('tamanho');

  let form;
  try {
    form = await request.formData();
  } catch {
    return fail('formato');
  }

  const result = validate(form);
  if (result.spam) return redirect(url.origin, '/contato/enviado/');
  if (!result.ok) return fail(result.error);

  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) return fail('indisponivel');

  try {
    const res = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(buildEmail(result.data, env)),
    });
    if (!res.ok) return fail('envio');
  } catch {
    return fail('envio');
  }
  return redirect(url.origin, '/contato/enviado/');
}

export const onRequestPost = ({ request, env }) => handleContact(request, env);
export const onRequest = () => new Response('Método não permitido', { status: 405, headers: { Allow: 'POST' } });
