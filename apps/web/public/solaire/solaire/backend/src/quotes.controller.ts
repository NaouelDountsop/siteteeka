import { BadRequestException, Body, Controller, Logger, Post } from '@nestjs/common';

type Quote = { name: string; phone: string; message?: string; kitId?: string };

@Controller('quotes')
export class QuotesController {
  private readonly log = new Logger('Quotes');
  private readonly quotes: (Quote & { createdAt: string })[] = [];

  @Post()
  create(@Body() body: Quote) {
    if (!body?.name?.trim() || !/^\+?[0-9 ]{8,16}$/.test(body?.phone ?? '')) {
      throw new BadRequestException('Indiquez votre nom et un numéro de téléphone valide.');
    }
    const quote = { ...body, createdAt: new Date().toISOString() };
    this.quotes.push(quote); // à remplacer par une base de données
    this.log.log(`Nouvelle demande de devis : ${JSON.stringify(quote)}`);
    return { ok: true };
  }
}
