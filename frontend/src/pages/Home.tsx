import { useState, useEffect } from "react"
import api from "../api"
import Note from "../components/Note"
import "../styles/Home.css"
import Logout from "../components/Logout"


interface NoteType {
    id: number;
    title: string;
    content: string;
}

interface User {
    username: string;
}

function Home(){
    const [notes, setNotes] = useState<NoteType[]>([]);
    const [content, setContent] = useState("");
    const [title, setTitle] = useState("");
    const [user, setUser] = useState<User | null>(null);


    useEffect(() => {
        getNotes();
        getUsername();
    }, []);
    
    
    const getUsername = async() => {
        try {
        const res = await api.get("/api/user/");
        setUser(res.data);
        console.log(res.data);
        } catch (err) {
        console.error("Failed to load user:", err);
        }
    };

    const getNotes = () => {
        api
            .get("/api/notes/")
            .then((res) => res.data)
            .then((data) => {setNotes(data); console.log(data)})
            .catch((err) => alert(err));
    };


    const deleteNote = (id:any) => {
        api
            .delete(`/api/notes/delete/${id}/`)
            .then((res) => {
                    if (res.status === 204) alert("Note deleted!");
                    else alert("Failed to delete note");
                    getNotes();
            })
            .catch((error) => alert(error));
    }
        
    const createNote = (e:any) =>{
        e.preventDefault();
        api
            .post("/api/notes/", {content, title})
            .then((res) => {
                if (res.status === 201) alert("Note created!");
                else alert("Failed to make note.");
                getNotes();
            })
            .catch((err) => alert(err));
        
    }


    
    return (
    <div>
        <div>
            <h2>Notes</h2>
            {notes.map((note) => (
                <Note note={note} onDelete={deleteNote} key={note.id}/>
            ))}
        </div>
        <h2>
            Create a Note for {user ? user.username : "User"}
        </h2>
        <form onSubmit={createNote}>
            <label htmlFor="title">Title:</label>
            <br/>
            <input 
                type="text" 
                id="title" 
                name="title" 
                required 
                onChange={(e) => setTitle(e.target.value)}
                value={title}
            />
            <label htmlFor="content">Content:</label>
            <br/>
            <textarea 
                id="content"
                name="content"
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
            ></textarea>
            <br/>
            <input type="submit" value="Submit"></input>
        </form>
        <div>
            <Logout method="logout"/>
        </div>
    </div>
    );
}

export default Home
