import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, Repository } from 'typeorm';
import { Purchase } from '../purchase/entities/purchase.entity';
import * as nodemailer from 'nodemailer';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    @InjectRepository(Purchase)
    private purchaseRepository: Repository<Purchase>,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_11PM, {
    timeZone: 'America/Sao_Paulo',
  })
  async handleDailySalesReport() {
    this.logger.log('Gerando relatório diário de vendas...');

    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const recentPurchases = await this.purchaseRepository.find({
      where: {
        status: 'CONFIRMED',
        confirmedAt: MoreThan(twentyFourHoursAgo),
      },
      relations: ['user'],
      order: {
        confirmedAt: 'ASC',
      },
    });

    if (recentPurchases.length === 0) {
      this.logger.log('Nenhuma nova venda hoje. Nenhum e-mail será enviado.');
      return;
    }

    let emailBody = `
      <h1>Relatório de Vendas da Rifa - ${new Date().toLocaleDateString('pt-BR')}</h1>
      <p>Total de ${recentPurchases.length} compras confirmadas nas últimas 24 horas.</p>
      <table border="1" cellpadding="5" cellspacing="0" style="border-collapse: collapse; width: 100%;">
        <thead>
          <tr style="background-color: #f2f2f2;">
            <th>Data/Hora</th>
            <th>Comprador</th>
            <th>CPF</th>
            <th>Quantidade</th>
            <th>Valor (R$)</th>
          </tr>
        </thead>
        <tbody>
    `;

    let totalAmount = 0;
    for (const purchase of recentPurchases) {
      totalAmount += Number(purchase.amountPaid);
      emailBody += `
        <tr>
          <td>${purchase.confirmedAt.toLocaleString('pt-BR')}</td>
          <td>${purchase.user.name}</td>
          <td>${purchase.user.cpf}</td>
          <td>${purchase.ticketQuantity}</td>
          <td>${Number(purchase.amountPaid).toFixed(2)}</td>
        </tr>
      `;
    }

    emailBody += `
        </tbody>
        <tfoot>
          <tr>
            <td colspan="4" style="text-align: right; font-weight: bold;">Total Arrecadado:</td>
            <td style="font-weight: bold;">R$ ${totalAmount.toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>
    `;

    await this.sendEmail(emailBody);
    this.logger.log('Relatório diário enviado com sucesso!');
  }

  private async sendEmail(htmlContent: string) {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT, 10),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Relatórios Rifa" <${process.env.EMAIL_FROM}>`,
      to: process.env.EMAIL_TO_REPORTS,
      subject: `Relatório de Vendas da Rifa - ${new Date().toLocaleDateString('pt-BR')}`,
      html: htmlContent,
    });
  }
}
