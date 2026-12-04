import { View,Text,TextInput,TouchableOpacity,Image,StyleSheet,ScrollView,} from "react-native";
import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {widthPercentageToDP as wp,heightPercentageToDP as hp,} from "react-native-responsive-screen";

export default function RecipesFormScreen({ route, navigation }) {
  const { recipeToEdit, recipeIndex, onrecipeEdited } = route.params || {};
  const [title, setTitle] = useState(recipeToEdit ? recipeToEdit.title : "");
  const [image, setImage] = useState(recipeToEdit ? recipeToEdit.image : "");
  const [description, setDescription] = useState(
    recipeToEdit ? recipeToEdit.description : ""
  );
  const [ingredients, setIngredients] = useState(
    recipeToEdit && recipeToEdit.ingredients ? recipeToEdit.ingredients : ""
  );
  const [instructions, setInstructions] = useState(
    recipeToEdit && recipeToEdit.instructions ? recipeToEdit.instructions : ""
  );

  const saverecipe = async () => {
    const newrecipe = {
      idFood: recipeToEdit?.idFood || `custom-${Date.now()}`,
      isCustom: true,
      title,
      image,
      description,
      ingredients,
      instructions,
    };
    try {
      const existingRecipes = await AsyncStorage.getItem("customrecipes");
      const recipes = existingRecipes ? JSON.parse(existingRecipes) : [];

      if (recipeToEdit !== undefined) {
        recipes[recipeIndex] = newrecipe;
        await AsyncStorage.setItem("customrecipes", JSON.stringify(recipes));
        if (onrecipeEdited) onrecipeEdited();
      } else {
        recipes.push(newrecipe);
        await AsyncStorage.setItem("customrecipes", JSON.stringify(recipes));
      }
      navigation.goBack();
    } catch (error) {
      console.error("Error saving the recipe:", error);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: hp(4) }}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
      <Text style={styles.heading}>
        {recipeToEdit ? "Edit Recipe" : "Add New Recipe"}
      </Text>
      <TextInput
        placeholder="Recipe name"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Image URL"
        value={image}
        onChangeText={setImage}
        style={styles.input}
      />
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <Text style={styles.imagePlaceholder}>Upload Image URL</Text>
      )}
      <TextInput
        placeholder="Short description"
        value={description}
        onChangeText={setDescription}
        multiline={true}
        numberOfLines={3}
        style={[styles.input, { height: hp(10), textAlignVertical: "top" }]}
      />
      <TextInput
        placeholder={"Ingredients (one per line)\ne.g. 2 eggs\n200g flour"}
        value={ingredients}
        onChangeText={setIngredients}
        multiline={true}
        numberOfLines={5}
        style={[styles.input, { height: hp(15), textAlignVertical: "top" }]}
      />
      <TextInput
        placeholder={"Step-by-step instructions (one step per line)"}
        value={instructions}
        onChangeText={setInstructions}
        multiline={true}
        numberOfLines={6}
        style={[styles.input, { height: hp(20), textAlignVertical: "top" }]}
      />
      <TouchableOpacity onPress={saverecipe} style={styles.saveButton}>
        <Text style={styles.saveButtonText}>Save Recipe</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(4),
  },
  backButton: {
    alignSelf: "flex-start",
    backgroundColor: "#f0f0f0",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginTop: hp(2),
  },
  backButtonText: {
    fontWeight: "bold",
    color: "#333",
  },
  heading: {
    fontSize: hp(3),
    fontWeight: "bold",
    color: "#4B5563",
    marginTop: hp(2),
  },
  input: {
    marginTop: hp(2),
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 10,
    marginVertical: hp(1),
  },
  image: {
    width: 300,
    height:200,
    margin: wp(2),
  },
  imagePlaceholder: {
    height: hp(20),
    justifyContent: "center",
    alignItems: "center",
    marginVertical: hp(1),
    borderWidth: 1,
    borderColor: "#ddd",
    textAlign: "center",
    padding: wp(2),
  },
  saveButton: {
    backgroundColor: "#4F75FF",
    padding: 12,
    alignItems: "center",
    borderRadius: 5,
    marginTop: hp(2),
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
