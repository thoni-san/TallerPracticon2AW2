import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { FormsModule } from '@angular/forms';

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

    // ✅ VALIDAR CAMPOS VACÍOS
    if(this.email.trim() === '' || this.password.trim() === ''){
      alert('⚠️ Debe completar todos los campos');
      return;
    }

    this.servicioAuth.login(this.email, this.password).subscribe(success=>{

      if(success){

        alert('✅ Bienvenidos al Sistema');
        this.router.navigate(['/inicio']);

      }else{

        alert('❌ Usuario no registrado o contraseña incorrecta');

      }

    }, error => {

      alert('🚫 Error al conectar con el servidor');

    });

  }

  cerrarSesion() {
    this.servicioAuth.logout();
    alert('👋 Sesión cerrada correctamente');
  }

}