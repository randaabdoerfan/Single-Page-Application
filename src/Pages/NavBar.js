import React from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import { useNavigate } from 'react-router-dom';
function NavBar() {
    const navigate = useNavigate()
    return (
        <>



            <Navbar bg="dark" data-bs-theme="dark">
                <Container>
                    <Navbar.Brand href="/"><LocalGroceryStoreIcon/> E-commerce</Navbar.Brand>
                    <Nav className="me-auto">
                        <Nav.Link href="/home">Home</Nav.Link>
                        <Nav.Link href="/about">About</Nav.Link>
                        <Nav.Link href="/contact">Contact</Nav.Link>
                    </Nav>
                    <div className="d-flex justify-content-end">
                        <Button onClick={()=>{navigate('/register')}} className='me-3' variant='primary'>Register</Button>
                        <Button onClick={()=>{navigate('/counter')}} variant='success'>Counter</Button>
                    </div>
                </Container>
            </Navbar>



        </>
    )
}

export default NavBar