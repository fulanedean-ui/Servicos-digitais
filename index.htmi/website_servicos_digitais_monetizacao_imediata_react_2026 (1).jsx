export default function SmartMoneyLanding() {
  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 rounded-2xl">Serviços Digitais Premium</h1>
        <p className="text-lg mb-6">Website profissional para vender serviços online ainda hoje.</p>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="shadow-lg rounded-2xl p-4 border">
            <h2 className="text-xl font-semibold">Criação de Sites</h2>
            <p>Websites rápidos para negócios locais.</p>
            <p className="font-bold mt-2">1000 MT</p>
          </div>

          <div className="shadow-lg rounded-2xl p-4 border">
            <h2 className="text-xl font-semibold">Design Digital</h2>
            <p>Flyers, logos e posts para redes sociais.</p>
            <p className="font-bold mt-2">600 MT</p>
          </div>
          
          <div className="shadow-lg rounded-2xl p-4 border">
            <h2 className="text-xl font-semibold">Apoio Escolar</h2>
            <p>Resumos, apresentações e explicações.</p>
            <p className="font-bold mt-2">300 MT</p>
          </div>
        </div>
        <div className="rounded-2xl shadow-lg p-6 border">
          <h2 className="text-2xl font-semibold mb-3">Receber pedidos no WhatsApp</h2>
          <a
            href="https://wa.me/258834687150"
            className="inline-block px-6 py-3 rounded-2xl border shadow"
          >
            Pedir Serviço Agora
          </a>
        </div>
      </div>
    </div>
  );
}
