import {
    View,
    Text,
    ScrollView,
    Image,
    StyleSheet,
    TouchableOpacity,
  } from "react-native";
  import React from "react";
  import { useNavigation, useRoute } from "@react-navigation/native";
  import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from "react-native-responsive-screen";
  import { useDispatch, useSelector } from "react-redux";
  import { toggleFavorite } from "../redux/favoritesSlice";
  
  export default function CustomRecipesScreen() {
    const navigation = useNavigation();
    const dispatch = useDispatch();
  
    const route = useRoute();
    const { recipe } = route.params || {}; // Pass the  object as a parameter
    console.log('recipe',recipe);
    
    const favoriteRecipe = useSelector(
      (state) => state.favorites.favoriterecipes
    );
    console.log('favoriteRecipe from custom',favoriteRecipe);
    
    if (!recipe) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>No Recipe Details Available</Text>
        </View>
      );
    }
  
    const isFavourite = favoriteRecipe.some(
      (fav) => fav.idFood === recipe.idFood
    );

    const toLines = (text) =>
      (text || "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
    const ingredientLines = toLines(recipe.ingredients);
    const instructionLines = toLines(recipe.instructions);

    const handleToggleFavorite = () => {
      dispatch(toggleFavorite(recipe)); // Adjust the action to handle recipe
    };
  
    return (
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent} testID="scrollContent"
      >
        {/* Recipe Image */}
        <View style={styles.imageContainer} testID="imageContainer">
        {recipe.image ? (
            <Image
              source={{ uri: recipe.image }}
              style={[styles.recipeImage, { height: hp(35) }]}
            />
          ) : null}
        </View>
        <View
          style={styles.topButtonsContainer} testID="topButtonsContainer"
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text>GoBack</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleToggleFavorite}
            style={styles.favoriteButton}
          >
            <Text>{isFavourite ? "\u2665" : "\u2661"}</Text>
          </TouchableOpacity>
        </View>
  
        {/* Recipe Details */}
        <View style={styles.contentContainer} testID="contentContainer">
        <Text style={styles.recipeTitle}>{recipe.title}</Text>
  <View style={styles.sectionContainer}>
    <Text style={styles.sectionTitle}>Content</Text>
    <Text style={styles.contentText}>{recipe.description}</Text>
  </View>
  {ingredientLines.length > 0 && (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Ingredients</Text>
      {ingredientLines.map((line, i) => (
        <Text key={i} style={styles.contentText}>{"\u2022 "}{line}</Text>
      ))}
    </View>
  )}
  {instructionLines.length > 0 && (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Instructions</Text>
      {instructionLines.map((line, i) => (
        <Text key={i} style={styles.contentText}>{`${i + 1}. ${line}`}</Text>
      ))}
    </View>
  )}
        </View>
      </ScrollView>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      backgroundColor: "white",
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 30,
    },
    imageContainer: {
      flexDirection: "row",
      justifyContent: "center",
    },
    recipeImage: {
      width: wp(98),
      height: hp(50),
      borderRadius: 35,
      borderBottomLeftRadius: 40,
      borderBottomRightRadius: 40,
      marginTop: 4,
    },
    contentContainer: {
      paddingHorizontal: wp(4),
      paddingTop: hp(4),
    },
    recipeTitle: {
      fontSize: hp(3),
      fontWeight: "bold",
      color: "#4B5563",
      marginBottom: hp(2),
    },
    sectionContainer: {
      marginBottom: hp(2),
    },
    sectionTitle: {
      fontSize: hp(2.5),
      fontWeight: "bold",
      color: "#4B5563",
      marginBottom: hp(1),
    },
    topButtonsContainer: {
      width: "100%",
      position: "absolute",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: hp(4),
    },
    backButton: {
      padding: 8,
      borderRadius: 50,
      marginLeft: wp(5),
      backgroundColor: "white",
    },
    favoriteButton: {
      padding: 8,
      borderRadius: 50,
      marginRight: wp(5),
      backgroundColor: "white",
    },
    contentText: {
      fontSize: hp(1.8),
      lineHeight: hp(2.8),
      color: "#4B5563",
    },
  });
  