import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { algoliasearch, SearchClient, SearchResponse } from 'algoliasearch';
import { AlgoliaPostWithAuthor } from './algolia-post.type';

@Injectable()
export class AlgoliaService {
  private client: SearchClient;
  private readonly indexName: string;

  constructor(private readonly configService: ConfigService) {
    const appId = this.configService.get<string>('ALGOLIA_APP_ID');
    const adminKey = this.configService.get<string>('ALGOLIA_ADMIN_KEY');
    const indexName = this.configService.get<string>('ALGOLIA_INDEX_NAME');

    if (!appId || !adminKey || !indexName) {
      throw new Error('Missing Algolia env variables');
    }

    this.client = algoliasearch(appId, adminKey);
    this.indexName = indexName;
  }

  async searchPosts(
    query: string,
    page = 0,
    hitsPerPage = 10,
  ): Promise<SearchResponse<AlgoliaPostWithAuthor>> {
    const paramsString = `page=${page}&hitsPerPage=${hitsPerPage}`;

    const algoliaResult = await this.client.search<AlgoliaPostWithAuthor>({
      requests: [
        {
          indexName: this.indexName,
          query,
          params: paramsString,
        },
      ],
    });

    return algoliaResult.results[0] as SearchResponse<AlgoliaPostWithAuthor>;
  }
}
