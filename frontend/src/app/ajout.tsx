import FormulaireFilm, { FormulaireFilmValeurs } from '../component/forms/FormulaireFIlm';
import apiClient from '@/lib/api-client';
import { couleurs, formulaireStyles } from '@/theme/couleurs';
import { useMutation } from '@tanstack/react-query';
import { StyleSheet, Text, View } from 'react-native';

export default function Ajout() {
  const { mutate: ajoutFilm, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: (data: FormulaireFilmValeurs) => apiClient.post('/films', {
      titre: data.titre,
      episode: data.episode,
      sortie: data.sortie
    }),
  });

  return (
    <View style={styles.container}>
      {isSuccess && <Text style={styles.messageOK}>Voyage publié avec succès !</Text>}
      {isError && <Text style={formulaireStyles.messageErreur}>{error.message}</Text>}
      <FormulaireFilm mode='Publier' soumettreFormulaire={ajoutFilm} desactiver={isPending} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: couleurs.background
  },
  messageOK: {
    color: '#10B981',
    fontSize: 16,
  }
});