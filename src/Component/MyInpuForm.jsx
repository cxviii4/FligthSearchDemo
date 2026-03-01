

import React, { useEffect, useState } from 'react'
import {Row,Col,FormControl,Button, Form} from 'react-bootstrap'
import { CustomLevel, SearchButton } from '../Style/CustomStyle';
import DatePicker from "react-datepicker";
import { toast } from 'react-toastify';
import "react-datepicker/dist/react-datepicker.css";
import { useDispatch, useSelector } from 'react-redux';
import { beginsearch,setLoading } from '../Features/SearchSlice';
import FlightCard from './FlightCard';
import {InfinitySpin} from 'react-loader-spinner'
// import {useErrorHandler} from 'react-error-boundary'
import {Navigate, useNavigate} from 'react-router-dom'
function MyInpuForm() {
    const [origin, setOrigin] = useState("");
    const [destination, setDestination] = useState("");
    const [departureDate, setDepartureDate] = useState("");
    const [adults, setAdults] = useState(0);
    const [children, setChildren] = useState(0);
    const [infants, setInfants] = useState(0);
    const dispatch=useDispatch();
    const {status,isSearched}=useSelector((item)=>item.search)
    // const handlerError=useErrorHandler();
    // const navigate=useNavigate();
    const validateinput=(inpObj)=>{
        let myflag;
        if((inpObj.MyOrigin==="" || inpObj.Mydestinaton==="")){
            myflag=false;
            toast.warn("Either source or destination is empty!",{autoClose:2000})
        }
        else if(inpObj.MyOrigin===inpObj.Mydestinaton){
            myflag=false;
            toast.warn("Source or destination cannot be same!",{autoClose:2000})
        }
        else if(inpObj.Mydeparture===""){
            myflag=false;
            toast.warn("Date is empty!",{autoClose:2000})
        }
        else if(inpObj.Myadults<1 && (inpObj.Mychildren>=0 || inpObj.Myinfants>=0)){
            myflag=false;
            toast.warn("Minimum 1 adult is required!",{autoClose:2000})
        }
        else{
            myflag=true;
        }
        return myflag;
    }

    const handleDate=(e)=>{
        setDepartureDate((e.toLocaleString()).split(',')[0]);
    }
    const handleSearch=()=>{
        const inpObj={
            MyOrigin:origin,
            Mydestinaton:destination,
            Mydeparture:departureDate,
            Myadults:adults,
            Mychildren:children,
            Myinfants:infants,
        }
        let inpflag=validateinput(inpObj)
        if(inpflag){
            dispatch(setLoading("loading"))
            setTimeout(()=>{
                dispatch(beginsearch(inpObj))
            },2000)
        }

    }
    const reset=()=>{
        window.location.reload();
    }
  return (
    <>
    {console.log(departureDate)}
        <div className='myinputform mt-4'>
      <div className="p-3">
        <Row>
            <Col xxl={6} xl={6} md={6} sm={6}>
                <CustomLevel>🔍 MyOne way search flight</CustomLevel>
            </Col>
            {
                isSearched===true &&
                <Col xxl={6} xl={6} md={6} sm={6}>
                    <Button variant='danger' style={{float:'right'}} onClick={reset}>Clear filter</Button>
                </Col>
            }
        </Row>
        <br/>
        <Row className='mb-3'>
            <Col xxl={6} xl={6} md={6} sm={12}>
                <CustomLevel>From</CustomLevel>
                <FormControl type='text' className='myfont' placeholder='Enter source..' value={origin} onChange={(e)=>setOrigin(e.target.value)}/>
            </Col>
            <Col xxl={6} xl={6} md={6} sm={12}>
                <CustomLevel>To</CustomLevel>
                <FormControl type='text' className='myfont' placeholder='Enter destination..' value={destination} onChange={(e)=>setDestination(e.target.value)}/>
            </Col>
        </Row>
        <Row className='mb-3'>
            <Col xxl={6} xl={6} md={6} sm={12}>
                <CustomLevel>Departure date</CustomLevel>
                <br/>
                <DatePicker selected={departureDate} onChange={handleDate} className='date-picker-input' />      
            </Col>
            <Col xxl={6} xl={6} md={6} sm={12}>
                <CustomLevel>Adults</CustomLevel>
                <FormControl type='number' value={adults} onChange={(e)=>setAdults(parseInt(e.target.value))}/>
            </Col>
        </Row>
        <Row className='mb-3'>
            <Col xxl={6} xl={6} md={6} sm={12}>
                <CustomLevel>Children</CustomLevel>
                <FormControl type='number' value={children} onChange={(e)=>setChildren(parseInt(e.target.value))}/>
            </Col>
            <Col xxl={6} xl={6} md={6} sm={12}>
                <CustomLevel>Infants</CustomLevel>
                <FormControl type='number' value={infants} onChange={(e)=>setInfants(parseInt(e.target.value))}/>
            </Col>
        </Row>
        <Row>
            <Col xxl={12} xl={12} md={12} sm={12}>
                <SearchButton onClick={handleSearch}>
                    Begin search
                </SearchButton>
            </Col>
        </Row>
    </div>


    </div>

    {
        status ==="loading" && 
        <div className='loadingposition'>
            <InfinitySpin width="200"color="#ffc107"/>
        </div>
    }
    
   {
        status ==="success" && 
        <div className='searchdetails mt-2'>
            <FlightCard/>
        </div>
    }
    {
        status ==="fail" && 
        <div className='searchfail'>
            <center>
                <strong style={{color:"gray"}}>No data found</strong>
            </center>
        </div>
    }
    </>
 
  )
}

export default MyInpuForm
