import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import SessionView from '@/components/Sessao/sessao';
import TreinoDropDown from '@/components/TreinoDropDown';
import { Bloco } from '@/model/Bloco';
import { Exercicio } from '@/model/Exercicio';
import { ExercicioNoBloco } from '@/model/ExercicioNoBloco';
import { Serie } from '@/model/Serie';
import { Sessao } from '@/model/Sessao';
import { useEffect } from 'react';


export default function HomeScreen() {
  let today: number
  let supinoReto: Exercicio = new Exercicio('supino','peito','dinamico')
  let serieSupino1: Serie = new Serie(1)
  let serieSupino2: Serie = new Serie(2)
  let serieSupino3: Serie = new Serie(3)
  let supinoRetoTreinoA : ExercicioNoBloco= new ExercicioNoBloco(supinoReto.id,1)
  supinoRetoTreinoA.adicionarSerie(serieSupino1)
  supinoRetoTreinoA.adicionarSerie(serieSupino2)
  supinoRetoTreinoA.adicionarSerie(serieSupino3)
  let bloco1 : Bloco = new Bloco(1)
  let sessaoDoDia: Sessao = new Sessao('Chest Day')
  sessaoDoDia.adicionarBloco(bloco1)
  console.log(sessaoDoDia)

  useEffect(()=> {today = getDay()}, []) 

  function getDay():number{
    const date = new Date()
    const day = date.getDay()
    return day
  }

  function registrarSessao()
  {

  }




  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#db602fff' }}
      headerImage={
        <Image
          source={require('@/assets/images/duck.png')}
          style={styles.reactLogo}
        />
      }>
      
      <TreinoDropDown/>
      <SessionView/>
   
      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 300,
    width: 300,
    bottom: 0,
    left: 0,
    alignSelf: 'center',
    alignItems: 'center'
  },
});
