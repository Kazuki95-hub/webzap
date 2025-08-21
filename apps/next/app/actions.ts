'use server';

import { movies } from '../data/movies';

async function searchMovies(formData: FormData) {
    const search = formData.get('search') as string;
    const genre = formData.get('genre') as string;

    const params = new URLSearchParams();
    if (search) params.set('search', search);
    
}