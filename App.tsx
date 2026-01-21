import 'react-native-gesture-handler';

import * as React from 'react';
import { Platform, Text, View, Button, useWindowDimensions } from 'react-native';

import * as Linking from 'expo-linking';
import {
  NavigationContainer,
  type LinkingOptions,
  getStateFromPath as getStateFromPathBase,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import NotFoundScreen from './app/NotFound';

type TabsParamList = {
  Home: undefined;
  More: undefined;
  About: undefined;
};

type RootStackParamList = {
  Tabs: undefined;
  NotFound: { path?: string } | undefined;
};

type MoreStackParamList = {
  MoreMain: undefined;
  MoreButton: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<TabsParamList>();
const WebStack = createNativeStackNavigator<TabsParamList>();
const MoreStack = createNativeStackNavigator<MoreStackParamList>();

function ScreenShell({ title }: { title: string }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: '600' }}>{title}</Text>
    </View>
  );
}

function HomeScreen() {
  return <ScreenShell title="Home" />;
}

function MoreMainScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: '600' }}>More</Text>
      <Button title="Go to Button screen" onPress={() => navigation.navigate('MoreButton')} />
    </View>
  );
}

function MoreButtonScreen() {
  return <ScreenShell title="More → Button" />;
}

function AboutScreen() {
  return <ScreenShell title="About" />;
}

function TabsNavigator() {
  return (
    <Tabs.Navigator>
      <Tabs.Screen name="Home" component={HomeScreen} />
      <Tabs.Screen
        name="More"
        component={MoreStackNavigator}
        options={{ headerShown: false }}
      />
      <Tabs.Screen name="About" component={AboutScreen} />
    </Tabs.Navigator>
  );
}

function MoreStackNavigator() {
  return (
    <MoreStack.Navigator>
      <MoreStack.Screen name="MoreMain" component={MoreMainScreen} options={{ title: 'More' }} />
      <MoreStack.Screen
        name="MoreButton"
        component={MoreButtonScreen}
        options={{ title: 'More Button' }}
      />
    </MoreStack.Navigator>
  );
}

function HomeNavigator() {
  const { width } = useWindowDimensions();
  const showTabs = Platform.OS !== 'web' || width < 768; 

  if (showTabs) {
    return <TabsNavigator />;
  }

  return (
    <WebStack.Navigator>
      <WebStack.Screen name="Home" component={HomeScreen} />
      <WebStack.Screen
        name="More"
        component={MoreStackNavigator}
        options={{ headerShown: false }}
      />
      <WebStack.Screen name="About" component={AboutScreen} />
    </WebStack.Navigator>
  );
}

export default function App() {
  const prefix = Linking.createURL('/');

  const setNotFoundPath = (state: any, path: string) => {
    if (!state?.routes) return state;
    const routes = state.routes.map((route: any) => {
      if (route.name === 'NotFound') {
        return { ...route, params: { ...(route.params || {}), path } };
      }
      if (route.state) {
        return { ...route, state: setNotFoundPath(route.state, path) };
      }
      return route;
    });
    return { ...state, routes };
  };

  const linking: LinkingOptions<any> = {
    prefixes: [prefix, 'https://example.com'],
    config: {
      screens: {
        Tabs: {
          path: '',
          screens: {
            Home: '',
            More: {
              path: 'more',
              screens: {
                MoreMain: '',
                MoreButton: 'button',
              },
            },
            About: 'about',
          },
        },
        NotFound: '*',
      },
    },
  };

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator>
        <Stack.Screen
          name="Tabs"
          component={HomeNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="NotFound"
          component={NotFoundScreen}
          options={{ title: 'Not Found' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}