import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
// 1. Importar Zod y el resolver
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// --- 1. Definición del Esquema Zod ---
// Define la estructura y las reglas de validación de tu formulario.
const userSchema = z.object({
  // Campo de nombre: debe ser una cadena y tener al menos 3 caracteres.
  name: z.string().min(3, { message: 'El nombre debe tener al menos 3 caracteres.' }),
  
  // Campo de email: debe ser un formato de email válido.
  email: z.string().email({ message: 'Debe ser un correo electrónico válido.' }),
  
  // Campo de edad: debe ser un número entero y al menos 18.
  age: z.number().int({ message: 'La edad debe ser un número entero.' }).min(18, { message: 'Debes ser mayor de 18 años.' }),
});

// --- 2. Definición del Tipo de Datos ---
// Esto infiere el tipo de TypeScript directamente desde el esquema Zod,
// asegurando que tus datos y el esquema de validación estén siempre sincronizados.
type UserFormData = z.infer<typeof userSchema>;

// --- 3. Componente de Formulario ---
const UserForm = () => {
  // Configura React Hook Form usando el resolver de Zod
  const {
    register, // Para conectar los inputs
    handleSubmit, // Para manejar el envío
    formState: { errors }, // Para acceder a los errores de validación
    reset, // Para resetear el formulario
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema), // <--- ¡Aquí se conecta Zod!
    defaultValues: {
      name: '',
      email: '',
      age: 0, // Establecer un valor por defecto para 'age'
    },
  });

  // Función que se ejecuta al enviar si la validación es exitosa
  const onSubmit: SubmitHandler<UserFormData> = (data) => {
    console.log('Datos de formulario válidos:', data);
    // Aquí es donde harías una llamada a una API
    // Por ejemplo: api.post('/users', data);
    
    // Opcional: Resetear el formulario después del envío
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 border rounded shadow-md">
      {/* Campo Nombre */}
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nombre:</label>
        <input
          id="name"
          type="text"
          // Conecta el input con React Hook Form
          {...register('name')} 
          className="mt-1 block w-full border border-gray-300 rounded-md p-2"
        />
        {/* Muestra el mensaje de error si existe */}
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
      </div>

      {/* Campo Email */}
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email:</label>
        <input
          id="email"
          type="email"
          {...register('email')}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2"
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
      </div>

      {/* Campo Edad */}
      <div className="mb-4">
        <label htmlFor="age" className="block text-sm font-medium text-gray-700">Edad:</label>
        <input
          id="age"
          // Importante: aunque el tipo de entrada sea "number", React Hook Form lo registra como string
          // Necesitas el `valueAsNumber: true` en el `register` para que lo convierta a número.
          {...register('age', { valueAsNumber: true })} 
          type="number"
          className="mt-1 block w-full border border-gray-300 rounded-md p-2"
        />
        {errors.age && <p className="mt-1 text-sm text-red-600">{errors.age.message}</p>}
      </div>

      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600"
      >
        Enviar Datos
      </button>
    </form>
  );
};

export default UserForm;

