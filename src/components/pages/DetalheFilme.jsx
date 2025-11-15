const DetalheFilme = ({ filme, onVoltar }) => {
  const { nome, descricao, categoria, ano } = filme;

  return (
    <div className="p-6 bg-white shadow-xl rounded-xl w-full max-w-2xl mx-auto transition duration-300 transform hover:scale-[1.01] border-t-8 border-blue-500">
      <h2 className="text-3xl font-extrabold text-blue-800 mb-4 flex items-center">
        <Clapperboard className="mr-3 text-blue-600" size={28} />
        {nome}
      </h2>
      <div className="space-y-3 text-gray-700">
        <p className="text-lg font-semibold">
          <span className="font-bold text-blue-600">Ano:</span> {ano}
        </p>
        <p className="text-lg font-semibold">
          <span className="font-bold text-blue-600">Gênero:</span> {categoria}
        </p>
        <p className="mt-4 text-gray-600 leading-relaxed italic border-l-4 border-blue-400 pl-4 py-1">
          {descricao}
        </p>
      </div>

      <button
        onClick={onVoltar}
        className="mt-8 flex items-center justify-center px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 transform hover:translate-y-[-2px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        role="link"
        aria-label="Voltar para a lista de filmes"
      >
        <Home className="mr-2" size={20} />
        Voltar para a lista de Filmes
      </button>
    </div>
  );
};