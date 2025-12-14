import { useNavigate, useParams } from 'react-router-dom'
import './UserDetailPage.css'
import { useEffect, useState } from 'react'

interface UserDetail {
    id: number
    name: string
    username: string
    email: string
    phone: number
    website: string
};

const UserDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [users, setUsers] = useState<UserDetail>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    
    useEffect(() => {
        fetchUser();
    }, [id]);

    const fetchUser = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

            if (!response.ok) {
                throw new Error('Failed to fetch Users');
            }

            const data = await response.json();
            setUsers(data);
            console.log(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred')
        } finally {
            setLoading(false);
        }
    };


    return (
        <>
        <div className='detail'>
            {users && (
                <div className="card">
                    <p>Id: {users.id}</p>
                    <p>name: {users.name}</p>
                    <p>username: {users.username}</p>
                    <p>email: {users.email}</p>
                    <p>phone: {users.phone}</p>
                    <p>website: {users.website}</p>
                    <br />
                    <button className='back'>Back</button>
                </div>
            )}
        </div>
        </>
    )
};

export default UserDetailPage;