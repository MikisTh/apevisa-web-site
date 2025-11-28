// Lista de serviços (pode vir de API futuramente)
const services = [
  { id: 1, title: "Licenciamento Sanitário", href: "#" },
  { id: 2, title: "Cadastro de Empresas", href: "#" },
  { id: 3, title: "Consulta de Processos", href: "#" },
  { id: 4, title: "Denúncias", href: "#" },
  { id: 5, title: "Boas Práticas", href: "#" },
  { id: 6, title: "Solicitar Vistoria", href: "#" },
  { id: 7, title: "Protocolos", href: "#" },
  { id: 8, title: "Documentos", href: "#" },
  { id: 9, title: "Certificados", href: "#" }
];

export default function Home() {
  return (
    <div className="home-root container mx-auto p-4">

      {/* ================= HERO ================= */}
      <section className="bg-white rounded-2xl p-6 shadow-sm mb-6">
        <h1 className="text-2xl font-bold">Apevisa — Portal de Serviços</h1>
        <p className="text-slate-600 mt-2">
          Informações, serviços e acesso rápido.
        </p>
      </section>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ================= ASIDE — LEFT ================= */}
        <aside className="lg:col-span-1 space-y-4">

          {/* Serviços resumidos */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Serviços</h3>

            <ul className="space-y-2">
              {services.slice(0, 8).map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    className="block p-2 rounded-md hover:bg-slate-50"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#services"
              className="mt-4 inline-block text-sm text-indigo-600 hover:underline"
            >
              Ver todos os serviços →
            </a>
          </div>

          {/* Links úteis */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h4 className="font-semibold">Links úteis</h4>

            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <a
                  href="https://portal.saude.pe.gov.br"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  Portal Saúde PE
                </a>
              </li>

              <li>
                <a
                  href="https://transparencia.pe.gov.br"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  Portal da Transparência
                </a>
              </li>

              <li>
                <a
                  href="https://notivisa.anvisa.gov.br"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  Notivisa
                </a>
              </li>
            </ul>
          </div>
        </aside>

        {/* ================= LISTA COMPLETA DE SERVIÇOS ================= */}
        <section id="services" className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 shadow-sm">

            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Serviços — Lista completa</h2>
              <span className="text-sm text-slate-500">
                Atualizado com base no portal oficial
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  className="block border rounded-lg p-4 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
                >
                  <h4 className="font-semibold">{s.title}</h4>
                  <p className="text-xs text-slate-500 mt-2">
                    Serviço público — Apevisa
                  </p>
                </a>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <a
                href="https://apevisa.pe.gov.br/?e-page-b641724=2#servicos"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-indigo-600 hover:underline"
              >
                Ir para o portal oficial
              </a>
            </div>
          </div>

          {/* ================= FOOTER ================= */}
          <footer className="mt-12 text-sm text-slate-600">
            <div className="bg-white rounded-2xl p-6 shadow-sm">

              <div className="flex flex-col md:flex-row md:justify-between gap-4">

                <div>
                  <p className="font-semibold">
                    Agência Pernambucana de Vigilância Sanitária — Apevisa
                  </p>
                  <p className="mt-1">
                    Endereço e contatos disponíveis no portal oficial.
                  </p>
                </div>

                <div className="flex gap-4 items-center">
                  <a href="#" className="hover:underline">Facebook</a>
                  <a href="#" className="hover:underline">Instagram</a>
                  <a href="#" className="hover:underline">YouTube</a>
                </div>
              </div>

              <div className="mt-4 text-xs text-slate-400">
                Template criado com base no site oficial — personalize conforme necessário.
              </div>
            </div>
          </footer>
        </section>

      </main>
    </div>
  );
}

