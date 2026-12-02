import { DM_Sans } from "next/font/google";
import "../vitrine/vitrine.css";
import "./comercio.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700", "800"] });

export const metadata = {
  title: "Para o comércio · ISAC Conecta",
  description: "Selo Verificado e destaque na vitrine do bairro para o comércio local.",
};

const CARDS = [
  {
    emoji: "🧺", icon: "🛍️", bg: "linear-gradient(135deg,#f3c98b,#e58e5a)",
    titulo: "Quem procura",
    texto: "Acha o que precisa por categoria e por bairro, sem rolar mil mensagens e sem estar no grupo.",
    link: "Ver a vitrine", href: "/vitrine",
  },
  {
    emoji: "🔧", icon: "🧰", bg: "linear-gradient(135deg,#8fb4d9,#4f6f93)",
    titulo: "Quem anuncia",
    texto: "Publica de graça. Cola o texto, confere e pronto: quem se interessar chama no WhatsApp.",
    link: "Anunciar grátis", href: "/publicar",
  },
  {
    emoji: "👩‍🍳", icon: "🤝", bg: "linear-gradient(135deg,#9ccf9f,#3f8a5a)",
    titulo: "O comércio",
    texto: "Ganha o selo Verificado e pode aparecer no topo da vitrine: R$ 15 por semana ou R$ 30 por mês. O valor ajuda o Instituto.",
    link: "Conhecer os planos", href: "/termo-destaque",
  },
];

// Respostas de rascunho: confirme o texto final com a equipe do ISAC.
const FAQ = [
  ["É grátis?", "Sim. Anunciar e procurar não custa nada. Só o destaque do comércio é pago, e o valor ajuda o Instituto."],
  ["Preciso sair do grupo do WhatsApp?", "Não. Você continua no grupo. A vitrine é um lugar a mais, onde o anúncio fica guardado e não some."],
  ["Como a IA ajuda?", "Você cola a mensagem que mandou no grupo e a IA monta o anúncio com título, preço e categoria. Você confere antes de enviar."],
  ["Quem confere os anúncios?", "A equipe do Instituto ISAC confere cada anúncio antes de ele aparecer na vitrine."],
  ["Como falo com quem anunciou?", "Cada anúncio tem um botão que abre o WhatsApp de quem anunciou, direto na conversa."],
  ["De quem é a responsabilidade pelo anúncio?", "De quem publica. O ISAC confere, mas a negociação é entre vizinhos. Combine em local público e nunca pague antes de conferir."],
  ["O que é o selo Verificado?", "É o selo que o comércio recebe depois que a equipe do ISAC confirma o negócio. Ele dá mais confiança e abre a opção de destaque."],
];

export default function ComercioPage() {
  return (
    <div className={`vitrine ${dmSans.className}`}>
      <div className="top">
        <div className="wrap">
          <div className="bar">
            <a className="logo" href="/">ISAC<small>Conecta</small></a>
            <div className="loc">
              <span style={{ color: "var(--red)", fontSize: 20 }}>📍</span>
              <span>Perto de você<br />até 10 km</span>
            </div>
            <nav className="c-nav" aria-label="Principal">
              <a href="/#como-funciona">Como funciona</a>
              <a href="/vitrine">Vitrine</a>
              <a href="/comercio">Para o comércio</a>
            </nav>
            <span className="c-sp" />
            <button className="round" type="button" aria-label="Acessibilidade">♿</button>
            <a className="c-link" href="/entrar">Entrar</a>
            <a className="cta green" href="/publicar">+ Anunciar</a>
          </div>
        </div>
      </div>

      <main className="wrap" id="para-o-comercio">
        <section className="c-head">
          <h1>Bom para o bairro inteiro</h1>
          <p>Quem procura, quem anuncia e o comércio da esquina, no mesmo lugar.</p>
        </section>

        <section className="c-cards">
          {CARDS.map((c) => (
            <article className="c-card" key={c.titulo}>
              <div className="c-photo" style={{ background: c.bg }} aria-hidden="true">{c.emoji}</div>
              <span className="c-icon" aria-hidden="true">{c.icon}</span>
              <div className="c-body">
                <h2>{c.titulo}</h2>
                <p>{c.texto}</p>
                <a className="c-more" href={c.href}>{c.link} →</a>
              </div>
            </article>
          ))}
        </section>

        <div className="c-safe">
          <b aria-hidden="true">🛡️</b>
          <span>Todo anúncio passa pela equipe do ISAC antes de aparecer, e qualquer pessoa pode denunciar o que parecer errado.</span>
        </div>

        <section className="c-faq" id="perguntas">
          <div className="c-faq-intro">
            <span className="c-q" aria-hidden="true">?</span>
            <h2>Perguntas frequentes</h2>
            <p>Ficou alguma dúvida? Talvez ela esteja aqui. Toque numa pergunta para ver a resposta.</p>
          </div>
          <div className="c-faq-list">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}<i aria-hidden="true">⌄</i></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="c-final">
          <div>
            <h2>Seu anúncio pronto em menos de um minuto.</h2>
            <p>Cole a mensagem do grupo ou escreva do seu jeito. A IA monta o anúncio, o ISAC confere e os vizinhos te encontram.</p>
            <ul>
              <li>Grátis para anunciar e para procurar</li>
              <li>Conferido pela equipe do ISAC</li>
              <li>Contato direto no seu WhatsApp</li>
            </ul>
            <div className="c-btns">
              <a className="c-primary" href="/cadastro">Criar conta grátis</a>
              <a className="c-outline" href="/entrar">Já tenho conta · Entrar</a>
            </div>
          </div>
          <div className="c-demo" aria-hidden="true">
            <span className="c-pin">📍</span>
            <div className="c-ticket">
              <div className="c-ph"><em>✓ Pronto em 40 s</em>🍳</div>
              <div className="c-tx"><small>PRODUTO</small><strong>Fogão 4 bocas seminovo</strong><b>R$ 250</b></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="vitrine-footer">
        <div className="wrap">
          <div className="f-top">
            <div>
              <div className="f-brand">ISAC <span>Conecta</span></div>
              <p>Os vizinhos do Cabo, num lugar só. Anúncio grátis e conferido pela equipe do ISAC.</p>
            </div>
            <div><h4>Explorar</h4><a href="/vitrine">Vitrine do bairro</a><a href="/#como-funciona">Como funciona</a><a href="/publicar">Anunciar grátis</a><a href="/comercio">Para o comércio</a></div>
            <div><h4>Ajuda</h4><a href="/comercio#perguntas">Perguntas frequentes</a><a href="/entrar">Entrar</a><a href="/cadastro">Criar conta</a><a href="/moderation">Sou da equipe ISAC</a></div>
            <div><h4>Legal</h4><a href="/termos">Termos de uso</a><a href="/privacidade">Política de privacidade</a><a href="/termo-destaque">Termo de Destaque</a></div>
          </div>
          <div className="f-bot">
            <span>Os anúncios são de responsabilidade de quem publica. Todo anúncio passa pela equipe do ISAC antes de aparecer.</span>
            <span>© 2026 <b>ISAC Conecta</b> · Instituto Social e Ambiental do Cabo</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
