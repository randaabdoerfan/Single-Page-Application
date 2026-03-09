import React from 'react'
import { ListGroup } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FavoriteIcon from '@mui/icons-material/Favorite';
function Contact() {
  return (
    <ListGroup as="ul">
      <ListGroup.Item as="li" active>
        Links on Soical Media
      </ListGroup.Item>
      <ListGroup.Item as="li"><Link><InstagramIcon/> Instagram</Link></ListGroup.Item>
      <ListGroup.Item as="li">
        <Link><FacebookIcon/> Facebook</Link>
      </ListGroup.Item>
      <ListGroup.Item as="li"><Link><FavoriteIcon/>Tiktok</Link></ListGroup.Item>
      <ListGroup.Item as="li"><Link><LocationOnIcon/> LocationOn</Link></ListGroup.Item>
    </ListGroup>
  )
}

export default Contact