import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    products: null,
    total: 0,
}

export const getAllProductsAsync = createAsyncThunk(
    "products/getAllProductsAsync",
    async (arg) => {
        try {
            const response = await axios('https://dummyjson.com/products');
            return response.data.products;
        } catch (error) {
            throw error;
        }
    }
)

export const getLimitedProductsAsync = createAsyncThunk(
    "products/getLimitedProductsAsync",
    async (arg) => {
        const { limit, skipItems } = arg;
        try {
            const response = await axios(`https://dummyjson.com/products?limit=${limit}&skip=${skipItems}&select=title,price`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
)

export const deleteProductAsync = createAsyncThunk(
    "products/deleteProductAsync",
    async (arg) => {
        const { id, products } = arg
        const newProducts = products.filter((product) => product.id != id);

        try {
            const response = await axios("https://dummyjson.com/products/1");
            // return response.data.product;
            return newProducts;
        }
        catch (error) {
            throw error;
        }
    }
)

export const editProductAsync = createAsyncThunk(
    "products/editProductAsync",
    async (arg) => {
        const { editProduct, products } = arg
        const newProducts = products.map((product) => product.id !== editProduct.id ? product : editProduct);
        console.log(newProducts);
        try {
            const response = await axios('https://dummyjson.com/products/1', {
                method: 'PUT', /* or PATCH */
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editProduct)
            })
            console.log(response);
            return newProducts;
                
        } catch (error) {
            throw error;
            console.log(error);
        }
    }
)

const productsSlice = createSlice({
    name: "products",
    initialState: initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(getAllProductsAsync.fulfilled, (state, action) => {
            state.products = action.payload;
            console.log("produts", state.products);
        }).addCase(getLimitedProductsAsync.fulfilled, (state, action) => {
            state.products = action.payload.products;
            state.total = action.payload.total;

            console.log("Limited Produts", state.products);
        }).addCase(deleteProductAsync.fulfilled, (state, action) => {
            state.products = action.payload;
            console.log("After Deletion", state.products);
        }).addCase(editProductAsync.fulfilled, (state, action)=>{
            state.products = action.payload;
            console.log("After Edit", state.products);
        })
    }
})

export const productsReducer = productsSlice.reducer;
export const productsActions = productsSlice.actions;

export const productsSelector = (state) => state.productsReducer.products;
export const totalCountSelector = (state) => state.productsReducer.total;

