import ContactForm from './Components/ContactForm/ContactForm.jsx';
import Navigation from './Components/Navigation/Navigation.jsx' ;
import ContactHeader from './Components/ContactHeader/ContactHeader.jsx';
import './App.css'

function App() {

  return (
    <div>
      <Navigation />
      <main className='main_container'>
        <ContactHeader />
        <ContactForm />
      </main>
    </div>
  )
}

export default App
