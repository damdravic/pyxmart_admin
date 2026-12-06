export interface RegisterUserDTO {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
}

export const initialRegisterUserDTO : RegisterUserDTO = {
    firstname: '',
    lastname: '',
    email: '',
    password: ''
}