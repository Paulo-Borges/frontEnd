import { Component, inject, OnInit } from '@angular/core';
import { MembroService } from '../../services/membro-service';
import { Membro } from '../../models/Membros';
import { AsyncPipe } from '@angular/common';
import { Observable, of } from 'rxjs';
import { Temperatura } from '../../models/Temperatura';

@Component({
  selector: 'app-home',
  imports: [AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private membroService = inject(MembroService);

  membros$: Observable<Membro[]> = this.membroService.GetMembros();
  temperatura$: Observable<Temperatura[]> = this.membroService.GetTemperatura();

  ngOnInit(): void {
    this.membroService.GetTemperatura().subscribe({
      next: (dados) => {
        this.temperatura$ = of(dados);
        console.log(dados);
      },
      error: (error) => {
        console.error('Erro ao obter temperatura:', error);
      },
    });

    this.membroService.GetMembros().subscribe({
      next: (data) => {
        this.membros$ = of(data);
        console.log(data);
      },
      error: (error) => {
        console.error('Erro ao obter membros:', error);
      },
    });
  }
}
