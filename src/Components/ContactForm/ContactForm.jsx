import Button from '../Button/Button';
import styles from './ContactForm.module.css';
import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import {HiMail} from "react-icons/hi";
import { useState } from 'react';
function ContactForm() {

    const [name, setName] = useState("Ali");
    const [email, setEmail] = useState("ali@example.com");
    const [text, setText] = useState("Hello, I have a question.");

    const handleCallSubmit = (e) => {
          e.preventDefault();
          alert("Calling support...");
        
    }

    const handleChatSubmit = (e) => {
          e.preventDefault();
          alert("Sending message...");
        
    }
     const handleEmailSubmit = (e) => {
          e.preventDefault();
          alert("Sending email...");
        
    }

     const handleOnSubmit = (e) => {
          e.preventDefault();
          //alert("Form submitted...");
          //console.log(e);
          //console.log("name:", e.target[0].value);
          //console.log("email:", e.target[1].value);
          //console.log("text:", e.target[2].value);

            setName(e.target[0].value);
            setEmail(e.target[1].value);
            setText(e.target[2].value);
        
    }
    return (
        <section className={styles.container}>
           <div className={styles.contact_form}>
            <div className={styles.top_btn}> 
            <Button
            onClick={handleChatSubmit} 
            text="VIA SUPPORT CHAT"
            icon={<MdMessage fontSize="24px"/>}
            />

            <Button 
            onClick={handleCallSubmit}
            text="VIA PHONE"
            icon={<FaPhoneAlt fontSize="24px"/>}
            />
            </div>
            <Button
            onClick={handleEmailSubmit} 
            isOutline={true}
            text="VIA EMAIL FORM"
            icon={<HiMail fontSize="24px"/>}
            />

            <form onSubmit={handleOnSubmit}>

               <div className={styles.form_control}>
                 <label htmlFor='name'>Name</label>
                <input type='text' name='name'/>  
                </div>   

               <div className={styles.form_control}>
                 <label htmlFor='email'>E-Mail</label>
                <input type='email' name='email'/>  
                </div> 

                 <div className={styles.form_control}>
                 <label htmlFor='text'>TEXT</label>
                <textarea name='text' rows="8"/>  
                </div> 
                <div style={{display:"flex", justifyContent:"flex-end"}}>
                <Button text="Submit"/>
                </div>

                <div>{name + " " + email + " " + text}</div>
            </form>
           </div>
           <div className={styles.contact_image}>
            <img src='/Images/service.svg' alt='contact-image'/>  
           </div>
        </section>
    );
}
export default ContactForm;