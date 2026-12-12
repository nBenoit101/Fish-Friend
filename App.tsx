import { useState, useEffect } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './lib/supabase';
import LoginScreen from './screens/LoginScreen';
import FeedScreen from './screens/FeedScreen';

// Lists every screen and the params it takes 
export type RootStackParamList = {
  Login: undefined;
  Feed: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1a5f7a' },
          headerTintColor: '#fff',
        }}
      >
        {session ? (
          <Stack.Screen
            name="Feed"
            options={{
              title: "Friends' Catches",
              headerRight: () => (
                <TouchableOpacity onPress={() => supabase.auth.signOut()}>
                  <Text style={{ color: '#fff', fontSize: 16 }}>Log out</Text>
                </TouchableOpacity>
              ),
            }}
          >
            {() => <FeedScreen email={session.user.email ?? ''} />}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}