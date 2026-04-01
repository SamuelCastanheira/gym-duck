 import React, { useState } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

  const data = [
    { label: 'Chest Day', value: '1' },
    { label: 'Back Day', value: '2' }
  
  ];

  const TreinoDropDown = () => {
    const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);

   

    return (
      <View style={styles.container}>
        
        <Dropdown
          style={styles.dropdown}
          placeholderStyle={styles.selectedTextStyle}
          selectedTextStyle={styles.selectedTextStyle}
          iconStyle={styles.iconStyle}
          containerStyle={styles.itemContainer}
          itemContainerStyle ={[styles.itemContainer2]}
          activeColor = '#e08236ff'
          data={data}
          search = {false}
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={!isFocus ? 'Treino do dia' : '...'}
          value={value}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={item => {
            setValue(item.value);
            setIsFocus(false);
          }}
          
        />
      </View>
    );
  };

  export default TreinoDropDown;

  const styles = StyleSheet.create({
    container: {
      backgroundColor: 'none',
      padding: 16,
    },

    itemContainer:
    {
      borderRadius: 8,
      backgroundColor: '#f1cc52ff',
      borderWidth: 0
    } as ViewStyle,

    itemContainer2:
    {
      borderRadius: 8,
      backgroundColor: '#f1cc52ff',
      borderWidth: 0
    } as ViewStyle,

    selectedItemContainer:{
      backgroundColor :'#e07537ff'
    },

    dropdown: {
      height: 50,
      borderRadius: 8,
      paddingHorizontal: 8,
      backgroundColor: '#db602fff'
    },
    icon: {
      marginRight: 5,
    },

    placeholderStyle: {
      color: '#FFF',
      fontSize: 32,
      fontWeight: 'condensed',
      lineHeight: 32
    },
    selectedTextStyle: {
      color: '#FFF',
      fontSize: 32,
      fontWeight: 'condensed',
      lineHeight: 32,
      textAlign: 'center'
    },
    iconStyle: {
      width: 20,
      height: 20,
      tintColor: '#FFF'
    },
    inputSearchStyle: {
      height: 40,
      fontSize: 16,
    },
  });