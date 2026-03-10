import { useGetUsersQuery } from '../services/UserApi';

function Users() {
  const { data, error, isLoading } = useGetUsersQuery();
  
  if (isLoading) return <h3>Loading...</h3>;
  if (error) return <h3>Error occurred</h3>;

  return (
   <div className='flex flex-col gap-6 min-h-screen items-center justify-center'>
    <div>
    <input className='border border-gray-400 rounded-2xl p-3' placeholder='Enter Your Details'/> <button className='border rounded-2xl p-2 w-30'>Add</button>
    </div>
     <ul className='flex flex-col gap-5 items-start'>
      {data.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
   </div>
  );
}

export default Users;
