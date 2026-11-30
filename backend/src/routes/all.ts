import { Router } from 'express';
import bonjourRoutes from './bonjour.ts';
import filmRoutes from './film.ts'

const router = Router();

// --- DÉBUT DÉFINITIONS DES ROUTES  ---

router.use('/bonjour', bonjourRoutes);
router.use('/films', filmRoutes);

// --- FIN DES DÉFINITIONS DES ROUTES ---

export default router;