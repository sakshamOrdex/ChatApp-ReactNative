import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LottieView from 'lottie-react-native';


const LoadingState = ({ size }) => {
    return (
        <View style={{ height: size, aspectRatio: 1 }}>
            {/* <LottieView source={require('../path/to/animation.json')} autoPlay loop style={{flex:1}} /> */}
            <ActivityIndicator size={50} color={"#4988C4"}/>
        </View>
    )
}

export default LoadingState

const styles = StyleSheet.create({})