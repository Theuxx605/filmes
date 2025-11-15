export default function App() {
  const [rota, setRota] = useState('list');
  const handleVoltar = () => setRota('list');

  const renderContent = () => {
    switch (rota) {
      case 'list':
        return <Filmes onNavigate={setRota} />; 

      case 'avatar':
        return <Avatar onVoltar={handleVoltar} />;

      case 'guardians':
        return <Guardians onVoltar={handleVoltar} />;

      case 'mario':
        return <Mario onVoltar={handleVoltar} />;

      default:
        return (
          <div className="text-center p-8 bg-red-100 text-red-700 rounded-lg max-w-lg mx-auto border-t-8 border-red-500">
            <h2 className="text-2xl font-bold">Erro 404: Página Não Encontrada</h2>
            <p className="mt-2">O filme solicitado não existe.</p>
            <button
              onClick={handleVoltar}
              className="mt-4 px-6 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition duration-300"
            >
              Voltar
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <header className="w-full bg-blue-700 shadow-lg p-4 text-white flex items-center justify-center sticky top-0 z-10">
        <Route className="mr-3" />
        <span className="font-bold text-xl tracking-wider">Simulação de Roteamento de Filmes</span>
      </header>
      
      <main className="p-8 flex items-start justify-center pt-10">
        <div className="w-full">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}