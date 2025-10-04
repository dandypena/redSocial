import axios from  'axios';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

export default function Register() {
    let {register, handleSubmit, watch, formState :{errors} }=useForm();
    let contra = watch("contrasena");
    let navigate=useNavigate();
    let onSubmited= async(data)=>{
        try {
            let respuesta = await axios.post("http://localhost/loginApi/register",{
                nombre: data.nombre,
                correo: data.correo,
                contrasena: data.contrasena
            });
            alert(respuesta.data.message);
            navigate("/login");
        }
        catch (error) {
            console.log(error);
            alert("usuario o contraseña incorrecta");
        } 
    }
    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="clo-sm-8">
                    <h1 className='text-center text-primary my-5'>Formulario de Registro</h1>
                </div>
                <div className="clo-sm-8">
                    <form onSubmit={handleSubmit(onSubmited)} className='bg-info-subtle p-3 rounded'>
                        <div className="mb-3">
                            <label htmlFor="nombre" className="form-label">Nombre de Usuario</label>
                            <input id="nombre" type="text" {...register("nombre", {required:true})} className="form-control"  />
                            {errors.nombre && <p className='text-danger'>Debes escribir un Nombre de usuario</p>}
                        </div>
                        <div className="mb-3">
                            <label htmlFor="correo" className="form-label">Email address</label>
                            <input id="correo" type="email" {...register("correo", {required:true})} className="form-control" />
                            {errors.correo && <p className='text-danger'>Debes escribir un correo</p>}
                        </div>
                        <div className="mb-3">
                            <label htmlFor="contrasena" className="form-label">Password</label>
                            <input
                                id="contrasena"
                                type="password"
                                {...register("contrasena", {required:true})}
                                className="form-control"
                            />
                            {errors.contrasena && <p className='text-danger'>la contraseña es obligatoria</p>}
                        </div>
                        <div className="mb-3">
                            <label htmlFor="confirmar_contrasena" className="form-label">Confirmar Password</label>
                            <input
                                id="confirmar_contrasena"
                                type="password"
                                {...register("confirmar_contrasena", {
                                    required:"por favor digita una contaseña",
                                    validate: (value) => value === contra || "La contraseña no coincide"
                                })}
                                className="form-control"
                            />
                            {errors.confirmar_contrasena && <p className='text-danger'>{errors.confirmar_contrasena.message}</p>}
                        </div>
                        <div className="mb-3 form-check">
                            <input id="check" type="checkbox" className="form-check-input" />
                            <label htmlFor="check" className="form-check-label" >Check me out</label>
                        </div>
                        <button type="submit" className="btn btn-primary">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}