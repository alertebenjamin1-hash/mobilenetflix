import { StyleSheet, Image, ScrollView } from 'react-native';
import { Link } from "expo-router"
import { Text, View } from '@/components/Themed';
import { useEffect, useState } from 'react';

type Film = {
  title: string;
  description: string;
  imageUrl: string;
}

type FilmCardProps = {
  film: Film;
}

export const FilmCard = ({ film }: FilmCardProps) => {
  return (
    <View>
      <Image
        source={{ uri: film.imageUrl }}
        style={{ width: 200, height: 200 }} />
      <Text>{film.title}</Text>
      <Text>{film.description}</Text>
      <Link href={{
        pathname: '/modal',
        params: {
          title: film.title,
          description: film.description,
          imageUrl: film.imageUrl
        }
      }}>Voir plus</Link>
    </View>
  )
}

export default function TabTwoScreen() {

  // creer un usestate pour stocker nos films
  const [films, setFilms] = useState<Film[]>([])

  // au lancement de la page
  useEffect(() => {
    // declencher l'appel au backend pour recup les films
    const fetchData = async () => {
      const reponse = await fetch("http://72.61.102.58:3000/films", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        mode: "cors"
      })
      const data = await reponse.json()
      setFilms(data) 
    }
    fetchData()
  }, [])

  return (
    <ScrollView>
      <Text style={styles.title}>Nos films</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      {films.map((f) => (
        <FilmCard film={f} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
