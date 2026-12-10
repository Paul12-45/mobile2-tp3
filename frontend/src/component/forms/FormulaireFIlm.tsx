import { TextInputAvecIcone } from '@/component/forms/TextInputAvecIcone';
import { boutonStyles } from '@/theme/couleurs';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DatePickerInput } from './DatePickerInput';

export type FormulaireFilmValeurs = {
  titre: string;
  episode: number;
  sortie: string;
}

interface FormulaireFilmProps {
  soumettreFormulaire: (data: FormulaireFilmValeurs) => void;
  mode: 'Rechercher' | 'Publier' | 'Modifier';
  desactiver?: boolean;
}

export default function FormulaireFilm({ mode, soumettreFormulaire, desactiver = false }: FormulaireFilmProps) {
  const [titre, setTitre] = useState<string>('');
  const [episode, setEpisode] = useState<string>('');
  const [sortie, setSortie] = useState<string>('');

  function gererOnPress() {
    soumettreFormulaire({ titre, episode: Number(episode), sortie });
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      <View style={styles.rowContainer}>
        <TextInputAvecIcone
          styleConteneur={styles.rowInput}
          icone='format-title'
          placeholder='Titre'
          keyboardType='numeric'
          value={titre}
          onChangeText={setTitre}
        />
        <TextInputAvecIcone
          styleConteneur={styles.rowInput}
          icone='cash'
          placeholder='Episode'
          keyboardType='numeric'
          value={episode}
          onChangeText={setEpisode}
        />
        <DatePickerInput
          date={sortie}
          setDate={setSortie}
        />
      </View>

      <TouchableOpacity
        style={boutonStyles.primaire}
        onPress={gererOnPress}
        disabled={desactiver}
      >
        <Text style={boutonStyles.primaireTexte}>{desactiver ? 'Envoi...' : mode}</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  rowContainer: {
    // Par défaut en React Native, les containeurs flex sont en direction 'column' (un en dessous de l'autre).
    flexDirection: 'row', // flexDirection: 'row' => l'un à côté de l'autre
    // Espace entre les enfants du conteneur (TextInput)
    gap: 12,
  },
  rowInput: {
    // Occupe tout l'espace disponible de ton parent.
    // S'il y a 2 TextInput, chacun prendra 50% de la largeur du parent. Si 3, chacun prendra 33%, etc.
    flex: 1,
  },
});