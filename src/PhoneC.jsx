import { useState, useEffect, useCallback } from 'react';
import { nanoid } from 'nanoid'
import { Form } from './Components/Form';

export const Phone = () => {

    const [contacts, setContact] = useState([])

    const [filter, setFilter] = useState('')


    useEffect(() => {
        setFilter('')
        if (JSON.parse(localStorage.getItem('Contacts')) === null || undefined || JSON.parse(localStorage.getItem('Contacts')).length === 0) {
            localStorage.setItem('Contacts', JSON.stringify(contacts))
      } else {
            const lcContacts = JSON.parse(localStorage.getItem('Contacts'));
            setContact(lcContacts)
      }
    }, [])

    useEffect(() => {
        console.log(contacts);
        localStorage.setItem('Contacts', JSON.stringify(contacts));
    }, [contacts]);

    const deleteContact = (id) => {
        setContact(contacts.filter(contact => contact.id !== id))
    }

    const addConact = useCallback((e) => {

        e.preventDefault();
        let name = e.target.name.value;
        let number = e.target.number.value;
        if (!contacts.some(
        c => c.number === number
        )) {
        const newContact = {
            name: name,
            id: nanoid(),
            number: number
        }

        // this.state.contacts.push(newContact)
        // console.log(this.state)
        setContact(prev => [...prev, newContact]);
        // this.setState(prevState => ({
        //     contacts: [...prevState.contacts, newContact]
        // }));
        } else {
        alert(`You already have a contact with the number of ${number}!`)
        }

    }, []);
    

    const findContact = (e) => {
        e.preventDefault()
        if (e.target.value === '') {
            setFilter('')
        } else {
            setFilter(e.target.value)
            setContact(contacts.filter((contact) => contact.name.includes(filter)))
        }

        // this.setState({
        // contacts: this.state.contacts.filter((contact) => contact.name.includes(this.state.filter))
        // })
    }
    // const findContact = (e) => {
    //     setFilter(e.target.value);
    // };

    // const filteredContacts = contacts.filter(contact =>
    //     contact.name.toLowerCase().includes((filter || '').toLowerCase())
    // );

    return (
        <div className="Phone">

            <Form addConact={addConact}/>


            <form onChange={findContact}>
            <p>Find contacts by name</p>
            <input type="text" />
            </form>

            <div>
            <h2>Contacts</h2>
            <ul style={{ display: "flex", alignItems: "center", flexDirection: "column", justifyContent: "center" }}>
                {contacts.map(contact => {
                return <li style={{ display: "flex", alignItems: "center", gap: '20px' }}><p>{contact.name}: <span>{contact.number}</span></p><button onClick={() => deleteContact(contact.id)}>Delete</button></li>
                })}
            </ul>
            </div>

        </div>
    )
}