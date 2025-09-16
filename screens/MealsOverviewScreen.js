import { useRoute } from "@react-navigation/native";
import { useLayoutEffect } from "react";

import { MEALS, CATEGORIES } from "../data/dummy-data";
import MealsList from "../components/MealsList/MealsList";

// navigation prop is automatically passed to every screen component by react navigation
// route prop is automatically passed to every screen component by react navigation
function MealsOverviewScreen({ navigation, route }) {
  const { categoryId } = route.params;

  // other way to get route
  const route2 = useRoute();
  route2.params;

  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.includes(categoryId);
  });

  // useEffect() is used after the component is rendered
  // useLayoutEffect() is used before the component is rendered or during the rendering phase

  // set the title of the screen dynamically
  // Bad Practice: we are causing a side effect in the component function body

  // navigation.setOptions({
  //   title: CATEGORIES.find((cat) => cat.id === categoryId).title,
  // });

  // because every time the component function is executed, the title is set again
  // which can lead to performance issues and unexpected behavior
  // Good Practice: use useLayoutEffect to avoid side effects in the component function body
  useLayoutEffect(() => {
    const categoryTitle = CATEGORIES.find((cat) => cat.id === categoryId).title;
    navigation.setOptions({
      title: categoryTitle,
    });
  }, [categoryId, navigation]);

  return <MealsList items={displayedMeals} />;
}

export default MealsOverviewScreen;
