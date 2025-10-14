import { Module } from '@nestjs/common';
import { AlgoliaService } from './algolia.service';

@Module({
  imports: [],
  providers: [AlgoliaService],
  exports: [AlgoliaService],
})
export class AlgoliaModule {}
