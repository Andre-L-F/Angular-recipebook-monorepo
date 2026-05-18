import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { RouterModule } from '@angular/router';

import { RecipeService } from '../services/recipe.service';

import { Recipe } from '../models/recipe.model';

@Component({
  selector: 'app-recipe-list',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],

  templateUrl: './recipe-list.html',

  styleUrls: ['./recipe-list.css']
})
export class RecipeList implements OnInit {

  private service = inject(RecipeService);

  private cdr = inject(ChangeDetectorRef);

  receitas: Recipe[] = [];

  receitasFiltradas: Recipe[] = [];

  busca = '';

  ngOnInit(): void {

    this.carregarReceitas();
  }

  carregarReceitas() {

    this.service.listar().subscribe({

      next: (dados) => {

        console.log(dados);

        this.receitas = [...dados];

        this.receitasFiltradas = [...dados];

        this.cdr.detectChanges();
      },

      error: (erro) => {

        console.error(erro);
      }
    });
  }

  filtrar() {

    const texto = this.busca.toLowerCase();

    this.receitasFiltradas = this.receitas.filter(receita =>

      receita.nome
        .toLowerCase()
        .includes(texto)
    );
  }
}