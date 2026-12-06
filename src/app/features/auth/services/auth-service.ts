import { inject, Service } from '@angular/core';
import { Credentials } from '../models/credentials';
import { HttpClient } from '@angular/common/http';
import { HttpResponse } from '../../../core/interfaces/httpResponse';
import { UserDTO } from '../../users/models/user-dto';
import { RegisterUserDTO } from '../models/registerUserDTO';
import { environment } from '../../../../environments/environment.development';

@Service()
export class AuthService {


    private baseUrl = environment.apiUrl;
    private http = inject(HttpClient);

    login(credentials: Credentials) {

        return this.http.post<HttpResponse<{ userDTO: UserDTO }>>
            (`${this.baseUrl}/admin/login`, credentials, { withCredentials: true });


    }

    authMe() {
        return this.http.get<HttpResponse<{ userDTO: UserDTO }>>
            (`${this.baseUrl}/admin/authMe`, { withCredentials: true });
    }

    logout() {
        return this.http.get<HttpResponse<void>>
            (`${this.baseUrl}/admin/logout`, { withCredentials: true })
    }


    register(regUser: RegisterUserDTO) {
        return this.http.post<void>(
            `${this.baseUrl}/admin/register`, regUser, { withCredentials: true }
        )
    }



}


