import React, { useState } from "react";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, CalendarCheck, Check, ChevronDown,
  Clock3, Coffee, Croissant, Globe, Mail, MapPin, Menu, MessageCircle,
  MonitorSmartphone, Palette, Phone, Scissors, Sparkles, Star, Store, UtensilsCrossed, X, Zap, Camera, History, Video, Wand2, Megaphone
} from "lucide-react";
import logoUrl from "./assets/afe5d1cb6df026a4-img-u7533719424208748687-2.png";
import dishUrl from "./assets/10d04c8f9f63e6b1-image_search_0_delicious_gourmet_dish_restaurant_food_photography_dark_backgroun.png";
import coffeeUrl from "./assets/e377b943e31d17b7-image_search_1_latte_art_coffee_croissant_cafe_photography.png";
import barberUrl from "./assets/2b9ec9bd95c0fe13-image_search_2_barber_shop_haircut_man_beard_grooming.jpg";
import pastryUrl from "./assets/391845f4e5409cf5-image_search_3_portuguese_pastel_de_nata_bakery_photography.jpg";
import familyUrl from "./assets/db838d54c5f101b7-image_search_4_family_old_photo_restoration_vintage.png";
import heroLaptopUrl from "./assets/66cef4e46eb4d56e-img-u7533730556262966747-1.png";

type Pedido = { nome: string; tipo: string; telemovel: string; mensagem: string };

const WA_NUMBER = "+351 963 401 931";
const WA_LINK = "https://wa.me/351963401931";
const EMAIL = "novaimgemsuport@gmail.com";

const wa = (text: string) => `${WA_LINK}?text=${encodeURIComponent(text)}`;

const servicos = [
  { icon: UtensilsCrossed, title: "Melhoria de Fotos de Comida e Bebidas", desc: "As tuas fotos de pratos, bolos, cafés e bebidas ficam com mais cor, mais brilho e mais vontade de provar. Ideais para menu e Google.", points: ["Mais cor e brilho", "Prontas para menu e divulgação online", "Aspeto apetitoso e real"] },
  { icon: History, title: "Restauro de Fotos Antigas", desc: "Pequenas restaurações fotográficas: fotos antigas, desbotadas, riscadas ou danificadas ganham vida nova. Para guardar, imprimir ou partilhar.", points: ["Cor e nitidez recuperadas", "Riscos e manchas atenuados", "Prontas a imprimir"] },
  { icon: Globe, title: "Criação e Reformulação de Sites", desc: "Criamos do zero OU reformulamos o teu site antigo — para cafés, restaurantes, barbearias e negócios locais. As duas opções existem.", points: ["Site novo do zero ou reformulação", "Design à medida", "Otimizado para telemóvel", "Contactos sempre visíveis"] },
  { icon: Video, title: "Pequenas Edições de Vídeo", desc: "Cortes, legendas, música, capa e pequenos vídeos para redes sociais.", points: ["Cortes e legendas", "Capa apelativa", "Formato para redes sociais"] },
  { icon: Wand2, title: "Atualização Digital com IA", desc: "Atualização digital com IA: melhorar fotos, criar variações, fundos e conteúdos novos a partir das tuas fotos.", points: ["Fotos melhoradas com IA", "Variações e fundos novos", "Conteúdo pronto a publicar"] },
  { icon: Megaphone, title: "Divulgação Online", desc: "Divulgação para atrair clientes da tua zona: publicações, fotos melhoradas e anúncios simples.", points: ["Público local", "Fotos que chamam a atenção", "Ofertas e novidades"] },
];

const publicos = [
  { icon: Coffee, title: "Cafés", change: "Fotos do café e dos bolos com mais cor, menu digital e botão para ligar num toque.", tag: "Manhãs mais cheias", image: coffeeUrl, alt: "Café com latte art e croissant" },
  { icon: UtensilsCrossed, title: "Restaurantes", change: "Pratos com vontade de provar, menu atualizado e reservas simples.", tag: "Mesas a encher", image: dishUrl, alt: "Prato gourmet em fundo escuro" },
  { icon: Scissors, title: "Barbearias / Salões", change: "Fotos do corte melhoradas, serviços e preços claros, marcações diretas.", tag: "Agenda organizada", image: barberUrl, alt: "Corte e barba numa barbearia" },
  { icon: Croissant, title: "Pastelarias", change: "Bolos e especialidades com fotos que dão vontade de entrar.", tag: "Montra digital", image: pastryUrl, alt: "Pastéis de nata numa pastelaria" },
  { icon: Store, title: "Lojas Locais", change: "Produtos, localização e contactos prontos para quem procura perto.", tag: "Mais visitas", image: pastryUrl, alt: "Pastéis de nata numa pastelaria" },
  { icon: Camera, title: "Famílias e Memórias", change: "Fotos antigas restauradas para guardar, imprimir e partilhar com quem mais gostas.", tag: "Memórias vivas", image: familyUrl, alt: "Fotografia antiga de família a ser restaurada" },
];

const galeria = [
  { image: dishUrl, alt: "Prato gourmet fotografado com luz cuidada", title: "Comida", desc: "Pratos que dão vontade de provar." },
  { image: coffeeUrl, alt: "Café com latte art e croissant", title: "Café", desc: "Manhãs com mais cor e mais clientes." },
  { image: barberUrl, alt: "Corte e barba numa barbearia", title: "Barbearia", desc: "O cuidado do teu trabalho, em primeiro plano." },
];

const pacotes = [
  { name: "Essencial", desc: "Fotos Melhoradas + Site novo do zero ou reformulação simples — para começar com uma imagem mais forte.", price: "A partir de €90", detail: "por conjunto de fotos · sob consulta", items: ["Até 15 fotos melhoradas", "Site novo do zero ou reformulação simples", "Comida, bebidas ou produtos", "Entrega pronta para menu e divulgação online", "Variações para divulgação online", "Ajustes de cor e brilho", "Entrega rápida"], featured: false },
  { name: "Profissional", desc: "Fotos + Site + Divulgação Online — a imagem completa para crescer.", price: "A partir de €590", detail: "pagamento único · sob consulta", items: ["Tudo do Essencial", "Site novo do zero ou reformulação completa", "Até 3 páginas", "Menu / serviços detalhado", "1 mês de divulgação online", "Formulário de orçamento"], featured: true },
  { name: "Premium", desc: "Fotos + Vídeo + Site + Gestão Mensal — presença sempre ativa.", price: "Sob consulta", detail: "plano mensal · sem valores fixos", items: ["Tudo do Profissional", "Pequenas edições de vídeo", "Atualização digital com IA", "Gestão mensal da divulgação online", "Atualizações mensais", "Apoio prioritário"], featured: false },
];

const portfolio = [
  { name: "Café Central", place: "Café · Melhoria de fotos", image: coffeeUrl, alt: "Café com latte art e croissant — exemplo para um café", feito: ["Foto do café com mais cor e brilho", "Pronta para menu e divulgação online", "Bolos e cafés com vontade de provar"], resultado: "O café passou a ter vontade de provar" },
  { name: "Restaurante O Forno", place: "Restaurante · IA + Site", image: dishUrl, alt: "Prato gourmet em fundo escuro — exemplo para um restaurante", feito: ["Prato melhorado com IA", "Menu online novo", "Fotos prontas para o Google"], resultado: "Prato em destaque, menu sempre atualizado" },
  { name: "Barbearia Corte Fino", place: "Barbearia · Fotos + Site", image: barberUrl, alt: "Corte e barba numa barbearia — exemplo para uma barbearia", feito: ["Fotos do corte melhoradas", "Site novo do zero ou reformulado", "Marcações pelo WhatsApp"], resultado: "Agenda com menos falhas" },
  { name: "Pastelaria / Doces", place: "Pastelaria · Fotos + Montra digital", image: pastryUrl, alt: "Pastéis de nata numa pastelaria — exemplo para uma pastelaria", feito: ["Bolos e especialidades com mais cor", "Montra digital pronta a partilhar", "Fotos prontas para menu e divulgação online"], resultado: "Uma montra digital que dá vontade de entrar" },
  { name: "Restauro de Foto Antiga", place: "Restauro · Foto antiga", image: familyUrl, alt: "Fotografia antiga de família — exemplo de restauro", feito: ["Foto antiga desbotada", "Riscos e manchas atenuados", "Cor e nitidez recuperadas"], resultado: "Uma memória pronta a imprimir e partilhar" },
];

const depoimentos = [
  { quote: "O site ficou simples e bonito. Agora os clientes veem o menu antes de entrar.", nome: "Dono de café", local: "Negócio local", stars: 5 },
  { quote: "As fotos dos pratos ficaram com outra vida. Dá mesmo vontade de provar.", nome: "Dona de restaurante", local: "Negócio local", stars: 5 },
  { quote: "A foto antiga da família voltou a ter cor. Foi muito emocionante.", nome: "Cliente de restauro", local: "Almancil", stars: 5 },
];

const faqs = [
  { q: "Quanto tempo demora?", a: "A melhoria de fotos costuma ser rápida — muitas vezes em poucos dias. Sites ficam prontos entre 7 e 14 dias. O prazo exato depende do conteúdo: se já tiveres fotos, é mais rápido. Na conversa inicial damos-te uma data clara." },
  { q: "Preciso já ter site?", a: "Não. Se ainda não tens site, criamos do zero para ti - completo, bonito e pronto a receber clientes. Se já tens site, reformulamos e melhoramos o que já tens. As duas opções existem." },
  { q: "Como funciona o restauro de fotos antigas?", a: "Envias a foto — pode ser uma fotografia da foto, com boa luz — e nós tratamos da cor, nitidez e pequenos danos. Depois recebes a versão restaurada pronta a guardar, imprimir ou partilhar." },
  { q: "Fazem divulgação?", a: "Sim. Criamos publicações e campanhas locais para atrair quem está perto do teu negócio. No pacote Profissional e Premium, a divulgação já está incluída." },
  { q: "Posso pagar em prestações?", a: "Sim, é possível dividir o pagamento. Falamos das opções na proposta, sem compromisso e sem letras pequenas." },
];

const passos = [
  { n: "01", title: "Conversa Grátis", desc: "Conta-nos o teu negócio, o que queres mudar e para quem queres vender.", icon: MessageCircle },
  { n: "02", title: "Proposta e Exemplo", desc: "Recebes uma proposta clara e uma primeira ideia visual antes de decidires.", icon: Palette },
  { n: "03", title: "Fotografia e Criação", desc: "Melhoramos, restauramos ou criamos a imagem — e revemos contigo até ficar à tua imagem.", icon: MonitorSmartphone },
  { n: "04", title: "Publicação e Divulgação", desc: "Publicamos, divulgamos no Facebook e deixamos tudo pronto a receber clientes.", icon: Zap },
];

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return <div className="max-w-3xl"><p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#e8b34a]">{eyebrow}</p><h2 className="font-display mt-4 text-4xl leading-[0.98] font-bold tracking-tight sm:text-5xl text-balance">{title}</h2>{sub && <p className="mt-4 text-base leading-7 text-[var(--muted)] sm:text-lg">{sub}</p>}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compare, setCompare] = useState(58);
  const [openFaq, setOpenFaq] = useState(1);
  const [form, setForm] = useState<Pedido>({ nome: "", tipo: "Café", telemovel: "", mensagem: "" });
  const [result, setResult] = useState<{ error: string | null; waUrl: string; mailUrl: string } | null>(null);

  function buildMessage(f: Pedido) {
    return [
      "Olá Ed! Quero pedir um orçamento grátis (pedido enviado pelo site Nova Imagem).",
      "",
      `Nome: ${f.nome}`,
      `Tipo de negócio: ${f.tipo}`,
      `Telemóvel / WhatsApp: ${f.telemovel}`,
      `Mensagem: ${f.mensagem}`,
    ].join("\n");
  }

  // Sem backend: o pedido é enviado pelo WhatsApp (ou e-mail) do próprio visitante. Nada é gravado no site.
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const row = { ...form, nome: form.nome.trim(), telemovel: form.telemovel.trim(), mensagem: form.mensagem.trim() };
    if (!row.nome || !row.telemovel || !row.mensagem) {
      setResult({ error: "Preenche o nome, o telemóvel/WhatsApp e a mensagem.", waUrl: "", mailUrl: "" });
      return;
    }
    const text = buildMessage(row);
    const waUrl = wa(text);
    const mailUrl = `mailto:${EMAIL}?subject=${encodeURIComponent("Pedido de orçamento — Nova Imagem")}&body=${encodeURIComponent(text)}`;
    setResult({ error: null, waUrl, mailUrl });
    window.open(waUrl, "_blank", "noopener");
  }

  const nav = [["O que fazemos", "#servicos"], ["Quem sou eu", "#quem-sou-eu"], ["Para quem", "#para-quem"], ["Fotos que vendem", "#fotos-que-vendem"], ["Pacotes", "#pacotes"], ["Como funciona", "#como-funciona"], ["Exemplos", "#exemplos"], ["FAQ", "#faq"]];

  return (
    <div style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }} className="min-h-screen bg-[#0a0908] text-white overflow-x-clip">
      <header style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-40 border-b border-[#e8b34a]/25 bg-[#0a0908]/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-[88px] max-w-7xl flex-wrap items-center justify-between gap-x-7 gap-y-3 px-5 py-3 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-3 min-w-0"><img src={logoUrl} alt="Logótipo Nova Imagem" className="h-12 w-12 shrink-0 rounded-full border-2 border-[#e8b34a] object-cover shadow-[0_0_0_2px_#0a0908,0_0_18px_rgba(232,179,74,.35)]" /><span className="leading-none"><span className="font-display block text-lg font-bold tracking-tight">NOVA IMAGEM</span><span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e8b34a]">ALMANCIL • ALGARVE</span></span></a>
          <nav className="hidden flex-wrap items-center gap-7 text-sm font-semibold lg:flex">{nav.map(([label, href]) => <a key={href} href={href} className="whitespace-nowrap px-1 py-2 text-white/70 hover:text-[#ffd47a]">{label}</a>)}</nav>
          <div className="flex flex-wrap items-center gap-4"><a href={wa("Olá Ed! Quero um orçamento da Nova Imagem.")} target="_blank" rel="noopener" className="hidden rounded-full bg-white px-4 py-2.5 text-sm font-bold text-black sm:block">WhatsApp</a><a href="#contacto" className="hidden rounded-full bg-[#e8b34a] px-4 py-2.5 text-sm font-bold text-black md:block">Pedir Orçamento</a><button onClick={() => setMenuOpen(!menuOpen)} className="grid h-11 w-11 place-items-center rounded-full border border-[#e8b34a]/40 lg:hidden" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>{menuOpen ? <X /> : <Menu />}</button></div>
        </div>
        {menuOpen && <nav className="border-t border-[#e8b34a]/20 px-4 py-4 lg:hidden">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-2 py-3 font-semibold hover:bg-white/5">{label}</a>)}<a href={wa("Olá Ed! Quero um orçamento da Nova Imagem.")} target="_blank" rel="noopener" onClick={() => setMenuOpen(false)} className="mt-2 block rounded-full bg-white px-4 py-3 text-center font-bold text-black">WhatsApp · {WA_NUMBER}</a><a href="#contacto" onClick={() => setMenuOpen(false)} className="mt-2 block rounded-full bg-[#e8b34a] px-4 py-3 text-center font-bold text-black">Pedir Orçamento Grátis</a></nav>}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative overflow-hidden bg-black">
          <img src={heroLaptopUrl} alt="Portátil com vários sites e páginas a voar para fora do ecrã, em fundo preto" className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-black/65" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/10" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-black/25 sm:hidden" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-5 py-[110px] sm:px-8 lg:px-12">
            <div className="max-w-full text-left lg:max-w-[60%]">
              <div className="flex min-w-0 flex-col items-start text-left">
                <div className="flex flex-wrap items-center justify-start gap-3"><span className="inline-flex items-center gap-2 rounded-full border border-[#e8b34a]/50 bg-black/50 px-3 py-1.5 text-xs font-bold text-[#ffd47a]"><Clock3 size={15} /> Resposta em 24h</span><span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-3 py-1.5 text-xs font-bold"><MapPin size={15} className="text-[#e8b34a]" /> Almancil, Algarve · Portugal</span></div>
                <div className="mt-8 h-px w-[60px] bg-[#e8b34a]" aria-hidden="true" />
                <h1 className="font-display mt-8 text-left text-[44px] font-bold leading-[1.22] tracking-[-0.03em] text-balance sm:text-[64px] sm:leading-[1.22] lg:text-[76px] lg:leading-[1.22]"><span className="block">Damos uma</span><span className="gold-text block">Nova Imagem</span><span className="block">ao teu negócio.</span></h1>
                <p className="mt-7 max-w-[700px] text-left text-lg leading-[1.75] text-white/80 sm:text-xl">Sou fotógrafo e laboratorista fotográfico, brasileiro em Portugal desde junho de 2024. Sou de Almancil, no Algarve. Melhoro a imagem do teu negócio com fotografia, restauro e inteligência artificial. Criamos do zero ou reformulamos o teu site — as duas opções existem.</p>
            <div className="mt-10 flex flex-col items-start justify-start gap-4 sm:flex-row sm:flex-wrap"><a href={wa("Olá Ed! Quero melhorar a imagem do meu negócio.")} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-bold text-black hover:bg-[#ffd47a]"><MessageCircle size={19} /> WhatsApp · {WA_NUMBER}</a><a href="#pacotes" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e8b34a] px-6 py-4 font-bold text-black hover:bg-[#ffd47a]">Ver Pacotes <ArrowRight size={19} /></a><a href="#contacto" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-black/40 px-6 py-4 font-bold">Pedir Orçamento Grátis</a></div>
            <div className="mt-10 flex flex-wrap items-center justify-start gap-x-5 gap-y-3 text-sm font-semibold text-white/90" aria-label="Prova social"><span>2 anos em Portugal</span><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#e8b34a]" /><span>Fotógrafo + Laboratorista</span><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#e8b34a]" /><span>Resposta em 24h</span></div>
            <div className="mt-6 flex flex-wrap items-center justify-start gap-x-5 gap-y-2 text-sm text-white/85"><a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 font-semibold hover:text-white"><Mail size={16} className="text-[#e8b34a]" /> {EMAIL}</a><span className="inline-flex items-center gap-2"><MapPin size={16} className="text-[#e8b34a]" /> Atendo em Almancil e em todo o Algarve, e online para todo Portugal</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVIÇOS */}
        <section id="servicos" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHead eyebrow="O que fazemos" title={<>Tudo o que o teu negócio precisa para <span className="gold-text">ser encontrado.</span></>} sub="Não é só um site. É a tua imagem — fotografada, melhorada, restaurada e divulgada — a trabalhar por ti todos os dias." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{servicos.map((s, i) => <article key={s.title} className="card-hover rounded-3xl border border-white/10 bg-[#14110d] p-6"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#e8b34a]/15 text-[#ffd47a]"><s.icon size={24} /></span><p className="mt-6 text-xs font-bold text-white/50">0{i + 1}</p><h3 className="font-display mt-2 text-xl font-bold leading-tight">{s.title}</h3><p className="mt-3 text-sm leading-6 text-white/65">{s.desc}</p><ul className="mt-5 space-y-2">{s.points.map(p => <li key={p} className="flex gap-2 text-sm font-semibold"><Check size={17} className="mt-0.5 shrink-0 text-[#e8b34a]" />{p}</li>)}</ul></article>)}</div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"><a href={wa("Olá Ed! Quero saber mais sobre os teus serviços.")} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-black"><MessageCircle size={18} /> Perguntar no WhatsApp</a><p className="text-sm text-white/65">Ou escreve para <a href={`mailto:${EMAIL}`} className="font-bold text-white [overflow-wrap:anywhere] hover:underline">{EMAIL}</a></p></div>
        </section>

        {/* PARA QUEM */}
        <section id="para-quem" className="border-y border-[#e8b34a]/25 bg-black">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"><SectionHead eyebrow="Para quem trabalhamos" title={<>Feito para o ritmo do <span className="gold-text">teu balcão.</span></>} sub="Cada negócio tem uma montra diferente. A foto — e o site — têm de mostrar isso logo no primeiro olhar." />
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{publicos.map(p => <article key={p.title} className="card-hover group flex flex-col overflow-hidden rounded-3xl border border-[#e8b34a]/30 bg-[#14110d]"><div className="relative flex h-24 items-center justify-between overflow-hidden border-b border-[#e8b34a]/25 bg-gradient-to-r from-[#221a0e] via-[#14110d] to-black px-6"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#e8b34a]/15 text-[#ffd47a]"><p.icon size={26} /></span><span className="rounded-full bg-[#e8b34a] px-3 py-1.5 text-xs font-extrabold text-black shadow-lg">{p.tag}</span></div><div className="flex flex-1 flex-col gap-4 p-6 sm:p-7"><div className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#e8b34a]/15 text-[#ffd47a]"><p.icon size={22} /></span><h3 className="font-display text-2xl font-bold">{p.title}</h3></div><p className="flex-1 leading-6 text-white/65">{p.change}</p><div className="grid grid-cols-2 gap-3" aria-label={`Antes e depois — ${p.title}`}><figure className="relative m-0 overflow-hidden rounded-xl border border-white/15"><img src={p.image} alt={`${p.alt} — versão antes, sem tratamento`} className="h-[70px] w-full object-cover" style={{ filter: "grayscale(60%) brightness(70%) contrast(85%)" }} /><span className="absolute left-1.5 top-1.5 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-white/80">Antes</span></figure><figure className="relative m-0 overflow-hidden rounded-xl border border-[#e8b34a]/50"><img src={p.image} alt={`${p.alt} — versão depois, com cor viva`} className="h-[70px] w-full object-cover" /><span className="absolute left-1.5 top-1.5 rounded-full bg-[#e8b34a] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-black">Depois</span></figure></div><p className="border-t border-white/10 pt-4 text-sm font-semibold">Fotos melhoradas · WhatsApp · Google Maps · Vídeo · Restauro</p></div></article>)}</div>
          </div>
        </section>

        {/* GALERIA */}
        <section id="fotos-que-vendem" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHead eyebrow="Fotos que vendem" title={<>A primeira vista <span className="gold-text">é a que fica.</span></>} sub="Comida, café e barbearia — três exemplos de como uma boa foto muda a forma como o cliente te vê." />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">{galeria.map(g => <figure key={g.title} className="group overflow-hidden rounded-[24px] border border-[#e8b34a]/40 bg-[#14110d]"><div className="h-64 overflow-hidden sm:h-72"><img src={g.image} alt={g.alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div><figcaption className="p-5"><p className="font-display text-xl font-bold">{g.title}</p><p className="mt-1 text-sm leading-6 text-white/65">{g.desc}</p></figcaption></figure>)}</div>
          <p className="mt-4 text-center text-sm text-white/60">Fotos de exemplo - o teu negócio pode ficar assim</p>
        </section>

        {/* ANTES / DEPOIS */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-[.9fr_1.1fr]"><div><SectionHead eyebrow="Antes / Depois" title={<>A diferença não é só estética. <span className="gold-text">É negócio.</span></>} sub="Arrasta o controlo e vê o que muda quando a tua foto — e o teu site — trabalham a teu favor." /><div className="mt-8 flex flex-wrap gap-2"><span className="rounded-full bg-[#e8b34a]/15 px-3 py-1.5 text-xs font-bold text-[#ffd47a]">+ Cor e brilho</span><span className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-bold">+ Contactos visíveis</span><span className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-bold">+ Menu atualizado</span></div><a href={wa("Olá Ed! Quero ver o antes e depois das minhas fotos.")} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold"><MessageCircle size={17} /> Quero o meu antes / depois</a></div>
            <div><div className="relative overflow-hidden rounded-[28px] border border-[#e8b34a]/40 bg-white text-black shadow-2xl"><div className="relative min-h-[360px]"><div className="absolute inset-0 bg-[#e9e1d5] p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-widest text-[#9a8f7d]">Antes · Foto escura</p><h3 className="mt-4 font-display text-3xl font-bold leading-tight">Foto escura, sem cor…</h3><p className="mt-3 text-sm text-[#6f675a]">O prato é bom, mas a foto não mostra. Pouca luz, cores apagadas, ninguém fica com vontade de provar.</p><div className="mt-6 space-y-2"><div className="h-3 w-4/5 rounded bg-[#cbc0ad]" /><div className="h-3 w-3/5 rounded bg-[#cbc0ad]" /><div className="h-3 w-2/5 rounded bg-[#cbc0ad]" /></div><p className="mt-8 text-xs font-bold text-[#9a8f7d]">Foto original, sem tratamento</p></div><div className="absolute inset-0 overflow-hidden bg-black text-white" style={{ clipPath: `inset(0 0 0 ${compare}%)` }}><div className="absolute inset-0 p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-widest text-[#e8b34a]">Depois · Nova Imagem</p><h3 className="mt-4 font-display text-3xl font-bold leading-tight">Agora dá vontade <span className="text-[#ffd47a]">de provar.</span></h3><p className="mt-3 text-sm text-white/70">Mais cor, mais brilho, mais vida. A mesma comida — com a imagem que ela merece.</p><div className="mt-6 flex flex-wrap gap-2"><span className="rounded-full bg-[#e8b34a] px-3 py-2 text-xs font-bold text-black">Reservar</span><span className="rounded-full border border-white/30 px-3 py-2 text-xs font-bold">WhatsApp</span><span className="rounded-full border border-white/30 px-3 py-2 text-xs font-bold">Mapa</span></div></div></div><div className="absolute inset-y-0 w-1 bg-[#e8b34a]" style={{ left: `${compare}%` }}><span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#e8b34a] text-black shadow-lg"><ArrowRight size={18} /></span></div></div><div className="border-t border-white/10 bg-black p-4"><label className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white/60"><span>Arrastar para comparar</span><span>{compare}%</span></label><input aria-label="Comparar antes e depois" type="range" min="5" max="95" value={compare} onChange={e => setCompare(Number(e.target.value))} className="mt-3 w-full accent-[#e8b34a]" /></div></div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm"><div className="rounded-2xl border border-white/10 p-4"><p className="font-bold text-[#ffd47a]">Antes</p><p className="mt-1 text-white/65">Foto escura, sem cor, sem vontade de provar.</p></div><div className="rounded-2xl border border-[#e8b34a]/40 bg-[#e8b34a]/10 p-4"><p className="font-bold text-[#ffd47a]">Depois</p><p className="mt-1 text-white/65">Mais cor, mais brilho e o prato a brilhar.</p></div></div>
            </div>
          </div>
        </section>

        {/* PACOTES */}
        <section id="pacotes" className="border-y border-[#e8b34a]/25 bg-black">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"><SectionHead eyebrow="Pacotes" title={<>Escolhe o ponto de partida. <span className="gold-text">Nós tratamos do resto.</span></>} sub="Preços transparentes e sem valores escondidos. A proposta final é feita à medida do teu negócio." />
            <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-3">{pacotes.map(p => <article key={p.name} className={`relative flex flex-col rounded-[28px] border p-6 sm:p-7 ${p.featured ? "border-[#e8b34a] bg-[#221a0e] shadow-[0_24px_70px_rgba(232,179,74,.18)] lg:-my-3 lg:py-10" : "border-white/10 bg-[#14110d]"}`}>{p.featured && <span className="absolute -top-3 left-6 rounded-full bg-[#e8b34a] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-black">Mais Escolhido</span>}<h3 className="font-display text-2xl font-bold">{p.name}</h3><p className="mt-2 text-sm leading-6 text-white/65">{p.desc}</p><p className="font-display mt-6 text-3xl font-bold">{p.price}</p><p className="mt-1 text-xs font-semibold text-white/55">{p.detail}</p><ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">{p.items.map(item => <li key={item} className="flex gap-2 text-sm font-medium"><Check size={18} className="mt-0.5 shrink-0 text-[#e8b34a]" /><span className="[overflow-wrap:anywhere]">{item}</span></li>)}</ul><a href={wa(`Olá Ed! Quero saber mais sobre o pacote ${p.name}.`)} target="_blank" rel="noopener" className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold ${p.featured ? "bg-[#e8b34a] text-black" : "border border-white/20 bg-white/5"}`}><MessageCircle size={18} /> Falar no WhatsApp</a></article>)}</div>
            <p className="mt-8 text-center text-sm text-white/60">Todos os pacotes incluem explicação simples de como atualizar. Pergunta por WhatsApp ou email: <a href={`mailto:${EMAIL}`} className="font-bold text-white [overflow-wrap:anywhere] hover:underline">{EMAIL}</a></p>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section id="como-funciona" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"><SectionHead eyebrow="Como funciona" title={<>Do primeiro café à <span className="gold-text">publicação.</span></>} sub="Um processo simples, sem termos técnicos e sem te fazer perder tempo." /><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{passos.map(p => <article key={p.title} className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#14110d] p-6"><span className="font-display absolute -right-2 -top-5 text-[88px] font-bold text-white/5">{p.n}</span><span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-[#e8b34a]/15 text-[#ffd47a]"><p.icon size={24} /></span><h3 className="font-display relative mt-6 text-xl font-bold">{p.title}</h3><p className="relative mt-2 text-sm leading-6 text-white/65">{p.desc}</p></article>)}</div></section>

        {/* PORTFÓLIO */}
        <section id="exemplos" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"><SectionHead eyebrow="Portfólio / Exemplos" title={<>Exemplos que já podiam <span className="gold-text">ser o teu.</span></>} sub="Fotografia melhorada, restauro, site novo e vídeo — com a mesma ideia: tornar mais fácil ser teu cliente." />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{portfolio.map(x => <article key={x.name} className="card-hover flex flex-col overflow-hidden rounded-[28px] border border-[#e8b34a]/30 bg-[#14110d]"><div className="border-b border-[#e8b34a]/40 bg-black p-2 pb-0"><div className="relative overflow-hidden rounded-t-[20px]"><img src={x.image} alt={x.alt} className="h-52 w-full object-cover" /><span className="absolute left-3 top-3 rounded-full bg-[#e8b34a] px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-black shadow-lg">Exemplo</span><span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent" aria-hidden="true" /><div className="absolute inset-x-0 bottom-0 p-4"><p className="text-xs font-bold uppercase tracking-wider text-[#ffd47a]">{x.place}</p><h3 className="font-display mt-1 text-2xl font-bold text-white">{x.name}</h3></div></div></div><p className="px-6 pt-4 text-xs font-semibold text-white/60">Fotos de exemplo - o teu negócio pode ficar assim</p><div className="flex flex-1 flex-col p-6 pt-3"><p className="text-xs font-bold uppercase tracking-widest text-white/50">O que foi feito</p><ul className="mt-3 flex-1 space-y-2">{x.feito.map(f => <li key={f} className="flex gap-2 text-sm"><Check size={17} className="mt-0.5 shrink-0 text-[#e8b34a]" />{f}</li>)}</ul><p className="mt-5 flex gap-2 rounded-2xl bg-[#e8b34a]/10 p-3 text-sm font-bold text-[#ffd47a]"><Sparkles size={18} className="shrink-0" />{x.resultado}</p></div></article>)}</div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"><SectionHead eyebrow="Perguntas frequentes" title={<>Antes de perguntares, <span className="gold-text">a resposta.</span></>} /><div className="mt-10 space-y-3">{faqs.map((f, i) => <div key={f.q} className="overflow-hidden rounded-2xl border border-white/10 bg-[#14110d]"><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"><span className="font-display text-lg font-bold">{f.q}</span><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 transition-transform ${openFaq === i ? "rotate-180 bg-[#e8b34a] text-black" : ""}`}><ChevronDown size={18} /></span></button>{openFaq === i && <p className="px-5 pb-5 leading-7 text-white/65">{f.a}</p>}</div>)}</div></section>

        {/* DEPOIMENTOS */}
        <section className="border-y border-[#e8b34a]/25 bg-black"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"><SectionHead eyebrow="Depoimentos" title={<>Quem já mudou, <span className="gold-text">recomenda.</span></>} /><div className="mt-10 grid gap-4 md:grid-cols-3">{depoimentos.map(d => <figure key={d.quote} className="flex flex-col rounded-3xl border border-white/10 bg-[#14110d] p-6"><div className="flex gap-1 text-[#e8b34a]">{Array.from({ length: d.stars }).map((_, i) => <Star key={i} size={17} fill="currentColor" />)}</div><blockquote className="mt-4 flex-1 text-lg leading-7 font-medium">“{d.quote}”</blockquote><figcaption className="mt-6 border-t border-white/10 pt-4"><p className="font-bold">{d.nome}</p><p className="text-sm text-white/60">{d.local}</p></figcaption></figure>)}</div></div></section>

        {/* QUEM SOU EU */}
        <section id="quem-sou-eu" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="rounded-[28px] border border-[#e8b34a]/20 bg-[#0d0b09] p-7 sm:p-12 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="grid h-24 w-24 place-items-center rounded-full border border-[#e8b34a]/50 bg-black font-display text-3xl font-bold text-[#e8b34a]" aria-label="Ed Santos">ES</div>
                <p className="font-display mt-7 text-2xl font-bold">Ed Santos</p>
                <p className="mt-2 text-sm font-semibold text-[#ffd47a]">Fotógrafo e laboratorista fotográfico</p>
                <p className="mt-5 flex items-center gap-2 text-sm text-white/65"><MapPin size={15} className="shrink-0 text-[#e8b34a]" /> Almancil, Algarve · Portugal</p>
                <a href={wa("Olá Ed! Vi o teu site e quero falar contigo.")} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-black"><MessageCircle size={17} /> Falar com o Ed</a>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#e8b34a]">Quem sou eu</p>
                <h2 className="font-display mt-6 text-3xl font-bold leading-[1.15] sm:text-4xl">A imagem real do teu negócio, <span className="gold-text">tratada com cuidado.</span></h2>
                <p className="mt-7 text-base leading-8 text-white/70 sm:text-lg">Sou brasileiro, em Portugal desde junho de 2024, vivo em Almancil, no Algarve. Trabalho com a imagem real do teu negócio: fotografar, melhorar, restaurar e atualizar.</p>
                <p className="mt-5 leading-8 text-white/70">Seja uma foto de um prato, uma memória antiga da família ou o site do teu café — o objetivo é o mesmo: mostrar o melhor do que já tens, com verdade e com carinho.</p>
                <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 text-left sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
                  <div className="sm:pr-6"><p className="font-display text-lg font-bold">Fotografar</p><p className="mt-2 text-sm leading-6 text-white/60">A imagem real, com olhar de fotógrafo.</p></div>
                  <div className="sm:px-6"><p className="font-display text-lg font-bold">Melhorar</p><p className="mt-2 text-sm leading-6 text-white/60">Cor, brilho e nitidez para as tuas fotos.</p></div>
                  <div className="sm:pl-6"><p className="font-display text-lg font-bold">Restaurar</p><p className="mt-2 text-sm leading-6 text-white/60">Memórias antigas com vida nova.</p></div>
                </div>
                <p className="mt-12 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-8 text-sm text-white/70 lg:justify-start"><Mail size={16} className="shrink-0 text-[#e8b34a]" /><a href={`mailto:${EMAIL}`} className="font-semibold text-white [overflow-wrap:anywhere] hover:underline">{EMAIL}</a></p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[32px] border border-[#e8b34a]/35 bg-gradient-to-br from-[#221a0e] via-[#14110d] to-black p-5 sm:p-8 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]"><div><p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#e8b34a]">Contacto final</p><h2 className="font-display mt-4 text-4xl font-bold leading-[0.98] sm:text-5xl">Vamos dar uma <span className="gold-text">Nova Imagem</span> ao teu negócio?</h2><p className="mt-4 leading-7 text-white/70">Conta-nos o que precisas. Respondemos em 24h, sem compromisso e com uma primeira ideia clara.</p>
            <div className="mt-7 space-y-3"><a href={wa("Olá Ed! Quero um orçamento grátis para o meu negócio.")} target="_blank" rel="noopener" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4 font-bold hover:border-[#e8b34a]/50"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white"><MessageCircle size={20} /></span><span className="min-w-0"><span className="block">WhatsApp direto · {WA_NUMBER}</span><span className="block text-xs font-medium text-white/60">A forma mais rápida de falar connosco</span></span><ArrowUpRight className="ml-auto shrink-0" size={19} /></a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4 font-bold hover:border-[#e8b34a]/50"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e8b34a]/15 text-[#ffd47a]"><Mail size={20} /></span><span className="min-w-0"><span className="block [overflow-wrap:anywhere]">{EMAIL}</span><span className="block text-xs font-medium text-white/60">Escreve-nos por email</span></span><ArrowUpRight className="ml-auto shrink-0" size={19} /></a>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white"><MapPin size={20} /></span><span><span className="block font-bold">Almancil, Algarve · Portugal</span><span className="block text-xs font-medium text-white/60">Atendo em Almancil e em todo o Algarve, e online para todo Portugal</span></span></div>
            </div><p className="mt-6 flex items-start gap-2 text-sm text-white/60"><CalendarCheck size={18} className="mt-0.5 shrink-0 text-[#e8b34a]" />Nova Imagem — Almancil, Algarve. Este é o nosso exemplo vivo de como o teu negócio pode ficar.</p></div>
              <form onSubmit={submit} className="rounded-[24px] border border-[#e8b34a]/25 bg-[#0a0908] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3"><h3 className="font-display text-xl font-bold">Pedir Orçamento Grátis</h3><span className="rounded-full bg-[#e8b34a]/15 px-2.5 py-1 text-xs font-bold text-[#ffd47a]">2 minutos</span></div>
                <label className="mt-5 block text-sm font-bold" htmlFor="nome">Nome *</label><input id="nome" required value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} placeholder="O teu nome" className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 placeholder:text-white/35" />
                <label className="mt-4 block text-sm font-bold" htmlFor="tipo">Tipo de Negócio</label><select id="tipo" value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })} className="mt-2 w-full rounded-xl border border-white/15 bg-[#1d1915] px-4 py-3.5"><option>Café</option><option>Restaurante</option><option>Barbearia / Salão</option><option>Pastelaria</option><option>Loja Local</option><option>Restauro de fotos antigas</option><option>Outro negócio</option></select>
                <label className="mt-4 block text-sm font-bold" htmlFor="telemovel">Telemóvel / WhatsApp *</label><input id="telemovel" required type="tel" value={form.telemovel} onChange={e => setForm({ ...form, telemovel: e.target.value })} placeholder="Ex.: 963 401 931" className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 placeholder:text-white/35" />
                <label className="mt-4 block text-sm font-bold" htmlFor="mensagem">Mensagem *</label><textarea id="mensagem" required rows={4} value={form.mensagem} onChange={e => setForm({ ...form, mensagem: e.target.value })} placeholder="Ex.: Tenho um café e quero melhorar as fotos do menu e do Instagram." className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 placeholder:text-white/35" />
                <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#e8b34a] px-5 py-4 font-bold text-black hover:bg-[#ffd47a]"><MessageCircle size={19} /> Enviar pedido pelo WhatsApp <ArrowRight size={19} /></button>
                {result && <div role="status" className={`mt-4 rounded-2xl border p-4 text-sm leading-6 ${result.error ? "border-[#ff7b7b]/40 bg-[#ff7b7b]/10" : "border-[#e8b34a]/50 bg-[#e8b34a]/10"}`}>{result.error ? <p className="font-bold">{result.error}</p> : <><p className="font-bold text-[#ffd47a]">Quase lá — falta só enviar a mensagem.</p><p className="mt-1 text-white/65">Abrimos o WhatsApp com o teu pedido já escrito. Carrega em enviar para o pedido chegar até nós. Se o WhatsApp não abriu, usa uma das opções abaixo.</p><div className="mt-3 flex flex-wrap gap-2"><a href={result.waUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-bold text-black"><MessageCircle size={16} /> Abrir WhatsApp · {WA_NUMBER}</a><a href={result.mailUrl} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2.5 font-bold"><Mail size={16} /> Enviar por e-mail</a></div></>}</div>}
                <p className="mt-3 text-xs leading-5 text-white/60">Este formulário não guarda dados no site: o pedido segue pelo teu WhatsApp ou e-mail, com apenas os dados necessários para te contactarmos sobre o orçamento.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e8b34a]/25 bg-black"><div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"><div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between"><div className="max-w-md"><div className="flex items-center gap-3"><img src={logoUrl} alt="Logótipo Nova Imagem" className="h-14 w-14 rounded-full border-2 border-[#e8b34a] object-cover" /><div><p className="font-display text-xl font-bold leading-none">NOVA IMAGEM</p><p className="mt-1 text-xs font-bold tracking-[0.18em] text-[#e8b34a]">ALMANCIL • ALGARVE</p></div></div><p className="mt-4 text-sm leading-6 text-white/60">Fotografia, restauro, sites, vídeo e divulgação para cafés, restaurantes, barbearias e negócios locais. Webdesign · Marketing · Vendas.</p><p className="mt-3 flex items-center gap-2 text-sm text-white/60"><MapPin size={15} className="shrink-0 text-[#e8b34a]" /> Almancil, Algarve · Portugal — Atendo em Almancil e em todo o Algarve, e online para todo Portugal</p></div><div><p className="text-sm font-bold">Contactos</p><div className="mt-3 space-y-2 text-sm text-white/60"><a href={wa("Olá Ed! Quero um orçamento da Nova Imagem.")} target="_blank" rel="noopener" className="flex items-center gap-2 font-semibold text-white hover:underline"><MessageCircle size={16} className="text-[#e8b34a]" /> WhatsApp · {WA_NUMBER}</a><a href={`mailto:${EMAIL}`} className="flex items-center gap-2 font-semibold text-white [overflow-wrap:anywhere] hover:underline"><Mail size={16} className="text-[#e8b34a]" /> {EMAIL}</a></div></div><nav className="flex flex-wrap gap-4 text-sm font-semibold"><a href="#servicos" className="text-white/60 hover:text-white">Serviços</a><a href="#quem-sou-eu" className="text-white/60 hover:text-white">Quem sou eu</a><a href="#pacotes" className="text-white/60 hover:text-white">Pacotes</a><a href="#contacto" className="text-white/60 hover:text-white">Contacto</a></nav></div><p className="mt-8 border-t border-white/10 pt-6 text-sm text-white/60">Nova Imagem — NOVAIMAGEM.PT © 2026 · Almancil, Algarve, Portugal</p></div></footer>
    </div>
  );
}
