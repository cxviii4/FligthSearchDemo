import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import { useSelector } from "react-redux";
import { toast } from 'react-toastify';
import { CustomLevel } from "../Style/CustomStyle";


const FlightCard = React.memo(() => {
    const {result,status,error}=useSelector((item)=>item.search)
    const showtoast=()=>{
        toast.success("Result fetched",{autoClose:2000})
    }
  return (
    <div>
        {showtoast()}
        {
            Object.keys(result).length> 0 &&
            result.map((item,index)=>{
                const tempdepdate=item.departureTime
                const mydeptdate=new Date(tempdepdate);
                const finaldeptdate=`${mydeptdate.getMonth()+1}/${mydeptdate.getDay()}/${mydeptdate.getFullYear()}`
                const temparrdate=item.arrivalTime
                const myarrdate=new Date(temparrdate);
                const finalarrdate=`${myarrdate.getMonth()+1}/${myarrdate.getDay()}/${myarrdate.getFullYear()}`
                return(
                    <Card className="mb-3 shadow-sm">
                        <Card.Header style={{backgroundColor:'#dbd3bb'}}>
                            <Row>
                                <Col>
                                    <h5><b> {item.airline ? item.airline :'N/A'} </b></h5>
                                    <p>{item.origin ? item.origin : 'N/A'} → {item.destination ? item.destination: 'N/A'}</p>
                                </Col>
                                <Col className="text-end">
                                    <Row>
                                        <Col>
                                            <span><b>Departure: </b></span>
                                            <span>{item.departureTime ? finaldeptdate: 'N/A'}</span>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col>
                                            <span><b>Arrival: </b></span>
                                            <span>{item.arrivalTime ? finalarrdate: 'N/a'}</span>
                                        </Col>
                                    </Row>
                                    
                                    <Row>
                                        <Col>
                                            <span><b>Duration: </b></span>
                                            <span>{item.duration ? item.duration: 'N/a'}</span>
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                <Col>
                                    <h6><b>Fare Details</b></h6>
                                    <p>Base Price: {item.fare.basePrice? item.fare.basePrice: 'N/A'}</p>
                                    <p>Tax: {item.fare.tax ? item.fare.tax: 'N/A'}</p>
                                    <p><b>Total Price: {item.fare.totalPrice ?item.fare.totalPrice :'N/A'}</b></p>
                                </Col>
                                <Col className="text-end">
                                    <h6><b>Baggage Info</b></h6>
                                    <p>Cabin: {item.baggage.cabin ? item.baggage.cabin: 'N/A'}</p>
                                    <p>Check-in: {item.baggage.checkIn ? item.baggage.checkIn :'N/A'}</p>
                                    <p>Fare Type: {item.fareType? item.fareType :'N/A'}</p>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                )
            })

        }
        
    </div>


  );
});

export default FlightCard;
