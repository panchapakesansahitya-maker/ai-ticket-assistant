import {Injectable, computed, inject, signal} from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { tap } from "rxjs";

// this is same as @service()
@Injectable({providedIn: "root"})
export class AuthService {
    private http = inject(HttpClient);
    token = signal<string|null>(localStorage.getItem("token"));
    private base = "http://localhost:3000/auth";
    loggedIn  =computed(() =>
        this.token() !== null
    )

    login(email: string, password: string) {
        return this.http.post<{token: string}>(
            `${this.base}/login`, {email, password}
        ).pipe(
            tap(({token}) => {
                localStorage.setItem("token", token);
                this.token.set(token);
            })
        )
    }

    logout() {
        localStorage.removeItem("token");
        this.token.set(null);
    }
}