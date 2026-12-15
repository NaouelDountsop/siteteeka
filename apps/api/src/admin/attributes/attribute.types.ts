import type { AttributeDataType } from '../../database/entities/Attribute';

export type AttributeDataTypeInput =
  | AttributeDataType
  | 'TEXTE'
  | 'NOMBRE'
  | 'BOOLEEN'
  | 'LISTE';

export type CreateAttributeDto = {
  name: string;
  slug?: string;
  description?: string | null;
  dataType?: AttributeDataTypeInput;
  unit?: string | null;
};

export type UpdateAttributeDto = Partial<CreateAttributeDto>;

export type CreateCategoryAttributeDto = {
  attributeId: string;
  isRequired?: boolean;
  position?: number;
};

export type SetProductAttributeValueDto = {
  value: string;
};
