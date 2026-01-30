import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-testerrors',
  imports: [],
  templateUrl: './testerrors.html',
  styleUrl: './testerrors.css'
})
export class TestErrors {
  private http = inject(HttpClient);
  baseUrl = 'https://localhost:5001/api/';
  validationErrors = signal<string[]>([])

  get404Error() {
    this.http.get(this.baseUrl + 'buggy/not-found').subscribe({
      next: (response: any) => console.log(response),
      error: (error: any) => console.log(error)
    });
  }

  get400Error() {
    this.http.get(this.baseUrl + 'buggy/bad-request').subscribe({
      next: (response: any) => console.log(response),
      error: (error: any) => console.log(error)
    });
  }

  get500Error() {
    this.http.get(this.baseUrl + 'buggy/server-error').subscribe({
      next: (response: any) => console.log(response),
      error: (error: any) => console.log(error)
    });
  }

  get401Error() {
    this.http.get(this.baseUrl + 'buggy/auth').subscribe({
      next: (response: any) => console.log(response),
      error: (error: any) => console.log(error)
    });
  }

  get400ValidationError() {
    this.http.post(this.baseUrl + 'account/register', {}).subscribe({
      next: (response: any) => console.log(response),
      error: (error: any) => {
        console.log(error);
        this.validationErrors.set(error);
      }
    });
  }


}
