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