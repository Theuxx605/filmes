const Filmes = ({ onNavigate }) => {
  const filmes = Object.entries(filmesData).map(([key, data]) => ({
    path: key,
    nome: data.nome,
  }));

  return (
    <div className="p-6 bg-white shadow-xl rounded-xl w-full max-w-lg mx-auto border-t-8 border-blue-500">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-8 flex items-center justify-center">
        <Film className="mr-3 text-blue-500" size={32} />
        Filmes 2025
      </h1>
      <ul className="space-y-4">
        {filmes.map((filme) => (
          <li key={filme.path} className="border-b border-gray-100 pb-2">
            <button
              onClick={() => onNavigate(filme.path)}
              className="w-full text-left p-4 bg-gray-50 hover:bg-blue-50 text-xl font-medium text-gray-700 rounded-lg transition duration-200 shadow-sm hover:shadow-md border-l-4 border-transparent hover:border-blue-400 flex justify-between items-center"
              role="link"
              aria-label={`Detalhes do filme ${filme.nome}`}
            >
              {filme.nome}
              <span className="text-sm text-blue-400 ml-2 pt-1">
                {'-> /filmes/' + filme.path}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
