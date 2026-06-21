export const API_URL = 'http://localhost:5000';

export function imageUrl(path) {
  return path ? API_URL + path : '';
}
