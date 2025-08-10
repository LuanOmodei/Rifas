import { Controller, Post, Body, Get, Headers, HttpException, HttpStatus } from '@nestjs/common';
import { PurchaseService } from './purchase.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import * as crypto from 'crypto';

@Controller('api')
export class PurchaseController {
  constructor(private readonly purchaseService: PurchaseService) {}

  @Post('purchases')
  createPurchase(@Body() createPurchaseDto: CreatePurchaseDto) {
    return this.purchaseService.create(createPurchaseDto);
  }
  
  @Get('progress')
  getProgress() {
    return this.purchaseService.getProgress();
  }

  @Post('webhooks/livepix')
  handleLivepixWebhook(@Body() body: any, @Headers('x-livepix-signature') signature: string) {
    const secret = process.env.LIVEPIX_WEBHOOK_SECRET;
    if (secret) {
      const hash = crypto.createHmac('sha256', secret).update(JSON.stringify(body)).digest('hex');
      if (signature !== hash) {
        throw new HttpException('Invalid signature', HttpStatus.FORBIDDEN);
      }
    }

    if (body.type === 'PAYMENT_RECEIVED') {
        const identifier = body.data.identifier;
        return this.purchaseService.handleLivepixWebhook(identifier);
    }
    return { status: 'webhook received but not a payment event' };
  }
}
