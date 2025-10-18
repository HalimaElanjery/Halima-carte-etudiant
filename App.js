import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* En-tête avec logo et nom de l'école */}
        <View style={styles.header}>
          <Image
            source={require('./assets/emsi_logo.webp')}
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.schoolInfo}>
            <Text style={styles.schoolName}>EMSI MAARIF</Text>
            <Text style={styles.schoolSubtitle}>Carte d'Étudiant</Text>
          </View>
        </View>

        {/* Informations étudiant */}
        <View style={styles.content}>
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Nom :</Text>
              <Text style={styles.value}>El Anjary</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Prénom :</Text>
              <Text style={styles.value}>Halima</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Année universitaire :</Text>
              <Text style={styles.value}>2025 / 2026</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>ID Étudiant :</Text>
              <Text style={styles.value}>EMS2025001</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Filière :</Text>
              <Text style={styles.value}>Informatique</Text>
            </View>
          </View>
        </View>

        {/* Pied de page simplifié */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Carte valide jusqu'au 31/08/2026</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f5',
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    width: '100%',
    maxWidth: 400,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    borderBottomWidth: 2,
    borderBottomColor: '#3b82f6',
    paddingBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginRight: 15,
  },
  schoolInfo: {
    flex: 1,
  },
  schoolName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e40af',
    letterSpacing: 1,
  },
  schoolSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
    marginTop: 4,
  },
  content: {
    marginBottom: 25,
  },
  infoSection: {
    gap: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
    flex: 1,
  },
  value: {
    fontSize: 17,
    color: '#1f2937',
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'right',
  },
  footer: {
    borderTopWidth: 2,
    borderTopColor: '#3b82f6',
    paddingTop: 20,
    alignItems: 'center',
    gap: 10,
  },
  footerText: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '500',
  },
  barcode: {
    backgroundColor: '#f8fafc',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  barcodeText: {
    fontSize: 16,
    color: '#374151',
    letterSpacing: 3,
    fontWeight: 'bold',
  },
});