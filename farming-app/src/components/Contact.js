import React from 'react'

import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Style.css'



const Contact = () => {

  return (
    <div>
      
    
    <h1>For contacting us</h1>
    <p>While contacting our group will gives your full supporting.</p>
      <Card className='Cardstyle'
      >
      
      <Card.Title>Fill this let us help you</Card.Title>
    
    <form>
      <fieldset>
        <div>
      <label for=" name">Enter name</label>
      <input  type='text' id='name' name='name' style={{textAlign:'center'}} placeholder='Enter your name'></input>
    </div>
   
    
       <div>
    <label for=" name"> Enter Email</label>
    <input  type='text' id='name' name='name' style={{textAlign:'center'}} placeholder='@gmail.com'></input>
  </div>
  <div>
    <label for=" no">Enter Number</label>
    <input  type='tel' id='name' name='name' style={{textAlign:'center'}} placeholder='0000000000'></input>
  </div>
  <div>
    <label for=" name"> Enter Address</label>
    <input  type='text' id='name' name='name' style={{textAlign:'center'}} placeholder='Address'></input>
   </div>
   <div>
      <label for='country'>country</label>
      <select style={{textAlign:'center'}} id="country" name="country">
      <option value='Tamil Nadu'>Tamil Nadu</option>
      <option value='Kerala'>Kerala</option>
      <option value='Karnadaka'>Karnadaka</option>
      <option value='Andhra'>Andhra</option>
      <option value='Delhi'>Delhi</option>
      <option value='Madhya Pradesh'>Madhya Pradesh</option>
      <option value='Others'>Others</option>
      </select>
      </div>
      </fieldset>
      <br></br>
      <button>Submit</button>
      </form>
      </Card>
      <p>We’re passionate about transforming agriculture through sustainable hydroponics. Whether you're a curious grower, a potential partner, or someone looking to bring fresh, soil-free produce to your community, we’d love to hear from you. Reach out to us with your questions, ideas, or collaboration proposals—we’re here to support your journey into clean, efficient, and future-ready farming. Let’s cultivate innovation together.</p>
    </div>
  )
}

export default Contact
