import { IsOptional, IsString, IsInt, Min } from 'class-validator';

export class SearchPostsDto {
  @IsString()
  query: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  page?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  hitsPerPage?: number;
}
