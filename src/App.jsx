
import './App.css'
import MyNavbar from './Component/MyNavbar'
import MyInpuForm from './Component/MyInpuForm'
import { ToastContainer, toast } from 'react-toastify';
import {ErrorBoundary} from 'react-error-boundary'
import ErrorCatch from './Component/ErrorCatch'

function App() {

  return (
    <>
      <ErrorBoundary FallbackComponent={ErrorCatch} onReset={()=>window.location.reload()}>
        <MyNavbar/>
        <ToastContainer position='top-center'/>
        <MyInpuForm/>
      </ErrorBoundary>
      
    </>
  )
}

export default App
