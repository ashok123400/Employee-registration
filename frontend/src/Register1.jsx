import React from 'react'
import { Button, Form, Input ,Select, Radio, InputNumber, DatePicker } from 'antd'
import { useParams, useSearchParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import axios from 'axios'
import dayjs from 'dayjs';


const Register1 = () => {
    const navigate=useNavigate()
    const [form]=Form.useForm()
    const {id} =useParams()

    const { TextArea } = Input;

    useEffect(() => {
        console.log("register 1")
        if(id)
        {
            axios.get(`${import.meta.env.VITE_API_URL}/users/${id}`).then(
                res => {
                    form.setFieldsValue({ ...res.data ,dob:dayjs(res.data.dob)})
                }
            ).catch((err) => {
                console.log("Fetch failed", err);
            });
        }
    },[id]);

    const register = async (values) => {
        console.log("register 2")
    try {
        const value={
            ...values,dob:values.dob.format("YYYY-MM-DD")
        }
    if (id) {
      await axios.put(`${import.meta.env.VITE_API_URL}/users/${id}`, values);
    } else {
      await axios.post(`${import.meta.env.VITE_API_URL}/users`, values);
    }
    navigate('/users');
  } catch (error) {
    console.error("Submit failed", error);
  }
};




  return (
     <div className=' flex items-center justify-center min-h-screen bg-gray-100'>
    <div className="border p-4 my-4 border-x-red-300 box-border w-[500px] bg-blue-300">
       <h1 className='font-bold text-red-500 text-center text-2xl'>REGISTRATION FORM</h1>
        <Form form={form} layout='vertical'  onFinish={register} className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
            <Form.Item name="name" label="Name" rules={[{ required:true }]} className="col-span-1" >
                <Input placeholder='enter your name'/>
            </Form.Item>

            <Form.Item name="dob" label="Dateof birth " rules={[{ required:true }]} className="col-span-1">
                <DatePicker format="YYYY-MM-DD" />

            </Form.Item>

            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]} >
                <Input placeholder="Enter your email" />
            </Form.Item>

            <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
                <Input placeholder="Enter your phone number" />
            </Form.Item>

            <Form.Item name="password" label="Password" rules={[{ required: true }]}>
                <Input.Password placeholder="Enter your password" />
            </Form.Item>

            <Form.Item name="gender" label="Gender" rules={[{ required: true }]}>
            <Select placeholder="Choose Your Gender">
                <Select.Option value="Male">Male</Select.Option>
                <Select.Option value="Female">Female</Select.Option>
                <Select.Option value="Other">Other</Select.Option>
            </Select>
            </Form.Item>

            <Form.Item name="role" label="Designation" rules={[{ required: true }]}>
            <Select placeholder="Choose your role">
                <Select.Option value="Student">Student</Select.Option>
                <Select.Option value="Manager">Manager</Select.Option>
                <Select.Option value="Developer">Developer</Select.Option>
                <Select.Option value="Employee">Employee</Select.Option>
            </Select>
            </Form.Item>

            <Form.Item name="dept" label="Department" rules={[{ required: true }]}>
            <Select placeholder="Choose your department">
                <Select.Option value="Marketing">Marketing</Select.Option>
                <Select.Option value="Frontend Developer">Frontend Developer</Select.Option>
                <Select.Option value="Backend Developer">Backend Developer</Select.Option>
                <Select.Option value="Full Stack Developer">Full Stack Developer</Select.Option>
                <Select.Option value="Mobile App Developer">Mobile App Developer</Select.Option>
                <Select.Option value="Game Developer">Game Developer</Select.Option>
                <Select.Option value="Data Scientist">Data Scientist</Select.Option>
                <Select.Option value="Machine Learning Engineer">Machine Learning Engineer</Select.Option>
                <Select.Option value="Data Analyst">Data Analyst</Select.Option>
                <Select.Option value="Cybersecurity Analyst">Cybersecurity Analyst</Select.Option>
                <Select.Option value="Ethical Hacker">Ethical Hacker</Select.Option>
                <Select.Option value="Cloud Engineer">Cloud Engineer</Select.Option>
                <Select.Option value="DevOps Engineer">DevOps Engineer</Select.Option>
                <Select.Option value="Product Manager">Product Manager</Select.Option>
                <Select.Option value="UI/UX Designer">UI/UX Designer</Select.Option>
                <Select.Option value="Blockchain Developer">Blockchain Developer</Select.Option>
                <Select.Option value="AR/VR Developer">AR/VR Developer</Select.Option>
                <Select.Option value="Technical Marketer">Technical Marketer</Select.Option>
                <Select.Option value="Tech Support Engineer">Tech Support Engineer</Select.Option>
                <Select.Option value="IT Consultant">IT Consultant</Select.Option>

            </Select>
            </Form.Item>

            <Form.Item name="exp" label="Experience" rules={[{ required: true }]}>
                <InputNumber min={0} max={50} className="w-full" placeholder="Years of experience" />
            </Form.Item>

            <Form.Item name="address" label="Address" rules={[{ required: true }]}>
                <TextArea rows={3} placeholder="Enter your address" />
            </Form.Item>

            <Form.Item>
                <Button type='primary' htmlType='submit' className="w-full"> {id ? 'Save' : 'Register'}</Button>
            </Form.Item>

            <Form.Item>
                <Button type='default' onClick={() => navigate('/users')}  className="w-full bg-red-500 text-white hover:bg-red-300"> view Table </Button>
            </Form.Item>

        </Form>
      
    </div>
    </div>
  )
}

export default Register1
