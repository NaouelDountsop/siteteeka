import { Body, Controller, Post } from '@nestjs/common';
import { QuotesService } from './quotes.service';
import { type Quote } from './quote.types';

@Controller('quotes')
export class QuotesController {
  constructor(private readonly quotes: QuotesService) {}

  @Post()
  create(@Body() body: Quote) {
    return this.quotes.create(body);
  }
}
