import {forwardRef, Module} from '@nestjs/common';
import {SearchService} from './search.service';
import {SearchController} from './search.controller';
import {TypeOrmModule} from "@nestjs/typeorm";
import {Search} from "./entities/search.entity";

@Module({
    imports: [
        forwardRef(() => SearchModule),
        TypeOrmModule.forFeature([Search])
    ],
    controllers: [SearchController],
    providers: [SearchService],
})
export class SearchModule {
}
