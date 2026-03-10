import * as yup from "yup";

export const FormSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is Required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is Required"),

  name: yup
    .string()
    .required("Name is Required"),
});

export const SigninSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is Required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is Required"),
});

export const ProductSchema = yup.object().shape({
  title: yup.string().required("Title is Required"),
  description: yup.string().required("Description is Required"),
  price: yup.number().required("Price is Required").positive("Price must be positive"),
  image: yup.string().required("Image is Required"),
  rating: yup.number().min(0, "Rating must be at least 0").max(5, "Rating cannot exceed 5").required("Rating is Required"),
  category: yup.string().required("Category is Required"),
});


export const UpdateProductSchema = yup.object({
  title: yup.string().required("Title is Required"),
  description: yup.string().required("Description is Required"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .positive("Price must be positive")
    .required("Price is Required"),
  image: yup.string().url("Invalid URL").required("Image is Required"),
  rating: yup
    .number()
    .typeError("Rating must be a number")
    .min(0, "Rating must be at least 0")
    .max(5, "Rating cannot exceed 5")
    .required("Rating is Required"),
  category: yup.string().required("Category is Required"),
});




export default yup;