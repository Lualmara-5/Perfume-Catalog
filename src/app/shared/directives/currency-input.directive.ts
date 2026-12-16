import { Directive, ElementRef, HostListener, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CurrencyFormatter } from '../utils/currency-formatter';

@Directive({
  selector: '[currencyInput]',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CurrencyInputDirective),
      multi: true
    }
  ]
})

export class CurrencyInputDirective implements ControlValueAccessor {

  private value: number | null = null;
  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(
    private element: ElementRef<HTMLInputElement>
  ) {}

  writeValue(value: number | null): void {
    this.value = value ?? null;
    this.formatValue();
  }

  registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.element.nativeElement.disabled = disabled;
  }

  @HostListener('focus')
  onFocus(): void {
    if (this.value !== null && Number.isSafeInteger(this.value)) {
      this.element.nativeElement.value = this.value.toString();
    }
  }

  @HostListener('input')
  onInput(): void {
    this.value = this.parseValue(this.element.nativeElement.value);
    this.onChange(this.value);
  }

  @HostListener('blur')
  onBlur(): void {
    this.onTouched();
    this.formatValue();
  }

  @HostListener('keydown.enter')
  onEnter(): void {
    this.element.nativeElement.blur();
  }

  private parseValue(rawValue: string): number | null {
    const text = rawValue.trim();
    if (text === '') {
      return null;
    }

    const amount = text.replace(/^\$\s*/, '');
    if (!/^(?:\d+|[1-9]\d{0,2}(?:\.\d{3})+)$/.test(amount)) {
      return NaN;
    }

    const value = CurrencyFormatter.parse(amount);
    return Number.isSafeInteger(value) ? value : NaN;
  }

  private formatValue(): void {
    if (this.value === null) {
      this.element.nativeElement.value = '';
    } else if (Number.isSafeInteger(this.value)) {
      this.element.nativeElement.value = CurrencyFormatter.format(this.value);
    }
  }
}
