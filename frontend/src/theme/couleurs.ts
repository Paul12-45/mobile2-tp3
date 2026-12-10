export const couleurs = {
  background: '#171630',
  titre: '#582c96',
  description: '1b1b32',
  fond: '#FFFFFF',
  erreur: '#ff5252',

  background2: '#1a1a2e',
  header: '#242444',
  surface: '#2a2a4a',
  primaire: '#4fc3f7',
  texte: '#ffffff',
  texteSecondaire: '#a0a0b0',
}

export const formulaireStyles = {
  messageErreur: {
    color: couleurs.erreur,
    fontSize: 16,
  },
  messageSucces: {
    color: couleurs.fond,
    fontSize: 16,
  },
  input: {
    backgroundColor: couleurs.fond,
    color: couleurs.description,
    padding: 16,
    borderRadius: 10,
    fontSize: 16,
    marginTop: 16,
  },
}

export const boutonStyles = {
  /* Bouton primaire */
  primaire: {
    backgroundColor: couleurs.primaire,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 24,
  },
  primaireTexte: {
    color: couleurs.background,
    fontSize: 16,
    fontWeight: 'bold',
  },

  /* Bouton secondaire */
  secondaire: {
    marginVertical: 8,
    alignItems: 'center',
    backgroundColor: 'transparent',
    padding: 12,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: couleurs.primaire,
  },
  secondaireTexte: {
    color: couleurs.texte,
    fontSize: 16,
    fontWeight: 'bold',
  },
};