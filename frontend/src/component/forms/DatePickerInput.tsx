import { couleurs } from '@/theme/couleurs';
import { formulaireStyles } from '@/theme/couleurs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker, { useDefaultStyles } from 'react-native-ui-datepicker';
import { Popup } from '../Popup';

interface DatePickerInputProps {
  date: string;
  setDate: (date: string) => void;
}

// Documentation officielle : https://github.com/farhoudshapouran/react-native-ui-datepicker
export function DatePickerInput({ date, setDate }: DatePickerInputProps) {
  const [visible, setVisible] = useState(false);
  const defaultStyles = useDefaultStyles('light');

  const formatDateBD = 'YYYY-MM-DD'; // format de date utilisé dans la base de données (ex. "2026-08-31")

  // Fonction qui formate la date dans un affichage plus convivial pour l'utilisateur (ex. "Aujourd'hui", "Demain", "31 août 2026")
  function formaterDateFormatConvivial(date: string) {
    if (!date) return '';

    const aujourdhui = dayjs().format(formatDateBD);
    const demain = dayjs().add(1, 'day').format(formatDateBD);

    if (date === aujourdhui) return 'Aujourd\'hui';
    else if (date === demain) return 'Demain';
    // date (YYYY-MM-DD) -> texte affiché à l'utilisateur (ex. "31 août 2026")
    else return dayjs(date).locale('fr').format('D MMMM YYYY');
  }

  function afficherPopup() {
    // ferme le clavier si un champ texte précédent avait encore le focus
    Keyboard.dismiss();
    setVisible(true);
  }


  return (
    <View>
      <Pressable
        style={[formulaireStyles.input, styles.row]}
        onPress={afficherPopup}
      >
        <MaterialCommunityIcons name="calendar-clock" size={24} color={couleurs.texteSecondaire} />
        <Text style={[styles.texte, !date && styles.placeholder]}>
          {formaterDateFormatConvivial(date) || 'Date'}
        </Text>

      </Pressable>

      <Popup visible={visible} setVisible={setVisible}>
        <DateTimePicker
          locale='fr'
          mode="single"
          date={date || undefined}
          onChange={({ date: nouvelleDate }) => {
            // date choisie dans le calendrier -> format YYYY-MM-DD stocké dans le state
            const dateFormatBD = dayjs(nouvelleDate).format(formatDateBD);
            setDate(dateFormatBD);
            setVisible(false);
          }}
          styles={defaultStyles}
        />
      </Popup>

    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  texte: {
    fontSize: formulaireStyles.input.fontSize,
    color: formulaireStyles.input.color,
    lineHeight: 20, // aligne la hauteur de ligne avec le TextInput de TextInputAvecIcone
  },
  placeholder: {
    color: couleurs.texteSecondaire,
  },
});
