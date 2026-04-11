import { useContext } from "react"
import { Context } from "../Contexts/Context"


export const Form = ({addConact}) => {
    const context = useContext(Context)
    console.log(context)
    return (
            <form action="" onSubmit={addConact}>
            <h1>Add Contact</h1>
            <h3>Name</h3>
            <input
                type="text"
                name="name"
                title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
                required
            />
            <h3>Number</h3>
            <input
                type="tel"
                name="number"
                title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
                required
            />

            <button type="submit">Add Contact</button>
            </form>
    )
}