import { IsString, IsEmail, IsNotEmpty, Min, IsInt, Length } from 'class-validator';

export class CreatePurchaseDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @Length(11, 11, { message: 'O CPF deve ter 11 dígitos.'})
  cpf: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsInt()
  @Min(20, { message: 'A compra mínima é de 20 bilhetes (R$ 2,00).'})
  ticketQuantity: number;
}
