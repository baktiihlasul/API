import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { FontAwesome } from '@react-native-vector-icons/fontawesome';

const colors = {
  primary: '#00b8b0',
  secondary: '#FF6B35',
  text: '#000',
  textSecondary: '#666',
  background: '#F8F9FA',
  white: '#FFFFFF',
  dark: '#343A40',
};

const DestinationDetail = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { id } = route.params as { id: string };

  const [destination, setDestination] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const API_URL = `https://6902d8f9b208b24affe76944.mockapi.io/api/v1/destination/${id}`;

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setDestination(data);
      } catch (error) {
        console.error('Error fetching destination:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDestination();
  }, [id]);

  const handleBookNow = () => {
    navigation.navigate('FlightBooking' as never);
  };

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  const totalAmount = destination ? quantity * destination.harga * 1000 : 0;

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text>Loading destination...</Text>
      </View>
    );
  }

  if (!destination) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Destination not found.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <FontAwesome name="arrow-left" size={20} color={colors.white} />
        </TouchableOpacity>
        <View style={styles.weatherContainer}>
          <FontAwesome name="sun-o" size={16} color={colors.white} />
          <Text style={styles.weatherText}>{destination.suhu}° C</Text>
        </View>
      </View>

      {/* Hero Image */}
      <ImageBackground
        source={{ uri: destination.gambarUrl }}
        style={styles.heroImage}
        imageStyle={styles.heroImageStyle}
      >
        <View style={styles.heroContent}>
          <View style={styles.ratingContainer}>
            <FontAwesome name="star" size={16} color={colors.white} />
            <Text style={styles.ratingText}>{destination.rating}</Text>
          </View>
          <Text style={styles.destinationTitle}>{destination.nama}</Text>
          <Text style={styles.destinationDescription}>{destination.deskripsi}</Text>
        </View>
      </ImageBackground>

      {/* Konten */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentCard}>
          {/* Lokasi */}
          <View style={styles.ratingContainer}>
            <Text style={styles.flagText}>🇮🇩</Text>
            <Text style={styles.countryText}>{destination.negara}</Text>
          </View>

          <Text style={styles.contentTitle}>Discover the Beauty of {destination.nama}</Text>

          <Text style={{ fontSize: 16, color: colors.textSecondary, lineHeight: 24 }}>
            {destination.deskripsi}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Booking Bar */}
      <View style={styles.bookingBar}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity onPress={decrementQuantity} style={styles.quantityButton}>
            <FontAwesome name="minus" size={16} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{quantity}</Text>
          <TouchableOpacity onPress={incrementQuantity} style={styles.quantityButton}>
            <FontAwesome name="plus" size={16} color={colors.white} />
          </TouchableOpacity>
        </View>
        <Text style={styles.totalAmount}>Rp {totalAmount.toLocaleString()}</Text>
        <TouchableOpacity style={styles.bookButton} onPress={handleBookNow}>
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    zIndex: 1,
  },
  backButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  weatherContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  weatherText: { color: colors.white, fontSize: 14, fontWeight: '600', marginLeft: 4 },
  heroImage: { height: 300, justifyContent: 'flex-end' },
  heroImageStyle: { opacity: 0.8 },
  heroContent: { padding: 20 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  ratingText: { color: colors.white, fontSize: 16, fontWeight: '600', marginLeft: 4 },
  destinationTitle: { color: colors.white, fontSize: 28, fontWeight: '700', marginBottom: 12 },
  destinationDescription: {
    color: colors.white,
    fontSize: 16,
    lineHeight: 24,
  },
  scrollView: { flex: 1 },
  contentCard: {
    backgroundColor: colors.white,
    marginTop: -20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  flagText: { fontSize: 20 },
  countryText: { fontSize: 16, color: colors.text, marginLeft: 8 },
  contentTitle: { fontSize: 24, fontWeight: '700', marginVertical: 16 },
  bookingBar: {
    backgroundColor: colors.dark,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    justifyContent: 'space-between',
  },
  quantityContainer: { flexDirection: 'row', alignItems: 'center' },
  quantityButton: {
    backgroundColor: colors.secondary,
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: { color: colors.white, fontSize: 18, fontWeight: '600', marginHorizontal: 16 },
  totalAmount: { color: colors.white, fontSize: 16, fontWeight: '600' },
  bookButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  bookButtonText: { color: colors.white, fontSize: 16, fontWeight: '600' },
});

export default DestinationDetail;
