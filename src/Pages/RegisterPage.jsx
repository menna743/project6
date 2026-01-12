import { ErrorMessage, Field, Form, Formik } from "formik";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";


export default function RegaisterPage() {
    const navigate = useNavigate();
    const theSchema = Yup.object({
        userEmail: Yup.string().required().email(),
        userPassword: Yup.string().required().min(6),
        userName: Yup.string().required().min(4),
    })
    const registerUser = (valuesOfUser) => {
        console.log(valuesOfUser);
        let users = JSON.parse(localStorage.getItem('users')) || [];
        let hasRegister = users.some((el) => {
            return el.userEmail == valuesOfUser.userEmail;
        });
        if (hasRegister) {
            toast.error('User Already Registered , Please Login')
        } else {
            toast.success('Success Register');
            users.push(valuesOfUser);
            localStorage.setItem('users', JSON.stringify(users));
            navigate('/');
        }
    }
    return (
        <div className="w-full h-dvh flex flex-col gap-4 items-center justify-center bg-gray-950">
            <Formik validationSchema={theSchema} onSubmit={registerUser} initialValues={{ userName: '', userEmail: '', userPassword: '' }} >
                <Form className="w-100 p-4 rounded-2xl shadow bg-gray-900 flex flex-col gap-4 " >
                    <h1 className="text-white text-xl bold text-center">Welcome , Please Register To Our App</h1>
                    <label htmlFor="userName" className="text-white">UserName</label>
                    <ErrorMessage component={'p'} name="userName" className="text-red-500" />
                    <Field id="userName" name="userName" type="text" placeholder="Please Enter Name" className="w-full input" />
                    <label htmlFor="userEmail" className="text-white">Email</label>
                    <ErrorMessage component={'p'} name="userEmail" className="text-red-500" />
                    <Field id="userEmail" name="userEmail" type="email" placeholder="Please Enter Email" className="w-full input" />
                    <label htmlFor="userPassword" className="text-white">Password</label>
                    <ErrorMessage component={'p'} name="userPassword" className="text-red-500" />
                    <Field id="userPassword" name="userPassword" type="password" placeholder="Please Enter Password" className="w-full input" />
                    <button type="submit" className="btn btn-primary w-full">Register</button>
                    <Link to="/login" className="btn btn-neutral w-full">Login</Link>
                </Form>
            </Formik>

        </div>
    )
}
