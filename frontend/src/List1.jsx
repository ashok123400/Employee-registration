import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Space } from 'antd';
import Modal from 'antd/es/modal/Modal';
import Search from './components/Search';
import axios from 'axios';
import dayjs from 'dayjs'

const List1 = ({userdetail}) => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [detail, setdetail] = useState(false);
  const [handle,sethandle] = useState([])
  const [searchs,setsearchs] =useState('')

  useEffect(() => {
    console.log("list 1")
    console.log(`${import.meta.env.VITE_API_URL}`)
    if(userdetail && userdetail.length > 0 ){
      console.log("list 2")
      setUsers(userdetail)
    }
  }, [userdetail]);

  const toggledetails = (user) =>{
    setdetail(true)
    sethandle(user)
  }

  const cancle = () =>{
    setdetail(false)
    sethandle(null)
  }

  const handleEdit = (id) => {
    navigate(`/register/${id}`);
  };

  const handleDelete =async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;
    try{
    await axios.delete(`${import.meta.env.VITE_API_URL}/users/${id}`);
    setUsers(users.filter((user) => user.id !== id))
    }
    catch{
      console.error("Delete failed:", error);
    }
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
    },
    {
      title: 'Dept',
      dataIndex: 'dept',
      key: 'dept',
    },
    {
      title: 'Exp',
      dataIndex: 'exp',
      key: 'exp',
    },
    {
      title: 'Edit',
      key: 'edit',
      render: (_, record) => (
        <Space direction="vertical">
          <button className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-700" onClick={() => handleEdit(record.id)}>
            Edit
          </button>
        </Space>
      ),
    },

      {
      title: 'Delete',
      key: 'delete',
      render: (_, record) => (
        <Space direction="vertical">
         <button className="bg-red-400 text-white px-4 py-2 rounded hover:bg-red-700" onClick={() => handleDelete(record.id)}>
            Delete
          </button>
          </Space>
        ),
    },

      {
      title: 'Details',
      key: 'details',
      render: (_, record ) => (
        <Space direction="vertical">
      <button className="bg-green-400 text-white px-4 py-2 rounded hover:bg-green-700" onClick={() => toggledetails(record)} > More Details </button>
        </Space>
        ),
    },
  ];

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">Registered Users</h2>
      <Search searchs={searchs} setsearchs={setsearchs} />
      <Table
        dataSource={users.filter((user) => user.dept.includes(searchs)).map((user, index) => ({ ...user, key: index }))}
        columns={columns}
        pagination={false}
      />
      <div className="flex justify-center">
      <Button className='bg-violet-500 text-center text-white ' onClick={() => {navigate('/register')}}>ADD</Button>
      </div>
      <Modal
        open={detail}
        onCancel={cancle}
        footer={null}
        title=""
        
      >
        {handle && (
          <div>
            <h1 className='text-center text-red-500 text-xl'><strong>User Details</strong></h1>
            <p><strong>Name:</strong> {handle.name}</p>
            <p><strong>DOB:</strong> {dayjs(handle.dob).format('YYYY-MM-DD')}</p>
            <p><strong>Email:</strong> {handle.email}</p>
            <p><strong>Password:</strong> {handle.password}</p>
            <p><strong>Phone no:</strong> {handle.phone}</p>
            <p><strong>Gender:</strong> {handle.gender}</p>
            <p><strong>Role:</strong> {handle.role}</p>
            <p><strong>Department:</strong> {handle.dept}</p>
            <p><strong>Experience:</strong> {handle.exp}</p>
            <p><strong>Address:</strong> {handle.address}</p>
          </div>
        )}
      </Modal>
    </div>

    
  );
};

export default List1;
