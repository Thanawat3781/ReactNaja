import { useEffect, useState } from 'react'
import './UserList.css'
import { useNavigate } from 'react-router-dom'

interface User {
    id: number
    name: string
    username: string
    email: string
    phone: number
    website: string
}

const UserList: React.FC = () => {
    const [users,setUsers] = useState<User[]>([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleUserClick = (userId: number) =>{
        navigate(`/user/${userId}`);
    };

    useEffect(() => {
        fetchUser();
    },[]);

    const fetchUser  = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch('https://jsonplaceholder.typicode.com/users');

            if(!response.ok){
                throw new Error('Failed to fetch Users');
            }

            const data = await response.json();
            setUsers(data);
            console.log(data);
        }catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred')
        }finally{
            setLoading(false);
        }
    };


    return (
        <>
        {users.map((User,index) => (
        <div className="card" >
        <p>Id: {User.id}</p>
        <p>name: {User.name}</p>
        <p>username: {User.username}</p>
        <p>email: {User.email}</p>
        <p>phone: {User.phone}</p>
        <p>website: {User.website}</p>
        <br></br>
        <button className='del' onClick={() => handleUserClick(User.id)}>
        Detail
        </button>
        </div>
        ))}
        
        </>
    )

};

export default UserList;