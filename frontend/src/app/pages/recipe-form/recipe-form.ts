import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  FormsModule
} from '@angular/forms';

import { Router } from '@angular/router';

import { RecipeService } from '../services/recipe.service';

import { Recipe } from '../models/recipe.model';

@Component({
  selector: 'app-recipe-form',
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ],

  templateUrl: './recipe-form.html',
  styleUrls: ['./recipe-form.css']
})
export class RecipeForm {

  private fb = inject(FormBuilder);

  private service = inject(RecipeService);

  private router = inject(Router);

  ingredientesTexto = '';

  form = this.fb.nonNullable.group({

    nome: [
      '',
      [
        Validators.required,
        Validators.minLength(3)
      ]
    ],

    categoria: [
      '',
      Validators.required
    ],

    tempoPreparo: [
      1,
      [
        Validators.required,
        Validators.min(1)
      ]
    ],

    porcoes: [
      1,
      [
        Validators.required,
        Validators.min(1)
      ]
    ],

    modoPreparo: [
      '',
      [
        Validators.required,
        Validators.minLength(10)
      ]
    ]
  });

salvar() {

  console.log('clicou');

  console.log(this.form.value);

  console.log('form valido:', this.form.valid);

  console.log('erros nome:',
    this.form.get('nome')?.errors
  );

  console.log('erros categoria:',
    this.form.get('categoria')?.errors
  );

  console.log('erros tempo:',
    this.form.get('tempoPreparo')?.errors
  );

  console.log('erros porcoes:',
    this.form.get('porcoes')?.errors
  );

  console.log('erros modo preparo:',
    this.form.get('modoPreparo')?.errors
  );

  if (this.form.invalid) {

    console.log('formulario invalido');

    this.form.markAllAsTouched();

    return;
  }

  const valores = this.form.getRawValue();

  const recipe: Recipe = {

    nome: valores.nome,

    categoria: valores.categoria,

    tempoPreparo: valores.tempoPreparo,

    porcoes: valores.porcoes,

    modoPreparo: valores.modoPreparo,

    ingredientes: this.ingredientesTexto
      .split('\n')
      .map(i => i.trim())
      .filter(i => i !== '')
  };

  console.log('recipe enviada:', recipe);

  this.service.salvar(recipe).subscribe({

    next: () => {

      console.log('salvou');

      alert('Receita cadastrada com sucesso');

      this.router.navigate(['/']);
    },

    error: (erro) => {

      console.error('erro backend:', erro);

      alert('Erro ao salvar receita');
    }
  });
 }
}