import { WebSocketGateway, WebSocketServer, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({ cors: { origin: '*' } })
export class ProgressGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger: Logger = new Logger('ProgressGateway');

  handleConnection(client: Socket) {
    this.logger.log(`Cliente conectado: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Cliente desconectado: ${client.id}`);
  }

  @SubscribeMessage('join_purchase_room')
  handleJoinRoom(client: Socket, purchaseId: string) {
    client.join(purchaseId);
    this.logger.log(`Cliente ${client.id} entrou na sala da compra ${purchaseId}`);
  }

  broadcastProgress(progressData: any) {
    this.server.emit('progress_update', progressData);
    this.logger.log('Progresso transmitido para todos os clientes.');
  }

  sendPurchaseConfirmation(purchaseId: string, data: { purchaseId: string; numbers: number[] }) {
    this.server.to(purchaseId).emit('purchase_confirmed', data);
    this.logger.log(`Confirmação enviada para a sala da compra ${purchaseId}`);
  }
}
