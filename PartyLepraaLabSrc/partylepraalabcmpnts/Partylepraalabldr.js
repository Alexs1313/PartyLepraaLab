import React from 'react';
import { WebView } from 'react-native-webview';
import { View, StyleSheet, Image, Platform } from 'react-native';
import Partylepraalablayout from './Partylepraalablayout';
import { partylepraalabloaderhtml } from '../partylepraalabcnsts/partylepraalabloaderhtml';

const Partylepraalabldr = () => {
  return (
    <Partylepraalablayout>
      <View style={styles.winnetagolfcont}>
        {Platform.OS === 'ios' ? (
          <Image
            source={require('../../assets/images/lepralabldr.png')}
            style={{ bottom: 45 }}
          />
        ) : (
          <Image
            source={require('../../assets/images/icon.png')}
            style={{
              marginBottom: 50,
              width: 289,
              height: 289,
              borderRadius: 42,
            }}
          />
        )}
      </View>

      <View style={styles.winnetagolfwrap}>
        <WebView
          originWhitelist={['*']}
          source={{ html: partylepraalabloaderhtml }}
          style={{ width: 220, height: 150, backgroundColor: 'transparent' }}
          scrollEnabled={false}
        />
      </View>
    </Partylepraalablayout>
  );
};

const styles = StyleSheet.create({
  winnetagolfwrap: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  winnetagolfcont: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 570,
  },
});

export default Partylepraalabldr;
