import { Component, inject, OnInit, signal } from '@angular/core';
import { Ticket, TicketService, TicketStatus } from '../services/ticket.service';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
@Component({
  imports: [FormsModule],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets implements OnInit{
  private api = inject(TicketService)
  private auth = inject(AuthService);
  email = "";
  password = "";
  tickets = signal<Ticket[]>([]);
  error = signal("");
  title = "";
  description = "";
  ngOnInit(): void {
    if(this.auth.loggedIn()) this.load()
  }

  load() {
    this.api.list().subscribe({
      next: (list) => this.tickets.set(list),
      error: () => this.error.set("Could not load tickets. Is the API running on port 3000?")
    })
  }

  add() {
    if (!this.title.trim()) return;
    this.api.create(this.title, this.description).subscribe({
      next: (t) => {
        this.tickets.update((list) => [t, ...list]);
        this.title = "";
        this.description = "";
      },
      error: (e:any) => this.error.set(e.error?.error ?? "Could not create the ticket")
    })
  }

  login() {
    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        this.password = "";
        this.error.set("");
        this.load();
      },
      error: () => this.error.set("Wrong email or password")
    })
  }

  logout() {
    this.auth.logout();
    this.tickets.set([]);
  }

  setStatus(t: Ticket, status: string) {
    this.api.updateStatus(t.id, status as TicketStatus).subscribe({
      next: (updated) => this.tickets.update((list) => list.map((x) => (
        x.id === updated.id ? updated : x
      ))),
      error: (e) => this.error.set(e.error?.error ?? "Could not update the status")
    })
  }
}
