import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Index() {
  return (
    <View style={styles.container}>
     <ActivityIndicator size={'50'} color={"#4988C4"}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:'center',
    justifyContent:'center'
  }
})