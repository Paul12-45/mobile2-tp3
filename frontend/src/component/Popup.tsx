import { Modal, Pressable, StyleSheet } from "react-native"
interface PopupProps {
  visible : boolean
  setVisible: (visible : boolean) => void
  children: React.ReactNode
}
export function Popup({ visible, setVisible, children }: PopupProps) {


  const fermerPopup = () => setVisible(false)
  return (
    <Modal
      animationType="fade"
      visible={visible}
      transparent={true}
      onRequestClose={fermerPopup}
    >
      {/* Zone de fond noir cliquable pour fermer le popup */}
      <Pressable
        style={styles.fond}
        onPress={fermerPopup}
      >
        {/* 2e Pressable sans onPress : Astuce pour stopper la 
          propagation de l'événement onPress au parent.
          (On ne veut pas fermer le popup lorsqu'on clique dans
           le calendrier)
        */}
        <Pressable
          style={styles.contenu}
        >
          {/* Contenu du popup */}
          {children}
        </Pressable>
      </Pressable>

    </Modal>
  )

}

const styles = StyleSheet.create({
  fond: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  contenu: {
    backgroundColor: 'white',
    width: '90%',
    borderRadius: 12,
    padding: 16,
    maxWidth: 400
  }
})
