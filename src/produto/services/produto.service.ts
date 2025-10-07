import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Produto } from "../entities/produto.entity";
@Injectable()
export class ProdutoService {
    constructor(
        @InjectRepository(Produto)
        private categoriaRepository: Repository<Produto>
    ) {}

    async findAll(): Promise<Produto[]> {
        return await this.categoriaRepository.find({
            relations: {    
                categoria: true
            }
        });
    }

    async findById(id: number): Promise<Produto> {
        let produto = await this.categoriaRepository.findOne({
            where: {id},    
            relations: {    
                categoria: true
            }
        });
        if(!produto)
        throw new Error("Produto não encontrado");  
        return produto;
    }       
    async findByNome(nome: string): Promise<Produto[]> {
        return await this.categoriaRepository.find({
            where: {    
                nome: nome
            },
            relations: {        
                categoria: true
            }
        });
    }
    async create(produto: Produto): Promise<Produto> {
        return await this.categoriaRepository.save(produto);
    }   
    async update(produto: Produto): Promise<Produto> {
        return await this.categoriaRepository.save(produto);
    }
    async delete(id: number): Promise<void> {
        await this.categoriaRepository.delete(id);
    }
}