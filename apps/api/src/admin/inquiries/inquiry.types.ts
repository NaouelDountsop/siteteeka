import type { PriceInquiryStatus } from '../../database/entities/PriceInquiry';

export type UpdateInquiryDto = {
  status?: PriceInquiryStatus;
  adminNote?: string | null;
};
