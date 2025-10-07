import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Categoria } from "src/categoria/entities/categoria.entity";
import { ProdutoController } from "./controllers/produto.controller";
import { ProdutoService } from "./services/produto.service";
import { Produto } from "./entities/produto.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([Produto, Categoria])  
    ],
    controllers: [ProdutoController],
    providers: [ProdutoService],    
    exports: []
})
export class ProdutoModule {}