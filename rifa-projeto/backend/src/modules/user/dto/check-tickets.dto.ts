import { IsString, IsNotEmpty, Length } from 'class-validator';

export class CheckTicketsDto {
  @IsString()
  @Length(11, 11, { message: 'O CPF deve ter 11 dígitos.'})
  cpf: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;
}
