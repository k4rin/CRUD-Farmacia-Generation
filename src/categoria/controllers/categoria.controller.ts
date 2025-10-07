import { Controller, Get, Post, Put, Body, Delete, HttpCode, HttpStatus, Param, } from "@nestjs/common";
import { Categoria } from "../entities/categoria.entity";
import { CategoriaService } from "../services/categoria.service";

@Controller("/categoria")
export class CategoriaController {
    constructor(private readonly categoriaService: CategoriaService) {}

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Categoria[]> {
        return this.categoriaService.findAll();
    }   

    @Get("/:id")
    @HttpCode(HttpStatus.OK)
    findById(id: number): Promise<Categoria> {
        return this.categoriaService.findById(id);
    }

    @Get("/categoria/:categoria")       
    @HttpCode(HttpStatus.OK)
    findByCategoria(categoria: string): Promise<Categoria[]> {
        return this.categoriaService.findByCategoria(categoria);
    }

     @Post()              
     @HttpCode(HttpStatus.CREATED)
     create(@Body() categoria: Categoria): Promise<Categoria> {
         return this.categoriaService.create(categoria);
     }    
     @Put()
     @HttpCode(HttpStatus.OK)
     update(@Body() categoria: Categoria): Promise<Categoria> {
         return this.categoriaService.update(categoria);
     }    
     @Delete("/:id")
     @HttpCode(HttpStatus.NO_CONTENT)
     delete(@Param("id") id: number): Promise<void> {
        return this.categoriaService.delete(id);
    }
}