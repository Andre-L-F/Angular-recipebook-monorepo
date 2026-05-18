package com.recipebook.recipebook.controller;

import com.recipebook.recipebook.entity.Recipe;

import com.recipebook.recipebook.repository.RecipeRepository;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;

import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api/receitas")
public class RecipeController {

    private final RecipeRepository repository;

    public RecipeController(RecipeRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Recipe> listar() {

        return repository.findAll()
                .stream()
                .sorted(
                        Comparator.comparing(
                                Recipe::getDataCadastro
                        ).reversed()
                )
                .toList();
    }

    @GetMapping("/{id}")
    public Recipe buscarPorId(@PathVariable Long id) {

        return repository.findById(id)
                .orElseThrow();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Recipe salvar(
            @RequestBody
            @Valid
            Recipe recipe
    ) {

        return repository.save(recipe);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {

        repository.deleteById(id);
    }
}