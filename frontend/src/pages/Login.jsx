import { useState } from 'react'
import { Link } from 'react-router-dom';
import loginImg from '../womentopwears_img/pexels-amirali-shaghaghi-479660570-30769562.jpg'


const Login = () => {
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    return (
        <div className='flex px-4 py-14'>
            <div className='w-full md:w-1/2 flex-col justify-center items-center p-8 md:p-12'>
                <form action="" className='w-full max-w-md p-8 rounded-lg border shadow-sm'>
                    <div className='flex justify-center mb-6'>
                        <h2 className='text-xl font-medium'>LOGIN</h2>
                    </div>
                    <h2 className='text-2xl font-bold text-center mb-6'>Hello there!</h2>
                    <p className='text-center mb-6'>
                        Enter your username and password to login
                    </p>
                    <div className='mb-4'>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                            name="" id=""
                            placeholder='Enter your email address'
                            className='w-full p-2 border rounded'
                        />
                    </div>
                    <div className='mb-4'>
                        <input type="password" value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            name="" id=""
                            placeholder='Enter your password'
                            className='w-full p-2 border rounded'
                        />
                    </div>
                    <button type="submit" className='btn2'>Login</button>
                    <p className='mt-6 text-center text-sm'>Don't have an account?
                        <Link to="/register" className='text-blue-500'>Register</Link>
                    </p>
                </form>

            </div>

            <div className='hidden md:block w-1/2'>
                <div className='flex flex-col justify-center h-full'>
                    <img src={loginImg} alt="Login to Account" className='w-[650px] h-[550px] object-cover'/>
                </div>
            </div>
        </div>
    )
}

export default Login
