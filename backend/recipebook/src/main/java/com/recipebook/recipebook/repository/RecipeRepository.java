package com.recipebook.recipebook.repository;

import com.recipebook.recipebook.entity.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RecipeRepository
        extends JpaRepository<Recipe, Long> {
}