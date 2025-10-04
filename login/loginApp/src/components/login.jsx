import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/global.css';

export default function Login({onLogin}) {
    let {register, handleSubmit, formState :{errors} }=useForm();
    let navigate=useNavigate();
    let onSubmited= async(data)=>{
        console.log("datos del formulario");
        console.log(data);
        try {
            let respuesta = await axios.post("http://localhost/loginApi/login", data);
            alert("Bienvenido "+respuesta.data.nombre);
            onLogin(respuesta.data.nombre);
            navigate("/dashboard");
            console.log("respuesta del servidor");
            console.log(respuesta);

        }
        catch (error) {
            console.log(error);
            alert("usuario o contraseña incorrecta");
        }
    }
  return (
    <>
        <div className="container">
            <div className="row justify-content-center">
                <div className="clo-sm-8">
                    <h1 className='text-center text-primary my-5'>Formulario de Ingreso</h1>
                </div>
                <div className="clo-sm-8">
                    <form onSubmit={handleSubmit(onSubmited)} className='bg-info-subtle p-3 rounded'>
                        <div className="mb-3">
                            <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                            <input type="email" {...register("correo", {required:true})} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
                            {errors.correo && <p className='text-danger'>Debes escribir un correo</p>}
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                            <input type="password" className="form-control" id="exampleInputPassword1" {...register("contrasena", {required:true})}/>
                            {errors.contrasena && <p className='text-danger'>la contraseña es obligatoria</p>}
                        </div>
                        <div className="mb-3 form-check">
                            <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
                            <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
                        </div>
                        <button type="submit" className="btn btn-primary">Submit</button>
                        </form>
                </div>
            </div>
        </div>
    </>
  )
}