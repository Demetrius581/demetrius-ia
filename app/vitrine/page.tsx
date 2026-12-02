"use client";

import { useMemo, useState } from "react";
import { DM_Sans } from "next/font/google";
import "./vitrine.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700", "800"] });

type Cat = "produtos" | "servicos" | "imoveis" | "vagas" | "eventos" | "comunitario";
type Ad = { id: string; c: Cat; t: string; p: number | null; b: string; d: number; e: string; v?: boolean };
type Feat = { id: string; c: Cat; t: string; p: number; u: string; b: string; e: string; g: string };

const CATS: [string, string, string][] = [
  ["todos", "Todos", "✨"], ["produtos", "Produtos", "🛍️"], ["servicos", "Serviços", "🧰"],
  ["imoveis", "Imóveis", "🏠"], ["vagas", "Vagas", "💼"], ["eventos", "Eventos", "🎉"],
  ["comunitario", "Comunitário", "🤝"],
];

const LABEL: Record<Cat, string> = {
  produtos: "Produto", servicos: "Serviço", imoveis: "Imóvel",
  vagas: "Vaga", eventos: "Evento", comunitario: "Comunitário",
};

// Troque estes dados pelos anúncios reais (Supabase, API, etc.)
const ADS: Ad[] = [
  { id: "a1", c: "imoveis", t: "Apartamento 2 quartos mobiliado com piscina e garagem", p: null, b: "Gaibu", d: 13, e: "🏢" },
  { id: "a2", c: "produtos", t: "Fogão 4 bocas seminovo", p: 250, b: "Vila Social", d: 42, e: "🍳" },
  { id: "a3", c: "servicos", t: "Conserto de geladeira e máquina", p: null, b: "Gaibu", d: 42, e: "🔧", v: true },
  { id: "a4", c: "comunitario", t: "Mutirão de limpeza em Gaibu", p: 0, b: "Gaibu", d: 42, e: "🤝" },
  { id: "a5", c: "produtos", t: "Bicicleta aro 26", p: 180, b: "Gaibu", d: 42, e: "🚲" },
  { id: "a6", c: "servicos", t: "Reforço de matemática", p: 40, b: "Paiva", d: 42, e: "📐" },
  { id: "a7", c: "imoveis", t: "Kitnet mobiliada em Suape", p: 700, b: "Suape", d: 42, e: "🏠" },
  { id: "a8", c: "vagas", t: "Auxiliar de cozinha", p: -1, b: "Centro do Cabo", d: 43, e: "👩‍🍳", v: true },
  { id: "a9", c: "eventos", t: "Feira de trocas da Enseada", p: 0, b: "Praça das Palmeiras", d: 43, e: "🎪" },
];

const FEAT: Feat[] = [
  { id: "f1", c: "imoveis", t: "Apartamento com varanda para o mar", p: 280, u: "diária", b: "Enseada dos Corais", e: "🌊", g: "linear-gradient(120deg,#e7c9a0,#7cc4d4)" },
  { id: "f2", c: "servicos", t: "Babá com experiência e referências", p: 80, u: "diária", b: "Vila Social", e: "📚", g: "linear-gradient(120deg,#d9b999,#b9a38a)" },
  { id: "f3", c: "imoveis", t: "Apartamento com varanda para o mar", p: 280, u: "diária", b: "Enseada dos Corais", e: "🌴", g: "linear-gradient(120deg,#e7c9a0,#7cc4d4)" },
];

function priceLabel(p: number | null) {
  if (p === null) return "A combinar";
  if (p === -1) return "Salário a combinar";
  if (p === 0) return "Grátis";
  return `R$ ${p}`;
}

export default function VitrinePage() {
  const [cat, setCat] = useState("todos");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("recent");
  const [fav, setFav] = useState<Record<string, boolean>>({});

  const toggleFav = (id: string) => setFav((f) => ({ ...f, [id]: !f[id] }));

  const items = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = ADS.filter(
      (a) =>
        (cat === "todos" || a.c === cat) &&
        (!term || `${a.t} ${a.b} ${LABEL[a.c]}`.toLowerCase().includes(term))
    );
    const n = (a: Ad) => (a.p && a.p > 0 ? a.p : 0);
    return [...list].sort((a, b) =>
      sort === "recent" ? a.d - b.d : sort === "low" ? n(a) - n(b) : n(b) - n(a)
    );
  }, [cat, q, sort]);

  const feats = FEAT.filter((a) => cat === "todos" || a.c === cat);

  const Heart = ({ id }: { id: string }) => (
    <button className="heart" type="button" aria-label="Favoritar" aria-pressed={!!fav[id]} onClick={() => toggleFav(id)}>
      {fav[id] ? "♥" : "♡"}
    </button>
  );

  const promo = (
    <div className="promo" key="promo">
      <b>+</b>
      <div>
        <strong>O próximo pode ser o seu</strong>
        <span>Cole a mensagem do grupo ou escreva do seu jeito. É grátis.</span>
      </div>
      <a className="link" href="/publicar">Anunciar ›</a>
    </div>
  );

  const cards = items.map((a) => (
    <article className="row" key={a.id}>
      <Heart id={a.id} />
      <div className="th" aria-hidden="true">{a.e}</div>
      <div>
        <div className="tg">
          <span className={`badge b-${a.c}`}>{LABEL[a.c]}</span>
          {a.v && <span className="ver">✔ Verificado</span>}
        </div>
        <h3>{a.t}</h3>
        <div className="price">{priceLabel(a.p)}</div>
        <div className="place">📍 {a.b} · há {a.d} dias</div>
      </div>
    </article>
  ));
  if (cards.length) cards.splice(3, 0, promo);

  return (
    <div className={`vitrine ${dmSans.className}`}>
      <div className="top">
        <div className="wrap">
          <div className="bar">
            <div className="logo">ISAC<small>Conecta</small></div>
            <div className="loc">
              <span style={{ color: "var(--red)", fontSize: 20 }}>📍</span>
              <span>Perto de você<br />até 10 km</span>
            </div>
            <label className="search">
              <span aria-hidden="true">🔍</span>
              <input type="search" placeholder="Buscar" aria-label="Buscar anúncios" value={q} onChange={(e) => setQ(e.target.value)} />
              <button className="pill dark" type="button">☰ <span>Filtros</span></button>
            </label>
            <a className="pill soft" href="/vitrine">Vitrine</a>
            <button className="round" type="button" aria-label="Acessibilidade">♿</button>
            <a className="ghost" href="/entrar">Entrar</a>
            <a className="cta" href="/publicar">+ Anunciar</a>
          </div>
        </div>
      </div>

      <main className="wrap">
        <section className="hero">
          <div className="kicker">CLASSIFICADOS DO BAIRRO</div>
          <h1>Encontre o que precisa <span>perto de você</span></h1>
          <p className="sub">Produtos, serviços, vagas e eventos do bairro, organizados num lugar só.</p>
          <div className="where">
            <span style={{ color: "var(--red)" }}>📍</span>Todos os bairros <button type="button">Alterar</button>
          </div>
          <div className="cats" role="group" aria-label="Categorias">
            {CATS.map(([id, nome, emoji]) => (
              <button key={id} className="cat" type="button" aria-pressed={cat === id} onClick={() => setCat(id)}>
                <i>{emoji}</i>{nome}
              </button>
            ))}
          </div>
        </section>

        {feats.length > 0 && (
          <section className="feat">
            <div className="feat-h">
              <div>
                <h2><b>★</b> Em destaque</h2>
                <p>Escolhas populares da sua região</p>
              </div>
              <a className="link" href="/vitrine">Ver todos ›</a>
            </div>
            <div className="rail">
              {feats.map((a) => (
                <article className="big" key={a.id}>
                  <Heart id={a.id} />
                  <div className="tags">
                    <span className="tag">{LABEL[a.c]}</span>
                    <span className="tag y">★ Destaque</span>
                  </div>
                  <div className="img" style={{ background: a.g }} aria-hidden="true">{a.e}</div>
                  <div className="txt">
                    <h3>{a.t}</h3>
                    <div className="price">R$ {a.p} <small>/ {a.u}</small></div>
                    <div className="place">📍 {a.b}</div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="safe">
          <b>🛡️</b>
          <div>
            <strong>Negocie com segurança</strong>
            <span>Combine em local público e nunca pague antes de conferir.</span>
          </div>
          <span>›</span>
        </div>

        <section>
          <div className="list-h">
            <div>
              <h2>Perto de você</h2>
              <p>{items.length} {items.length === 1 ? "anúncio encontrado" : "anúncios encontrados"}</p>
            </div>
            <select className="sort" aria-label="Ordenar" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="recent">Recentes</option>
              <option value="low">Menor preço</option>
              <option value="high">Maior preço</option>
            </select>
          </div>
          <div className="grid">
            {cards.length ? cards : (
              <div className="empty">
                <strong>Nada por aqui ainda.</strong><br />
                Tente outra palavra ou categoria, ou seja o primeiro a anunciar.
              </div>
            )}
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
            <div><h4>Explorar</h4><a href="/vitrine">Vitrine do bairro</a><a href="/#como-funciona">Como funciona</a><a href="/publicar">Anunciar grátis</a><a href="#">Para o comércio</a></div>
            <div><h4>Ajuda</h4><a href="#">Perguntas frequentes</a><a href="/entrar">Entrar</a><a href="#">Criar conta</a><a href="#">Sou da equipe ISAC</a></div>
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
