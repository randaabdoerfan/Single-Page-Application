import React, { useState } from 'react'
import { Button, Card, ListGroup } from 'react-bootstrap'
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import DoNotDisturbOnIcon from '@mui/icons-material/DoNotDisturbOn';
import AndroidRoundedIcon from '@mui/icons-material/AndroidRounded';
function Counter() {
  const [counter, setCount] = useState(0);
  localStorage.setItem("counter", counter)


  const Increment = () => {
    setCount(counter + 1)
    localStorage.setItem("counter", counter)


  }
  const Decrement = () => {
    if (count <= 0) {
      setCount(0)
      localStorage.setItem("counter", counter)
    } else {
      setCount(counter - 1)
      localStorage.setItem("counter", counter)
    }


  }
  const Reset = () => {
    setCount(0)
    localStorage.setItem("counter", counter)

  }
  let count = localStorage.getItem("counter")
  return (
    <>
      <div className="d-flex justify-content-center align-items-ceter">
        <Card style={{ width: '18rem' }} className='w-25 m-5 border shadow p-4 rounded'>
          <Card.Body>
            <Card.Title><h1><AndroidRoundedIcon style={{fontSize:'40px'}} /> 𝙘𝙤𝙪𝙣𝙩𝙚𝙧</h1></Card.Title>
            <Card.Text><h2>{count}</h2></Card.Text>
            <ListGroup className="list-group-flush">
              <ListGroup.Item className='d-flex justify-content-between align-items-center'>
                <Button onClick={Increment} variant="success"><AddCircleIcon /></Button>
                <Button onClick={Decrement} variant="danger"><DoNotDisturbOnIcon /></Button>
              </ListGroup.Item>

              <ListGroup.Item>
                <Button onClick={Reset} variant="primary"><RestartAltIcon /></Button>
              </ListGroup.Item>
            </ListGroup>





          </Card.Body>

        </Card>
      </div>
    </>
  )
}

export default Counter