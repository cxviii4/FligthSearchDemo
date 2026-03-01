
import {configureStore} from '@reduxjs/toolkit'
import SearchSlice from './Features/SearchSlice'
import createSagaMiddleware from 'redux-saga'
import { watchSearch } from './Api/SearchSaga';

const sagaMiddleware=createSagaMiddleware();
const store=configureStore({
    reducer:{
        search:SearchSlice
    },
    middleware:(myDefaultMiddleware)=>myDefaultMiddleware({thunk:false}).concat(sagaMiddleware)
});
sagaMiddleware.run(watchSearch)

export default store;