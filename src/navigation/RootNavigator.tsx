import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES, SCREEN_TITLES } from '@/navigation/routes';
import type { RootStackParamList } from '@/navigation/routes';
import { PostsScreen } from '@/features/posts/ui/PostsScreen';
import { DetailsScreen } from '@/features/posts/ui/DetailsScreen';
import { colors } from '@/shared/theme/colors';
import { typography } from '@/shared/theme/typography';

const Stack = createNativeStackNavigator<RootStackParamList>();

const styles = StyleSheet.create({
  headerTitle: {
    ...typography.header,
    color: colors.title,
  },
  headerBackTitle: {
    ...typography.headerBack,
  },
});

export const RootNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator
      screenOptions={{
        headerTitleStyle: styles.headerTitle,
        headerBackTitleStyle: styles.headerBackTitle,
        headerTitleAlign: 'center',
      }}>
      <Stack.Screen
        name={ROUTES.POSTS}
        component={PostsScreen}
        options={{ title: SCREEN_TITLES.POSTS }}
      />
      <Stack.Screen
        name={ROUTES.DETAILS}
        component={DetailsScreen}
        options={{
          title: SCREEN_TITLES.DETAILS,
          headerBackTitle: SCREEN_TITLES.POSTS,
        }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);
