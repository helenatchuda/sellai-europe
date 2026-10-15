import { SEARCH_API_BASE_URL, SEARCH_API_RESULT_LIMIT } from './config';

export function searchProducts(query) {
  const url = `${SEARCH_API_BASE_URL}?q=${encodeURIComponent(query)}&limit=${SEARCH_API_RESULT_LIMIT}`;

  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error('A pesquisa falhou. Tenta novamente.');
      }
      return response.json();
    })
    .then((data) => data.products)
    .catch((error) => {
      if (error instanceof TypeError) {
        throw new Error('Não foi possível contactar a API. Verifica a ligação.');
      }
      throw error;
    });
}