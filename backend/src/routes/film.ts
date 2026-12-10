import { Router } from 'express';
import verifierAuth from '../middleware/verifierAuth.ts';
import { obtenirBonjour } from '../controllers/bonjour.ts';
import { sanitizeZod } from '../middleware/sanitizeZod.ts';
import { z } from 'zod';
import { creerFilm, getFilmById, rechercherFilm } from '../controllers/film.ts';

// --- 1. LES RÉGLES DE VALIDATION DES ROUTES (SÉCURITÉ) ---
// RÈGLE IMPORTANTE EN SÉCURITÉ - NEVER TRUST USER INPUT
// Vous devez définir des schémas Zod et les appeler dans vos route pour
// vous protéger contre les injections SQL ou XSS
const filmSchema = z.object({
  titre: z.string().min(1, "Le titre est obligatoire").max(100),
  episode: z.coerce.number().min(1, "Votre série a au moins 1 épisode").max(1000, "Ta série est trop longue #ONEPIECE"),
  sortie: z.iso.date("Date invalide"),
}).strict()
// --- 2. LES ROUTES ---
const router = Router();

// L'authentification est gérée part token (Azure AD) : middleware verifierAuth.ts
// Les tokens sont validés par le middleware verifierAuth.ts sur les routes protégées

// Ajout de film
router.post('/', sanitizeZod({ body: filmSchema }), creerFilm);

// Recherche films
router.get("/", rechercherFilm);

const idSchema = z.object({
  id: z.coerce.number().int().positive("ID invalide")
}).strict();
router.get("/:id", sanitizeZod({ params: idSchema }), getFilmById);

export default router;
