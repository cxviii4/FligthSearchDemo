
import React, { useState } from 'react'
import {Container, Nav, Navbar} from 'react-bootstrap'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { Link } from 'react-router-dom';
import { Modal } from "react-responsive-modal";
function MyNavbar() {
    const [showModal,setShowModal]=useState(false)
    const reset=()=>{
        window.location.reload();
    }
  return (
    <div className='mynavbar'>
        <Navbar expand="lg" bg="dark" fixed='top' variant='dark'>
            <Container fluid>
                <Navbar.Brand onClick={window.location.reload} style={{cursor:'pointer'}}>
                    <span className='myicon'>
                        <img src='take-off.png' height='30' width='30' onClick={reset}/>
                    </span>        
                    <span className='iconheading' onClick={reset}>
                        FlightSearch
                    </span>            
                </Navbar.Brand>

            </Container>
        </Navbar>


    </div>
  )
}

export default MyNavbar
