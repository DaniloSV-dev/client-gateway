import { BadRequestException } from '@nestjs/common';

export function validateUpdateData<T extends object>(
  data: T | null | undefined,
): void {
  if (!data || Object.keys(data).length === 0) {
    throw new BadRequestException(
      'Se requiere al menos un valor para actualizar',
    );
  }
}
