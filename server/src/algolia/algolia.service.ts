import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { algoliasearch, SearchClient } from 'algoliasearch';

@Injectable()
export class AlgoliaService {
  private client: SearchClient;
  private indexName: string;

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

  public async searchPosts(
    query: string,
  ): Promise<{ hits: Array<{ objectID: string }> }> {
    const res = await this.client.searchSingleIndex({
      indexName: this.indexName,
      searchParams: { query },
    });

    return { hits: res.hits as Array<{ objectID: string }> };
  }

  public async savePosts(
    posts: Array<{
      id: string;
      title: string;
      description: string;
      userId: string;
    }>,
  ): Promise<void> {
    if (!posts.length) return;

    await this.client.saveObjects({
      indexName: this.indexName,
      objects: posts.map((post) => ({
        objectID: post.id,
        ...post,
      })),
    });
  }

  public async deletePost(postId: string) {
    await this.client.deleteObjects({
      indexName: this.indexName,
      objectIDs: [postId],
    });
  }
}
