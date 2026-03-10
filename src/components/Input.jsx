// import React from 'react'

// const Input = ({type,value,placeholder,onChange,Name}) => {
//   return (
//     <div className='flex flex-col gap-2'>
//         <label>{Name}</label>
//         <input
//           type={type}
//           value={value}
//           placeholder={placeholder}
//           className="border rounded-lg "
//           onChange={onChange}
//           style={{padding:"6px"}}
//         />
//     </div>
//   )
// }

// export default Input

const Input = ({ label, register, name, errors, ...rest }) => {
  return (
    <div className="flex flex-col gap-3">
            <style>{`
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] {
          -moz-appearance: textfield;
        }
      `}</style>
      <label className="text-lg font-medium">{label}</label>

      <input
        {...register(name)}
        {...rest}
        className="border border-gray-400 rounded-lg text-gray-900"
        style={{ padding: "10px" }}
        
      />

      {errors[name] && (
        <p className="text-red-500 text-sm">{errors[name].message}</p>
      )}
    </div>
  );
};

export default Input;
