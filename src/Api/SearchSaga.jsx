import {take,call,put,takeLatest} from 'redux-saga/effects'
import { beginsearch,searchSuccess,searchFails } from '../Features/SearchSlice';


function* handleSaga(action){
    try{
        const response=yield call(fetch,'/flights.json');
        const data= yield call([response,response.json]);
        const {MyOrigin,Mydestinaton,Mydeparture,Myadults,Mychildren,Myinfants}=action.payload;
        const filtereddata=data.flights.filter((items)=>{
            const tempdate=items.departureTime;
            const mydate=new Date(tempdate);
            const finaldate=`${mydate.getMonth()+1}/${mydate.getDate()}/${mydate.getFullYear()}`
            return items.origin.toLowerCase()===MyOrigin.toLowerCase() && items.destination.toLowerCase()===Mydestinaton.toLowerCase() && finaldate===Mydeparture
        })
        if(filtereddata.length>0){
            yield put(searchSuccess(filtereddata))
        }
        else{
            yield put(searchFails("Something is not right"))
        }
    }catch(error){
        yield put(searchFails("Something is not right"))
    }
}


export function* watchSearch(){
    yield takeLatest(beginsearch.type,handleSaga)
}