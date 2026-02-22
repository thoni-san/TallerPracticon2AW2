import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { FormsModule } from '@angular/forms';
import { routes } from '../../app.routes';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './login.html',
})
export class Login {

  email: string = '';
  password: string = '';

  private servicioAuth = inject(AuthService);

  private router = inject(Router);

  iniciarSesion() {
    this.servicioAuth.login(this.email, this.password).subscribe(success=>{
      if(success){
        alert('Bienvenidos al Sistema');
        this.router.navigate(['/inicio']);
      }else{
        alert('Usuario Incorrecto')
      }
    });
  }

  cerrarSesion() {
    this.servicioAuth.logout();
  }

}
