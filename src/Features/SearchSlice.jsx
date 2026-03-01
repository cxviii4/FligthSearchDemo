

import React, { Children } from 'react'
import {createSlice} from '@reduxjs/toolkit'

const SearchSlice=createSlice({
    name:'search',
    initialState:{
        params:{},
        result:[],
        status:'idle',
        error:null,
        isSearched:false
    },
    reducers:{
        beginsearch:(state,action)=>{
            const {MyOrigin,Mydestinaton,Mydeparture,Myadults,Mychildren,Myinfants}=action.payload;
            state.params={
                origin:MyOrigin,
                destination:Mydestinaton,
                departure:Mydeparture,
                adults:Myadults,
                children:Mychildren,
                infants:Myinfants
            }
            // state.status='loading'
        },
        searchSuccess:(state,action)=>{
            state.result=action.payload;
            state.status="success"
            state.isSearched=true
        },
        searchFails:(state,action)=>{
            state.result=action.payload;
            state.status="fail",
            state.isSearched=true
        },
        setLoading:(state,action)=>{
            state.status=action.payload
        }
    }
})

export const {beginsearch,searchSuccess,searchFails,setLoading}=SearchSlice.actions;
export default SearchSlice.reducer;
