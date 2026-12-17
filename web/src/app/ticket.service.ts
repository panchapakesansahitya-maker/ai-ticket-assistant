import { Service, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";

export type TicketStatus = "open" | "in_progress" | "resolved";

export interface Ticket {
    id: number;
    title: string;
    description: string;
    status: TicketStatus;
    priority: string | null;
    created_at: string;
}

@Service()
export class TicketService {
    private http = inject(HttpClient);
    private base = "http://localhost:3000/tickets";

    list() {
        return this.http.get<Ticket[]>(this.base);
    }

    create(title: string, description: string) {
        return this.http.post<Ticket>(this.base, {
            title, description
        })
    }

    updateStatus(id: number, status: TicketStatus) {
        return this.http.patch<Ticket>(`${this.base}/${id}`, {status});
    }
}