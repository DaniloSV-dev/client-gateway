import { PaginationDto } from '../dtos/pagination.dto.js';

export interface PaginationMeta {
  page: number;
  total: number;
  lastPage: number;
}

export function getPaginationMeta(
  paginationDto: PaginationDto,
  total: number,
): PaginationMeta {
  const { page = 1, limit = 10 } = paginationDto;

  return {
    page,
    total,
    lastPage: Math.ceil(total / limit),
  };
}
