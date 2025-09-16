## React Native

- Using react native CLI
  npx react-native init MyApp

npx react-native run-android # for Android
npx react-native run-ios # for iOS (Mac only)

- Using Expo CLI

npx create-expo-app MyApp
npx expo start

Use Expo → for faster prototyping, simpler apps, or when you don’t need deep native modules.

Use React Native CLI → if you need full native control (custom SDKs, native modules, deep integration).

Start

npx expo run
npx expo run:ios

This one and select i for ios
-- npx expo start

## React Navigation

https://reactnavigation.org/
https://reactnavigation.org/docs/getting-started

Install the core navigation package
npm install @react-navigation/native

Install using Expo CLI
npx expo install react-native-screens react-native-safe-area-context

Install one react stack navigator (there are more navigators outside)
npm install @react-navigation/native-stack

## Navigator: Drawer

npm install @react-navigation/drawer
npx expo install react-native-gesture-handler react-native-reanimated

## Navigator: Button tabs

npm install @react-navigation/bottom-tabs

## React Context API

Context API
https://react.dev/learn/passing-data-deeply-with-context

Redux Toolkit
https://redux-toolkit.js.org/

npm install @reduxjs/toolkit react-redux
