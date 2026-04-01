import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Accordion from 'react-native-collapsible/Accordion';

const SECTIONS = [
  {
    id: 1,
    title: 'Bloco 1',
    content: ['Supino Reto', 'Crucifixo', 'Flexão']
  },
  {
    id: 2,
    title: 'Bloco 2',
    content: ['Supino Inclinado', 'Crossover']
  },
];

export default function AccordionView() {
  const [activeSections, setActiveSections] = useState<number[]>([]);



  const renderSectionTitle = (section: any) => {
    return (
      <View style={styles.content}>
        <Text>{section.content}</Text>
      </View>
    );
  };

  const renderHeader = (section: any, index: number) => {
    
    const last = SECTIONS[SECTIONS.length -1]
    let extra: boolean = (!activeSections.includes(index) && last.id === section.id)
    console.log(section.id,extra,!activeSections.includes(section.id))
    return (
      <View style={[styles.header,extra && styles.headerLast]}>
        <Text style={styles.headerText}>{section.title}</Text>
      </View>
    );
  };

  const renderContent = (section: any) => {
    const last = SECTIONS[SECTIONS.length -1]
    let extra: boolean = (!activeSections.includes(section.id) && last.id === section.id)
  
    return (
      <View>
          {section.content.map((serie:any, index:number)=>{
            const isLast = index === section.content.length - 1;
              return (
                <View style={[styles.content, extra && isLast && styles.headerLast]}>
                  <Text>{serie}</Text>
                </View>
              );
            })
          }
      </View>
    )
};


const updateSections = (sections: number[]) => {
  setActiveSections(sections);
};

  return (
    <Accordion
  sections={SECTIONS}
  activeSections={activeSections}
  renderHeader={renderHeader}
  renderContent={renderContent}
  onChange={updateSections}
  expandMultiple={true}
/>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    backgroundColor: '#D9910B',  
  },

  headerLast:
  {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  },

  headerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D9D9D9'
  },
  content: {
    padding: 16,
    backgroundColor: '#D9B23D',
  },

});