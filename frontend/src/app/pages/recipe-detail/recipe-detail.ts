import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  ActivatedRoute,
  Router,
  RouterModule
} from '@angular/router';

import { RecipeService } from '../services/recipe.service';

import { Recipe } from '../models/recipe.model';

@Component({
  selector: 'app-recipe-detail',

  standalone: true,

  imports: [
    CommonModule,
    RouterModule
  ],

  templateUrl: './recipe-detail.html',

  styleUrls: ['./recipe-detail.css']
})
export class RecipeDetail implements OnInit {

  private route = inject(ActivatedRoute);

  private router = inject(Router);

  private service = inject(RecipeService);

  private cdr = inject(ChangeDetectorRef);

  receita?: Recipe;

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    console.log('id:', id);

    this.service.buscarPorId(id).subscribe({

      next: (dados) => {

        console.log(dados);

        this.receita = dados;

        this.cdr.detectChanges();
      },

      error: (erro) => {

        console.error(erro);

        alert('Receita não encontrada');

        this.router.navigate(['/']);
      }
    });
  }

  excluir() {

    if (!this.receita?.id) {
      return;
    }

    const confirmar = confirm(
      'Deseja excluir esta receita?'
    );

    if (!confirmar) {
      return;
    }

    this.service.excluir(this.receita.id).subscribe({

      next: () => {

        alert('Receita excluída');

        this.router.navigate(['/']);
      },

      error: (erro) => {

        console.error(erro);

        alert('Erro ao excluir');
      }
    });
  }
}