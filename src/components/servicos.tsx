export default function Servicos() {
  return (
    <section id="servicos">
      <h3>Principais Serviços</h3>
      <p>
        Selecione o serviço desejado para iniciar uma solicitação ou fazer uma consulta.
      </p>

      <div className="cards-grid">

        <div className="card">
          <h4>Licenciamento Sanitário</h4>
          <p>Solicitação de licença, renovação ou regularização de estabelecimentos.</p>
          <a href="#" className="btn">Acessar</a>
        </div>

        <div className="card">
          <h4>Cadastro de Profissionais</h4>
          <p>Registro de diploma, regularização e habilitação profissional.</p>
          <a href="#" className="btn">Consultar</a>
        </div>

        <div className="card">
          <h4>Acompanhamento de Processos</h4>
          <p>Acompanhe o andamento de protocolos e solicitações enviadas.</p>
          <a href="#" className="btn">Verificar</a>
        </div>

        <div className="card">
          <h4>Documentos e Certidões</h4>
          <p>Emissão de declarações sanitárias, certidões e documentos oficiais.</p>
          <a href="#" className="btn">Emitir</a>
        </div>

      </div>
    </section>
  );
}