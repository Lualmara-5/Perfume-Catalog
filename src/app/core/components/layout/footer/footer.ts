import { Component } from '@angular/core';
import { NavigationService } from '../../../services/navigation.service';
import { WHATSAPP_PHONE, whatsappUrl } from '../../../../shared/utils/whatsapp';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly whatsappContactUrl = whatsappUrl(
    'Hola, les escribo desde la sección de contacto. Me gustaría recibir más información.',
  );
  readonly whatsappPhoneLabel = WHATSAPP_PHONE.replace(
    /^(\d{2})(\d{3})(\d{3})(\d{4})$/,
    '+$1 $2 $3 $4',
  );

  constructor(
    private navigationService: NavigationService
  ) {}

  navigateToSection(section: string): void {
    this.navigationService.navigateToSection(section);
  }

}
