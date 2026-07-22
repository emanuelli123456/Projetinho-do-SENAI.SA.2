import{ dbPromise } from "./db";

// Função para buscar um Pokémon pelo nome
export const getPokemonDB = async (foods) => {
const db = await dbPromise; // Aguarda a conexão do banco estar pronta
return db.get("food", foods); // Busca o objeto cuja chave (name) seja igual ao parâmetro 'nome'
};

