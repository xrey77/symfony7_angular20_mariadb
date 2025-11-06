import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { User } from '../interface/user';
import {  Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class Loginservice {
 
    private http = inject(HttpClient);
    private apiUrl = "https://localhost:8000/api/login";
    private authUrl = "https://localhost:8000/api/login_check"

  public sendLoginRequest(userdtls: any): Observable<any> {
    const options = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        // 'Authorization': 'jwt-token'
      })
    };
      return this.http.post<User>(this.apiUrl ,userdtls, options);
  };
 
  public loginAuthentication(userdtls: any): Observable<any> {
    const options = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        // 'Authorization': 'jwt-token'
      })
    };
      return this.http.post<User>(this.authUrl ,userdtls, options);
  }


}
