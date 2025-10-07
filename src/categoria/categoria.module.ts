import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Produto } from "src/produto/entities/produto.entity";
import { CategoriaController } from "./controllers/categoria.controller";
import { CategoriaService } from "./services/categoria.service";
 import { Categoria } from "./entities/categoria.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([Categoria, Produto])
    ],
    controllers: [CategoriaController],    
    providers: [CategoriaService],
    exports: []
})
export class CategoriaModule {}