import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Filters } from './filters';

describe('Filters', () => {
  let component: Filters;
  let fixture: ComponentFixture<Filters>;
  let panel: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Filters],
    }).compileComponents();

    fixture = TestBed.createComponent(Filters);
    component = fixture.componentInstance;
    panel = fixture.nativeElement;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  async function introducirPrecio(tipo: 'minimo' | 'maximo', texto: string): Promise<void> {
    const campo = panel.querySelector<HTMLInputElement>(`#precio-${tipo}`)!;
    campo.value = texto;
    campo.dispatchEvent(new Event('input', { bubbles: true }));
    campo.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    fixture.detectChanges();
  }

  it('acepta rangos de un solo precio en ambos límites permitidos', async () => {
    await introducirPrecio('minimo', '500000');
    expect(component.filtros.precio).toEqual({ minimo: 500000, maximo: 500000 });

    await introducirPrecio('minimo', '75000');
    await introducirPrecio('maximo', '75000');
    expect(component.filtros.precio).toEqual({ minimo: 75000, maximo: 75000 });
    expect(component.erroresPrecio).toEqual({ minimo: null, maximo: null, rango: null });
  });

  const preciosInvalidos = [
    { caso: 'un precio vacío', tipo: 'minimo', texto: '' },
    { caso: 'caracteres ajenos al precio', tipo: 'maximo', texto: 'abc150000' },
    { caso: 'un precio negativo', tipo: 'minimo', texto: '-80000' },
    { caso: 'un precio decimal', tipo: 'maximo', texto: '130000,50' },
    { caso: 'una agrupación de miles incompleta', tipo: 'maximo', texto: '130.50' },
    { caso: 'un precio de cero', tipo: 'minimo', texto: '0' },
    { caso: 'un precio inferior a $75.000', tipo: 'minimo', texto: '74999' },
    { caso: 'un precio superior a $500.000', tipo: 'maximo', texto: '500001' },
    { caso: 'un número fuera de la precisión segura', tipo: 'maximo', texto: '9007199254740993' },
  ] as const;

  for (const { caso, tipo, texto } of preciosInvalidos) {
    it(`rechaza ${caso} y conserva el último rango aplicado`, async () => {
      let emisiones = 0;
      const suscripcion = component.filtrosChange.subscribe(() => emisiones++);

      await introducirPrecio(tipo, texto);

      expect(component.erroresPrecio[tipo]).toBeTruthy();
      expect(component.filtros.precio).toEqual({ minimo: 75000, maximo: 500000 });
      expect(emisiones).toBe(0);
      suscripcion.unsubscribe();
    });
  }

  it('descarta el borrador inválido al limpiar los filtros', async () => {
    await introducirPrecio('maximo', '50000');
    expect(component.erroresPrecio.maximo).toBeTruthy();

    panel.querySelector<HTMLButtonElement>('.clear-btn')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(panel.querySelector('.mensaje-error')).toBeNull();
    expect(panel.querySelector<HTMLInputElement>('#precio-maximo')?.value).toBe('$ 500.000');
  });
});
