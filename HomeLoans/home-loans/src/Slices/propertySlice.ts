import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";
import toast from "react-hot-toast";
import propertyData from "../data/properties.json";

// Generic property type
export interface Property {
  id?: string;
  title: string;
  location: string;
  price: number ;
  imageUrl?: string;
  description?: string;
  addedBy?: number;
  [key: string]: any; // dynamic fields like bhkType, areaSqFt, floor, etc.
}


export interface Category {
  category: string;
  items: Property[];
}


interface PropertyState {
  categories: Category[];
}


const initialState: PropertyState = {
  categories: propertyData.categories,
};

const propertySlice = createSlice({
  name: "property",
  initialState,
  reducers: {
   
    getAllCategories(state) {
      return state;
    },

   addProperty(
  state,
  action: PayloadAction<{ category: string; propertyData: Omit<Property, "id"> }>
) {
  const { category, propertyData } = action.payload;

  
  const newProperty: Property = {
    id: uuidv4(),
    title: propertyData.title,
    location: propertyData.location,
    price: propertyData.price,
    ...propertyData, 
  };

  const targetCategory = state.categories.find((cat) => cat.category === category);

  if (targetCategory) {
    targetCategory.items.push(newProperty);
    toast.success(`${category} property added successfully`);
  } else {
    state.categories.push({ category, items: [newProperty] });
    toast.success(`New category '${category}' created and property added`);
  }
},


    
    updateProperty(
      state,
      action: PayloadAction<{
        category: string;
        id: string;
        updatedData: Partial<Omit<Property, "id">>;
      }>
    ) {
      const { category, id, updatedData } = action.payload;
      const targetCategory = state.categories.find((cat) => cat.category === category);

      if (!targetCategory) {
        toast.error(`Category '${category}' not found`);
        return;
      }

      const index = targetCategory.items.findIndex((item) => item.id === id);
      if (index === -1) {
        toast.error(`Property not found in ${category}`);
        return;
      }

      targetCategory.items[index] = {
        ...targetCategory.items[index],
        ...updatedData,
      };
      toast.success(`${category} property updated`);
    },

   
    deleteProperty(
      state,
      action: PayloadAction<{ category: string; id: string }>
    ) {
      const { category, id } = action.payload;
      const targetCategory = state.categories.find((cat) => cat.category === category);

      if (!targetCategory) {
        toast.error(`Category '${category}' not found`);
        return;
      }

      const beforeCount = targetCategory.items.length;
      targetCategory.items = targetCategory.items.filter((item) => item.id !== id);
      const afterCount = targetCategory.items.length;

      if (afterCount < beforeCount) {
        toast.success(`${category} property deleted`);
      } else {
        toast.error(`Property not found in ${category}`);
      }
    },

    deleteCategory(state, action: PayloadAction<string>) {
      const beforeCount = state.categories.length;
      state.categories = state.categories.filter(
        (cat) => cat.category !== action.payload
      );
      if (state.categories.length < beforeCount) {
        toast.success(`Category '${action.payload}' deleted`);
      } else {
        toast.error(`Category '${action.payload}' not found`);
      }
    },
  },
});

export const {
  getAllCategories,
  addProperty,
  updateProperty,
  deleteProperty,
  deleteCategory,
} = propertySlice.actions;

export default propertySlice.reducer;
