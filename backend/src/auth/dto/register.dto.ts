import {
  IsEmail,
  IsNotEmpty,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsNotEmpty({ message: 'Le prénom est requis' })
  firstName!: string;

  @IsNotEmpty({ message: 'Le nom est requis' })
  lastName!: string;

  @IsNotEmpty({ message: "L'email est requis" })
  @IsEmail({}, { message: 'email invalide' })
  email!: string;

  @IsNotEmpty({ message: 'Le mot de passe est requis' })
  @MinLength(8, {
    message: 'Le mot de passe doit contenir au moins 8 caractères',
  })
  @MaxLength(128, {
    message: 'Le mot de passe ne peut pas dépasser 128 caractères',
  })
  @Matches(/[A-Z]/, {
    message: 'Une majuscule est requise',
  })
  @Matches(/[a-z]/, {
    message: 'Une minuscule est requise',
  })
  @Matches(/[0-9]/, {
    message: 'Un chiffre est requis',
  })
  @Matches(/[!@#$%^&*(),.?":{}|<>]/, {
    message: 'Au moins un caractère spécial est requis',
  })
  password!: string;
}
