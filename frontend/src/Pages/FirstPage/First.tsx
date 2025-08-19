import { Outlet } from 'react-router-dom'
import Header from '../../components/Header/Header'

function First() {
  return (
    <>
    <Header/>
    <Outlet/>
    {/* <Footer/> */}
    </>
  )
}

export default First