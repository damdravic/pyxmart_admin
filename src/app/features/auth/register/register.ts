import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { initialRegisterUserDTO, RegisterUserDTO } from '../models/registerUserDTO';
import { AuthService } from '../services/auth-service';
import { Router } from '@angular/router';
;

@Component({
  imports: [FormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {

  private userService = inject(AuthService);
  private router = inject(Router);
  regUser = initialRegisterUserDTO;

  saveRegUserDTO(regUserDTOForm: NgForm) {
    this.regUser = regUserDTOForm.value as RegisterUserDTO;


    this.userService.register(this.regUser).subscribe({
      next: () => {
        alert('User registered successfully!');
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        console.error('Error registering user:', error);
        alert('Failed to register user. Please try again.');
      }
    })



  }



}
