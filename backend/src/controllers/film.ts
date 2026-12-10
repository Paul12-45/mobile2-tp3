import type { Response, NextFunction } from 'express';
import type { AuthRequest } from "../middleware/verifierAuth";
import { bd } from '../database/bd.ts';
import { film } from '../database/schema.ts';
import { eq, asc, and, gte } from 'drizzle-orm';

// Ajout film
export const creerFilm = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { titre, episode, sortie } = req.body
    await bd.insert(film).values({
      titre,
      episode,
      sortie: new Date(sortie),
    })

    return res.status(201).json({ message: 'Film enregistré !' })
  }
  catch (erreur) {
    return res.status(400).json({ erreur })
  }
}

export const rechercherFilm = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const tableauFilms = await bd
      .select()
      .from(film)
      .orderBy(asc(film.sortie), asc(film.id))

    return res.status(200).json(tableauFilms)
  }
  catch (erreur) {
    return res.status(400).json({ erreur })
  }
}

export const getFilmById = async (req: AuthRequest, res: Response,
  next: NextFunction) => {
  try {
    const filmId = Number(req.params.id);
    const [filmTrouvee] = await bd
      .select()
      .from(film)
      .where(eq(film.id, filmId))
      .limit(1);
    // Vérifier si le film existe
    if (!filmTrouvee) {
      return res.status(404).json({
        error: "Film non trouvé"
      });
    }
    res.status(200).json(filmTrouvee);
  } catch (error) {
    res.status(400).json({
      error: error instanceof Error ? error.message : 'Erreur lors de la récupération'
    });
  }
};